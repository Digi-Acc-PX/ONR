import {
  DEFAULT_DOMAINS,
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
} from "@/lib/default-data";
import type {
  AuditLog,
  DomainMapping,
  Enquiry,
  GlobalSettings,
  HomepageSection,
  MediaItem,
  PageData,
  Project,
  SeoMetadata,
  UserProfile,
} from "@/types/cms";

export interface DemoStore {
  settings: GlobalSettings;
  homepageSections: HomepageSection[];
  pages: PageData[];
  projects: Project[];
  domains: DomainMapping[];
  media: MediaItem[];
  enquiries: Enquiry[];
  seo: SeoMetadata[];
  users: UserProfile[];
  auditLogs: AuditLog[];
}

declare global {
  var __onrDemoStore: DemoStore | undefined;
}

export function getDemoStore(): DemoStore {
  if (!globalThis.__onrDemoStore) {
    globalThis.__onrDemoStore = {
      settings: structuredClone(DEFAULT_GLOBAL_SETTINGS),
      homepageSections: structuredClone(DEFAULT_HOMEPAGE_SECTIONS),
      pages: structuredClone(DEFAULT_PAGES),
      projects: structuredClone(DEFAULT_PROJECTS),
      domains: structuredClone(DEFAULT_DOMAINS).map((d) => {
        const proj = DEFAULT_PROJECTS.find((p) => p.id === d.project_id);
        return {
          ...d,
          project: proj
            ? {
                id: proj.id,
                name: proj.name,
                slug: proj.slug,
                is_microsite_enabled: proj.is_microsite_enabled,
              }
            : undefined,
        };
      }),
      media: [
        {
          id: "media-1",
          file_name: "nandana-hero.jpg",
          storage_path: "/projects/nandana/hero.jpg",
          public_url: "/projects/nandana/hero.jpg",
          bucket: "public-media",
          file_type: "image",
          mime_type: "image/jpeg",
          size_bytes: 245000,
          alt_text: "Nandana estate landscape",
          description: "Hero photography",
          is_private: false,
          created_at: new Date().toISOString(),
        },
        {
          id: "media-2",
          file_name: "mycasa-gardens.jpg",
          storage_path: "/projects/mycasa/gardens.jpg",
          public_url: "/projects/mycasa/gardens.jpg",
          bucket: "public-media",
          file_type: "image",
          mime_type: "image/jpeg",
          size_bytes: 198000,
          alt_text: "MyCasa landscaped gardens",
          description: "Garden photography",
          is_private: false,
          created_at: new Date().toISOString(),
        },
      ],
      enquiries: [
        {
          id: "enq-demo-1",
          name: "Raghavendra Rao (Sample)",
          phone: "+91 98480 00000",
          email: "sample.investor@example.com",
          organisation: "Deccan Capital (Sample)",
          enquiry_category: "investor",
          project_id: null,
          project_name: "",
          source_page: "/investors",
          domain: "oneninerezo.com",
          message: "Sample enquiry demonstrating lead management in local preview mode.",
          metadata: { investment_interest: "Residential Developments" },
          status: "New",
          notes: [],
          created_at: new Date().toISOString(),
        },
      ],
      seo: [],
      users: [
        {
          id: "demo-super-admin",
          email: "admin@oneninerezo.com",
          full_name: "Temporary Preview Admin",
          role: "super_admin",
          assigned_project_ids: [],
          is_active: true,
          created_at: new Date().toISOString(),
        },
      ],
      auditLogs: [
        {
          id: "log-1",
          user_id: "demo-super-admin",
          user_email: "admin@oneninerezo.com",
          action: "preview.initialized",
          entity_type: "system",
          entity_id: "local-demo",
          details: { mode: "local-preview" },
          created_at: new Date().toISOString(),
        },
      ],
    };
  }
  return globalThis.__onrDemoStore;
}
