import React, { Fragment } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { getSiteChrome } from "@/lib/site-content/store";
import { photoSrc } from "@/lib/site-content/photo";
import type { GlobalSettings } from "@/types/cms";

interface FooterProps {
  settings: GlobalSettings;
}

export async function Footer({ settings }: FooterProps) {
  const { header, footer } = await getSiteChrome();
  const logo = photoSrc(header.logo, "w");
  const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
  const typo = (settings.typography || {}) as Record<string, string>;
  const footerStyle = typo.footer_style || "multi-column";
  const isDarkTheme = typo.is_dark === "true";

  const isDarkMonolith = footerStyle === "dark-monolith";
  const isMinimalEditorial = footerStyle === "minimal-editorial";
  const isCenteredBrand = footerStyle === "centered-brand";
  const isBorderedGrid = footerStyle === "bordered-grid";

  const footerBg = isDarkMonolith
    ? "border-t border-white/15 bg-[#090F1A] text-white"
    : isMinimalEditorial
    ? "border-t border-[var(--onr-hairline)] bg-[var(--onr-white)] text-[var(--onr-dark-text)]"
    : isBorderedGrid
    ? "border-t-2 border-[var(--onr-dark-text)] bg-[var(--onr-white)] text-[var(--onr-dark-text)]"
    : "border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] text-[var(--onr-dark-text)]";

  const headingCls = isDarkMonolith
    ? "font-heading text-xs font-semibold text-white/90"
    : "font-heading text-xs font-semibold text-[var(--onr-deep-blue)]";

  const mutedCls = isDarkMonolith ? "text-white/65" : "text-[var(--onr-secondary-text)]";
  const linkHoverCls = isDarkMonolith ? "hover:text-white" : "hover:text-[var(--onr-deep-blue)]";
  const legalBorder = isDarkMonolith ? "border-white/15" : "border-[var(--onr-hairline)]";

  return (
    <footer className={footerBg}>
      <div className="mx-auto max-w-[1480px] px-4 py-14 sm:px-6 lg:px-10">
        {isCenteredBrand ? (
          <div className="flex flex-col items-center text-center">
            <BrandLogo
              src={logo}
              alt={settings.company_name}
              tone={isDarkTheme ? "paper" : "ink"}
            />
            <p className={`mt-4 max-w-xl text-sm leading-relaxed ${mutedCls}`}>
              {footer.description}
            </p>
            <p className="mt-2 text-xs font-medium text-[var(--onr-deep-blue)]">
              {footer.motto}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
              {header.menu.map((item, i) => (
                <Link key={i} href={item.link || "/"} className={`${mutedCls} ${linkHoverCls}`}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className={`mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs ${mutedCls}`}>
              <span>{footer.address}</span>
              {footer.phones.map((phone, i) => (
                <a key={i} href={tel(phone)} className={linkHoverCls}>{phone}</a>
              ))}
              {footer.emails.map((email, i) => (
                <a key={i} href={`mailto:${email}`} className={linkHoverCls}>{email}</a>
              ))}
            </div>
          </div>
        ) : isMinimalEditorial ? (
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-md space-y-3">
              <BrandLogo
                src={logo}
                alt={settings.company_name}
                tone={isDarkTheme ? "paper" : "ink"}
              />
              <p className={`text-sm leading-relaxed ${mutedCls}`}>
                {footer.description}
              </p>
              <p className="text-xs font-medium text-[var(--onr-deep-blue)]">
                {footer.motto}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
              {header.menu.map((item, i) => (
                <Link key={i} href={item.link || "/"} className={`${mutedCls} ${linkHoverCls}`}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div
            className={
              isBorderedGrid
                ? "grid grid-cols-1 border border-[var(--onr-dark-text)] md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--onr-dark-text)]"
                : "grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4"
            }
          >
            {/* Brand Column */}
            <div className={isBorderedGrid ? "space-y-4 p-6" : "space-y-4"}>
              <BrandLogo
                src={logo}
                alt={settings.company_name}
                tone={isDarkMonolith || isDarkTheme ? "paper" : "ink"}
              />
              <p className={`text-sm leading-relaxed ${mutedCls}`}>
                {footer.description}
              </p>
              <p
                className={`text-xs font-medium ${
                  isDarkMonolith ? "text-white/80" : "text-[var(--onr-deep-blue)]"
                }`}
              >
                {footer.motto}
              </p>
            </div>

            {/* Navigation */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>{footer.companyTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {header.menu.map((item, i) => (
                  <li key={i}>
                    <Link href={item.link || "/"} className={`${mutedCls} transition-colors ${linkHoverCls}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Developments & Partnerships */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>{footer.focusTitle}</h3>
              <ul className={`mt-4 space-y-2.5 text-sm ${mutedCls}`}>
                {footer.focusLinks.map((item, i) => (
                  <li key={i}>
                    <Link href={item.link || "/"} className={linkHoverCls}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>{footer.contactTitle}</h3>
              <div className={`mt-4 space-y-2.5 text-sm ${mutedCls}`}>
                <p>{footer.address}</p>
                <p>
                  Phone:{" "}
                  {footer.phones.map((phone, i) => (
                    <Fragment key={i}>
                      {i > 0 && " · "}
                      <a href={tel(phone)} className={linkHoverCls}>
                        {phone}
                      </a>
                    </Fragment>
                  ))}
                </p>
                <p>
                  Email:{" "}
                  {footer.emails.map((email, i) => (
                    <Fragment key={i}>
                      {i > 0 && " · "}
                      <a href={`mailto:${email}`} className={linkHoverCls}>
                        {email}
                      </a>
                    </Fragment>
                  ))}
                </p>
                <p className="text-xs opacity-80">
                  {footer.companyLine}
                </p>
              </div>
              {(footer.linkedin || footer.instagram || footer.youtube) && (
                <div
                  className={`mt-4 flex items-center gap-4 text-sm font-medium ${
                    isDarkMonolith ? "text-white" : "text-[var(--onr-deep-blue)]"
                  }`}
                >
                  {footer.linkedin && (
                    <a href={footer.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  )}
                  {footer.instagram && (
                    <a href={footer.instagram} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  )}
                  {footer.youtube && (
                    <a href={footer.youtube} target="_blank" rel="noopener noreferrer">
                      YouTube
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Legal Bar */}
        <div
          className={`mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center ${legalBorder} ${mutedCls}`}
        >
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className={linkHoverCls}>
              {footer.privacyLabel}
            </Link>
            <Link href="/terms-and-conditions" className={linkHoverCls}>
              {footer.termsLabel}
            </Link>
            <Link href="/disclaimer" className={linkHoverCls}>
              {footer.disclaimerLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
