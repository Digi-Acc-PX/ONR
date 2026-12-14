import { cookies } from "next/headers";
import {
  createAdminSupabase,
  createCmsSupabase,
  createServerSupabase,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import { ROLE_PERMISSIONS, hasPermission } from "@/lib/auth/rbac";
import { getDemoStore } from "@/lib/data/demo-store";
import type { Permission, UserProfile } from "@/types/cms";

export { ROLE_PERMISSIONS, hasPermission };

export async function getCurrentAuthUser() {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ?? null;
}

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

  if (profile) {
    return profile as UserProfile;
  }

  const isDefaultAdmin = user.email?.toLowerCase() === "admin@oneninerezo.com";
  const fallbackAdminProfile: UserProfile | null = isDefaultAdmin && user.email
    ? {
        id: user.id,
        email: user.email,
        full_name:
          (user.user_metadata?.full_name as string | undefined) || "Super Administrator",
        role: "super_admin",
        assigned_project_ids: [],
        is_active: true,
      }
    : null;

  // Auto-provision Super Admin profile if this is admin@oneninerezo.com or the very first CMS user
  try {
    const admin = createAdminSupabase();
    const { data: existingById } = await admin
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (existingById) {
      return existingById.is_active ? (existingById as UserProfile) : null;
    }

    const { count } = await admin
      .from("user_profiles")
      .select("id", { count: "exact", head: true });

    if ((count === 0 || isDefaultAdmin) && user.email) {
      // Remove any stale row with the same email from a deleted auth user so UNIQUE(email) never blocks upsert
      await admin
        .from("user_profiles")
        .delete()
        .eq("email", user.email)
        .neq("id", user.id);

      const { data: created } = await admin
        .from("user_profiles")
        .upsert(
          {
            id: user.id,
            email: user.email,
            full_name:
              (user.user_metadata?.full_name as string | undefined) || "Super Administrator",
            role: "super_admin",
            is_active: true,
          },
          { onConflict: "id" }
        )
        .select("*")
        .single();

      if (created) {
        return created as UserProfile;
      }
    }
  } catch {
    // Fall back below if service role key is missing or DB is uninitialized
  }

  return fallbackAdminProfile;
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
    const supabase = await createCmsSupabase();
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
