import "server-only";
import { createCmsSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDemoStore } from "@/lib/data/demo-store";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";

export type Bag = Record<string, unknown>;

/** The saved settings, read for editing: a failed read is an error, never "use the defaults". */
export async function readSettings(): Promise<GlobalSettings> {
  if (!isSupabaseConfigured()) return getDemoStore().settings;
  const supabase = await createCmsSupabase();
  const { data, error } = await supabase.from("global_settings").select("*").eq("site_key", "default").maybeSingle();
  if (error) throw new Error(error.message);
  return (data as GlobalSettings | null) ?? DEFAULT_GLOBAL_SETTINGS;
}

export async function patchSettings(patch: (now: GlobalSettings) => Bag, userId?: string) {
  const now = await readSettings();
  const changes = patch(now);
  if (!Object.keys(changes).length) return;

  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.settings = { ...store.settings, ...changes };
    return;
  }
  const supabase = await createCmsSupabase();
  const stamp = { updated_at: new Date().toISOString() };
  const write = async (who: Bag) => {
    const updated = await supabase
      .from("global_settings")
      .update({ ...changes, ...stamp, ...who })
      .eq("site_key", "default")
      .select("site_key");
    if (updated.error || updated.data?.length) return updated.error;
    return (await supabase.from("global_settings").insert({ ...now, ...changes, ...stamp, ...who })).error;
  };
  let error = await write({ updated_by: userId });
  // A sign-in without a team profile row cannot be named as the editor.
  if (error?.message.toLowerCase().includes("foreign key")) error = await write({});
  if (error) throw new Error(error.message);
}
