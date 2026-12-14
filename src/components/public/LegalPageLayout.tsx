import React from "react";
import Link from "next/link";
import { LEGAL_CONFIG } from "@/config/legal";

interface LegalPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function LegalPageLayout({ title, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#1E2622]">
      {/* Top Breadcrumb Bar */}
      <header className="border-b border-[#D6D0C4] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[820px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#4E5A54]">
            <Link href="/" className="font-semibold text-[#1B3B2B] hover:underline">
              oneninerezo.com
            </Link>
            <span aria-hidden>/</span>
            <Link href="/nandana" className="text-[#1B3B2B] hover:underline">
              oneninerezo.com/nandana
            </Link>
          </div>
          <nav className="flex items-center gap-4 text-xs font-medium text-[#4E5A54]">
            <Link href="/privacy-policy" className="hover:text-[#1B3B2B]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#1B3B2B]">
              Terms
            </Link>
            <Link href="/disclaimer" className="hover:text-[#1B3B2B]">
              Disclaimer
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C00]">
            Last Updated: {LEGAL_CONFIG.lastUpdated}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold leading-tight text-[#1B3B2B] sm:text-4xl">
            {title}
          </h1>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-[#1E2622] [&_h2]:mt-8 [&_h2]:font-[family-name:var(--font-playfair)] [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#1B3B2B] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:text-[#4E5A54] [&_p]:text-[#4E5A54] [&_strong]:text-[#1E2622]">
            {children}
          </div>
        </article>
      </main>

      <footer className="border-t border-[#D6D0C4] bg-white py-8 text-center text-xs text-[#4E5A54]">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6">
          <p>
            © 2026 {LEGAL_CONFIG.companyName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
