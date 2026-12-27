import "server-only";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";
import { patchSettings, type Bag } from "./shared";

const OFFICE =
  "Unit 109, Block-B, First Floor, Asian Sun City, Behind Sarath City Capital Mall (AMB Mall), Kothaguda X Road, Kondapur, Hyderabad, Telangana 500084";

/** Header and footer wording that is kept with the brand settings. */
export function siteRecords(settings: GlobalSettings) {
  const { header_ctas: buttons, footer_config: footer, contact_details: contact, social_links: social } = settings;
  const address = contact?.office_address;
  return {
    header: {
      logo: settings.logo_light_url || "/brand/ONR_Logo.png",
      menu: (settings.navigation?.length ? settings.navigation : DEFAULT_GLOBAL_SETTINGS.navigation).map((item) => ({ label: item.label, link: item.href })),
      button: buttons?.primary?.label ?? "",
      buttonLink: buttons?.primary?.href || "/landowners",
      secondButton: buttons?.secondary?.label ?? "",
      secondButtonLink: buttons?.secondary?.href || "/projects",
    },
    footer: {
      description: footer?.description ?? "",
      motto: settings.brand_motto ?? "",
      address: address && !address.includes("Nanakramguda") ? address : OFFICE,
      linkedin: social?.linkedin ?? "",
      instagram: social?.instagram ?? "",
      youtube: social?.youtube ?? "",
      copyright: footer?.copyright ?? "",
    },
  };
}

export type SiteRecords = ReturnType<typeof siteRecords>;

/** `changed` holds only the fields the team altered. */
export async function writeSiteRecords(
  changed: { header?: Partial<SiteRecords["header"]>; footer?: Partial<SiteRecords["footer"]> },
  userId?: string
) {
  const header = changed.header ?? {};
  const footer = changed.footer ?? {};
  await patchSettings((now) => {
    const out: Bag = {};
    if (header.logo !== undefined) out.logo_light_url = header.logo;
    if (header.menu) out.navigation = header.menu.map((item) => ({ label: item.label, href: item.link }));
    if (["button", "buttonLink", "secondButton", "secondButtonLink"].some((key) => key in header)) {
      const was = now.header_ctas ?? {};
      out.header_ctas = {
        ...was,
        primary: {
          label: header.button ?? was.primary?.label ?? "",
          href: header.buttonLink ?? was.primary?.href ?? "",
        },
        secondary: {
          label: header.secondButton ?? was.secondary?.label ?? "",
          href: header.secondButtonLink ?? was.secondary?.href ?? "",
        },
      };
    }
    if (footer.description !== undefined || footer.copyright !== undefined) {
      out.footer_config = {
        ...now.footer_config,
        ...(footer.description !== undefined && { description: footer.description }),
        ...(footer.copyright !== undefined && { copyright: footer.copyright }),
      };
    }
    if (footer.motto !== undefined) out.brand_motto = footer.motto;
    if (footer.address !== undefined) out.contact_details = { ...now.contact_details, office_address: footer.address };
    const links = (["linkedin", "instagram", "youtube"] as const).filter((key) => footer[key] !== undefined);
    if (links.length) {
      out.social_links = { ...now.social_links, ...Object.fromEntries(links.map((key) => [key, footer[key]])) };
    }
    return out;
  }, userId);
}
