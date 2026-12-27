"use client";

import React, { useState } from "react";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { btnPrimary, card, field } from "@/components/admin/ui";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const configured = isSupabaseConfigured();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    try {
      if (!configured) {
        const res = await fetch("/api/auth/demo-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Invalid temporary credentials.");
          setLoading(false);
          return;
        }
        window.location.assign("/admin");
        return;
      }

      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      window.location.assign("/admin");
    } catch {
      setError("Authentication failed. Please check your credentials.");
      setLoading(false);
    }
  }

  async function handleResetAccess() {
    setError("");
    setNotice("");

    if (!configured) {
      setNotice("Preview mode has no password recovery. The password is DEMO_ADMIN_PASSWORD on the server.");
      return;
    }

    if (!email.trim()) {
      setError("Enter your CMS email address above first, then click Reset access.");
      return;
    }

    setResetting(true);
    try {
      const supabase = createClient();
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/login`,
      });
      if (resetErr) {
        setError(resetErr.message);
      } else {
        setNotice(`Password recovery link sent to ${email.trim()}. Check your inbox.`);
      }
    } catch {
      setError("Unable to send recovery email. Please contact info@oneninerezo.com.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[var(--onr-soft-bg)] px-4 py-10">
      <div className={`w-full max-w-sm p-6 sm:p-8 ${card}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-onr-light.svg" alt="One Nine Rezo" className="h-9 w-auto" />
        <h1 className="font-heading mt-6 text-2xl font-semibold text-[var(--onr-dark-text)]">Sign in</h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">Manage your website and enquiries.</p>

        {!configured && (
          <p className="mt-4 rounded-lg bg-[var(--onr-light-blue)] p-3 text-xs leading-relaxed text-[var(--onr-dark-text)]">
            Database not connected. Preview sign-in works only if DEMO_ADMIN_PASSWORD is set on the server.
          </p>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-[var(--onr-dark-text)]">
            Email
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`mt-1.5 w-full font-normal ${field}`}
            />
          </label>

          <label className="block text-sm font-medium text-[var(--onr-dark-text)]">
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`mt-1.5 w-full font-normal ${field}`}
            />
          </label>

          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{notice}</p>}

          <button type="submit" disabled={loading} className={`w-full ${btnPrimary}`}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <button
            type="button"
            onClick={handleResetAccess}
            disabled={resetting}
            className="w-full py-1 text-sm font-medium text-[var(--onr-deep-blue)] underline-offset-4 hover:underline disabled:opacity-50"
          >
            {resetting ? "Sending..." : "Reset access"}
          </button>
        </form>
      </div>
      <Link href="/" className="mt-5 text-sm text-[var(--onr-secondary-text)] hover:text-[var(--onr-dark-text)]">
        Back to oneninerezo.com
      </Link>
    </div>
  );
}
