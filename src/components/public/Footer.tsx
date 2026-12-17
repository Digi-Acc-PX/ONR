import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import type { GlobalSettings } from "@/types/cms";

interface FooterProps {
  settings: GlobalSettings;
}

export function Footer({ settings }: FooterProps) {
  const { contact_details: contact, social_links: social } = settings;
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
              src={settings.logo_light_url || "/brand/ONR_Logo.png"}
              alt={settings.company_name}
              tone={isDarkTheme ? "paper" : "ink"}
            />
            <p className={`mt-4 max-w-xl text-sm leading-relaxed ${mutedCls}`}>
              {settings.footer_config?.description}
            </p>
            <p className="mt-2 text-xs font-medium text-[var(--onr-deep-blue)]">
              {settings.brand_motto}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
              {settings.navigation.map((item) => (
                <Link key={item.href} href={item.href} className={`${mutedCls} ${linkHoverCls}`}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className={`mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs ${mutedCls}`}>
              <span>{contact.office_address}</span>
              <a href="tel:+919581919198" className={linkHoverCls}>+91 95819 19198</a>
              <a href="tel:+919581951919" className={linkHoverCls}>+91 95819 51919</a>
              <a href="mailto:info@oneninerezo.com" className={linkHoverCls}>info@oneninerezo.com</a>
              <a href="mailto:sales@oneninerezo.com" className={linkHoverCls}>sales@oneninerezo.com</a>
            </div>
          </div>
        ) : isMinimalEditorial ? (
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-md space-y-3">
              <BrandLogo
                src={settings.logo_light_url || "/brand/ONR_Logo.png"}
                alt={settings.company_name}
                tone={isDarkTheme ? "paper" : "ink"}
              />
              <p className={`text-sm leading-relaxed ${mutedCls}`}>
                {settings.footer_config?.description}
              </p>
              <p className="text-xs font-medium text-[var(--onr-deep-blue)]">
                {settings.brand_motto}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
              {settings.navigation.map((item) => (
                <Link key={item.href} href={item.href} className={`${mutedCls} ${linkHoverCls}`}>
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
                src={settings.logo_light_url || "/brand/ONR_Logo.png"}
                alt={settings.company_name}
                tone={isDarkMonolith || isDarkTheme ? "paper" : "ink"}
              />
              <p className={`text-sm leading-relaxed ${mutedCls}`}>
                {settings.footer_config?.description}
              </p>
              <p
                className={`text-xs font-medium ${
                  isDarkMonolith ? "text-white/80" : "text-[var(--onr-deep-blue)]"
                }`}
              >
                {settings.brand_motto}
              </p>
            </div>

            {/* Navigation */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {settings.navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`${mutedCls} transition-colors ${linkHoverCls}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Developments & Partnerships */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>Focus Areas</h3>
              <ul className={`mt-4 space-y-2.5 text-sm ${mutedCls}`}>
                <li>
                  <Link href="/projects?category=Residential+Developments" className={linkHoverCls}>
                    Residential Developments
                  </Link>
                </li>
                <li>
                  <Link href="/weekend-homes" className={linkHoverCls}>
                    Weekend Living — Nandana
                  </Link>
                </li>
                <li>
                  <Link href="/investors" className={linkHoverCls}>
                    Investor Enquiries
                  </Link>
                </li>
                <li>
                  <Link href="/landowners" className={linkHoverCls}>
                    Landowner Partnerships
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className={isBorderedGrid ? "p-6" : ""}>
              <h3 className={headingCls}>Contact</h3>
              <div className={`mt-4 space-y-2.5 text-sm ${mutedCls}`}>
                <p>
                  {contact.office_address && !contact.office_address.includes("Nanakramguda")
                    ? contact.office_address
                    : "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084"}
                </p>
                <p>
                  Phone:{" "}
                  <a href="tel:+919581919198" className={linkHoverCls}>
                    +91 95819 19198
                  </a>{" "}
                  ·{" "}
                  <a href="tel:+919581951919" className={linkHoverCls}>
                    +91 95819 51919
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:info@oneninerezo.com" className={linkHoverCls}>
                    info@oneninerezo.com
                  </a>{" "}
                  ·{" "}
                  <a href="mailto:sales@oneninerezo.com" className={linkHoverCls}>
                    sales@oneninerezo.com
                  </a>
                </p>
                <p className="text-xs opacity-80">
                  One Nine Rezo Private Limited · Hyderabad, Telangana
                </p>
              </div>
              {(social.linkedin || social.instagram || social.youtube) && (
                <div
                  className={`mt-4 flex items-center gap-4 text-sm font-medium ${
                    isDarkMonolith ? "text-white" : "text-[var(--onr-deep-blue)]"
                  }`}
                >
                  {social.linkedin && (
                    <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  )}
                  {social.instagram && (
                    <a href={social.instagram} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  )}
                  {social.youtube && (
                    <a href={social.youtube} target="_blank" rel="noopener noreferrer">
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
          <p>{settings.footer_config?.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className={linkHoverCls}>
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className={linkHoverCls}>
              Terms and Conditions
            </Link>
            <Link href="/disclaimer" className={linkHoverCls}>
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
