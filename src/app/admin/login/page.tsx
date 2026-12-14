"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Globe, Layers, Lock, ShieldCheck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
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
        router.push("/admin");
        router.refresh();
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

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Authentication failed. Please check your credentials.");
      setLoading(false);
    }
  }

  async function handleResetAccess() {
    setError("");
    setNotice("");

    if (!configured) {
      setEmail("admin@oneninerezo.com");
      setPassword("ONR2026!");
      setNotice("Local preview mode active: temporary Super Admin credentials filled.");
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
      setError("Unable to send recovery email. Reset via Supabase Auth Dashboard.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-3.5 text-xs text-slate-400">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-medium text-slate-200">One Nine Rezo CMS</span>
          <span className="hidden text-slate-500 sm:inline">— Internal Operations &amp; Publishing</span>
        </div>
        <Link href="/" className="text-slate-400 transition-colors hover:text-white">
          ← Return to oneninerezo.com
        </Link>
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-53px)] max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Sign-In Board */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:col-span-5 lg:border-r lg:border-white/10">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#78B5E8]">
                <Lock className="h-3 w-3" />
                ONR Platform · Staff Access
              </div>
              <h1 className="font-heading mt-4 text-3xl font-semibold tracking-tight text-white">
                CMS Sign In
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Authorised One Nine Rezo administrators, editors, and lead managers only.
              </p>
            </div>

            {!configured && (
              <div className="mb-5 rounded-lg border border-[#78B5E8]/30 bg-[#78B5E8]/10 p-4 text-xs leading-relaxed text-slate-200">
                <div className="font-semibold text-[#78B5E8]">
                  Local Preview Mode (Temporary Credentials)
                </div>
                <div className="mt-1.5 font-mono text-[11px] text-slate-300">
                  <div>Email: admin@oneninerezo.com</div>
                  <div>Password: ONR2026!</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("admin@oneninerezo.com");
                    setPassword("ONR2026!");
                  }}
                  className="mt-2 text-xs font-semibold text-[#78B5E8] underline"
                >
                  Fill Temporary Credentials
                </button>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Staff Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@oneninerezo.com"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#78B5E8] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleResetAccess}
                    disabled={resetting}
                    className="text-xs font-medium text-[#78B5E8] transition-colors hover:text-white disabled:opacity-50"
                  >
                    {resetting ? "Sending..." : "Reset access"}
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#78B5E8] focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                  {error}
                </div>
              )}

              {notice && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                  {notice}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#24547A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2d6796] disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Enter CMS Console"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-[11px] text-slate-500">
              All CMS sessions are role-gated via Supabase RLS and logged in audit history.
            </p>
          </div>
        </div>

        {/* Right Operations Overview Panel */}
        <div className="hidden flex-col justify-center bg-gradient-to-br from-[#0B1220] via-[#070B14] to-[#0D1A2B] p-12 lg:col-span-7 lg:flex">
          <div className="mx-auto w-full max-w-xl space-y-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#78B5E8]">
                ONR Platform Architecture
              </p>
              <h2 className="font-heading mt-3 text-3xl font-semibold text-white">
                Multi-Tenant CMS &amp; Microsite Control
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Manage the corporate site, 10 UI/UX themes, project landing pages, custom-domain
                microsites, and live CRM-synced enquiries from one unified workspace.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Layers,
                  title: "10 Site Themes & Studio",
                  desc: "Live header, hero, section & palette customizer",
                },
                {
                  icon: Globe,
                  title: "Wildcard Microsites",
                  desc: "*.oneninerezo.com & custom domain routing",
                },
                {
                  icon: Building2,
                  title: "Project & Page Builder",
                  desc: "Mandatory relationship disclosures & blocks",
                },
                {
                  icon: ShieldCheck,
                  title: "RBAC & Audit Trail",
                  desc: "5 staff roles with Supabase RLS enforcement",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <Icon className="h-5 w-5 text-[#78B5E8]" />
                    <div className="mt-3 text-sm font-semibold text-white">{card.title}</div>
                    <div className="mt-1 text-xs text-slate-400">{card.desc}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3.5 text-xs text-slate-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Environment: <strong>{configured ? "Live Supabase Connected" : "Local Preview Mode"}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
