import { cookies } from "next/headers";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { ROLE_PERMISSIONS, hasPermission } from "@/lib/auth/rbac";
import { getDemoStore } from "@/lib/data/demo-store";
import type { Permission, UserProfile } from "@/types/cms";

export { ROLE_PERMISSIONS, hasPermission };

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) {
    const cookieStore = await cookies();
    const demoSession = cookieStore.get("onr_demo_session")?.value;
    if (demoSession === "super_admin") {
      return {
        id: "demo-super-admin",
        email: "admin@oneninerezo.com",
        full_name: "Temporary Preview Admin",
        role: "super_admin",
        assigned_project_ids: [],
        is_active: true,
      };
    }
    return null;
  }

  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("id", user.id)
    .eq("is_active", true)
    .single();

  return (profile as UserProfile | null) ?? null;
}

export async function requirePermission(permission: Permission): Promise<{
  authorized: boolean;
  profile: UserProfile | null;
  error?: string;
  status?: number;
}> {
  const profile = await getCurrentUserProfile();
  if (!profile) {
    return {
      authorized: false,
      profile: null,
      error: "Authentication required.",
      status: 401,
    };
  }

  if (!hasPermission(profile.role, permission)) {
    return {
      authorized: false,
      profile,
      error: `Insufficient permissions: requires ${permission}`,
      status: 403,
    };
  }

  return { authorized: true, profile };
}

export async function recordAuditLog(params: {
  userId?: string | null;
  userEmail: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
}) {
  if (!isSupabaseConfigured()) {
    const store = getDemoStore();
    store.auditLogs.unshift({
      id: `log-${Date.now()}`,
      user_id: params.userId ?? null,
      user_email: params.userEmail,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? "",
      details: params.details ?? {},
      created_at: new Date().toISOString(),
    });
    return;
  }
  try {
    const supabase = await createServerSupabase();
    await supabase.from("audit_logs").insert({
      user_id: params.userId ?? null,
      user_email: params.userEmail,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? "",
      details: params.details ?? {},
    });
  } catch {
    // Non-blocking audit log write
  }
}
