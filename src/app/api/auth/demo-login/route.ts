import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  DEMO_ADMIN_EMAIL,
  DEMO_COOKIE_NAME,
  demoPassword,
  demoSessionToken,
} from "@/lib/auth/demo-session";


export async function POST(request: NextRequest) {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Demo login is disabled when Supabase is configured." },
      { status: 403 }
    );
  }

  const expectedPassword = demoPassword();
  const token = demoSessionToken();
  if (!expectedPassword || !token) {
    return NextResponse.json(
      { error: "Preview sign-in is off. Set DEMO_ADMIN_PASSWORD (8+ characters) to use it." },
      { status: 403 }
    );
  }

  const body = (await request.json().catch(() => null)) ?? {};
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (email !== DEMO_ADMIN_EMAIL || password !== expectedPassword) {
    return NextResponse.json(
      { error: "Invalid temporary credentials." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(DEMO_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12, // 12 hours
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(DEMO_COOKIE_NAME);
  return response;
}
