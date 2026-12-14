-- ==============================================================================
-- One Nine Rezo Private Limited — Sample Demonstration Projects
-- Clearly marked as editable placeholders in CMS
-- Migration: 003_sample_projects.sql
-- ==============================================================================

INSERT INTO public.projects (
  id, slug, name, category, status_label, relationship_type, relationship_disclosure,
  developer_name, location, short_description, full_description,
  hero_config, sections, highlights, amenities, specifications, location_advantages,
  gallery, is_featured, is_published, is_microsite_enabled, microsite_branding
) VALUES
(
  '11111111-1111-4111-8111-111111111101',
  'onr-urban-residences-concept',
  'ONR Urban Residences',
  'Residential Developments',
  'Concept',
  'onr_developed',
  'Developed by One Nine Rezo Private Limited.',
  'One Nine Rezo Private Limited',
  'Hyderabad Growth Corridor',
  'A boutique low-density residential concept focused on natural light, cross-ventilation, and calm architectural proportions.',
  'An ONR-developed boutique residential concept designed around natural daylight, cross-ventilation, landscaped courtyards, and low-density community living.',
  '{"headline": "Boutique Urban Living, Thoughtfully Framed", "subheadline": "A calm residential concept designed around natural light and open courtyards.", "image": "/projects/nandana/facade.jpg"}'::jsonb,
  '[
    {"id": "s1", "type": "hero", "title": "Boutique Urban Living", "subtitle": "Low-density residences framed around natural light and courtyard greenery.", "image": "/projects/nandana/facade.jpg"},
    {"id": "s2", "type": "features", "title": "Architectural Focus", "items": ["Low-density planning", "Cross-ventilated residences", "Landscaped central courtyard", "Pedestrian-friendly internal pathways"]},
    {"id": "s3", "type": "enquiry_form", "title": "Register Your Interest", "subtitle": "Connect with our team for updates as planning progresses."}
  ]'::jsonb,
  '["Low-density boutique residential concept", "Natural light and cross-ventilation focus", "Landscaped central courtyard & pedestrian spine"]'::jsonb,
  '["Landscaped Courtyard", "Walking Paths", "24/7 Security Provision", "Rainwater Harvesting"]'::jsonb,
  '[{"label": "Role", "value": "ONR Developed"}, {"label": "Status", "value": "Concept / Planning"}]'::jsonb,
  '["Proximity to key Hyderabad employment hubs", "Green buffer surroundings and arterial connectivity"]'::jsonb,
  '[{"url": "/projects/nandana/facade.jpg", "alt": "ONR Urban Residences architectural facade"}, {"url": "/projects/mycasa/gardens.jpg", "alt": "Landscaped courtyard"}]'::jsonb,
  true, true, false,
  '{"show_onr_attribution": true, "attribution_text": "Developed by One Nine Rezo Private Limited"}'::jsonb
),
(
  '11111111-1111-4111-8111-111111111102',
  'green-meadows-partnership',
  'Green Meadows',
  'Farmland Communities',
  'Evaluation',
  'onr_promoted',
  'One Nine Rezo Private Limited serves as a documented development and promotion partner for this project.',
  'Joint Development Partnership',
  'Outer Hyderabad Corridor',
  'A regenerative farmland and green living concept explored in partnership with landowners.',
  'A regenerative farmland and green living community where One Nine Rezo holds an official development and promotion partnership role.',
  '{"headline": "Stewardship of Land & Green Living", "subheadline": "A collaborative development partnership focused on open landscapes.", "image": "/projects/nandana/nature.jpg"}'::jsonb,
  '[
    {"id": "p1", "type": "hero", "title": "Stewardship of Land", "subtitle": "Collaborative Land Development & Regenerative Living", "image": "/projects/nandana/nature.jpg"},
    {"id": "p2", "type": "text_image", "title": "Partnership Framework", "body": "Structured collaboration between landowner and One Nine Rezo Private Limited with transparent governance.", "image": "/projects/nandana/canopy-house.jpg"},
    {"id": "p3", "type": "enquiry_form", "title": "Request Information", "subtitle": "Enquire about this development partnership."}
  ]'::jsonb,
  '["Tree-lined avenues & native plantation", "Structured landowner partnership", "Transparent documentation"]'::jsonb,
  '["Native Tree Groves", "Walking Trails", "Community Pavilion"]'::jsonb,
  '[{"label": "Role", "value": "ONR Promoted / Development Partner"}, {"label": "Category", "value": "Farmland Communities"}]'::jsonb,
  '["Accessible via regional ring corridor"]'::jsonb,
  '[{"url": "/projects/nandana/nature.jpg", "alt": "Green Meadows landscape"}]'::jsonb,
  true, true, false,
  '{"show_onr_attribution": true, "attribution_text": "A One Nine Rezo Development Partnership"}'::jsonb
),
(
  '11111111-1111-4111-8111-111111111103',
  'veranda-greens',
  'Veranda Greens',
  'Residential Developments',
  'Open for Enquiries',
  'third_party_marketed',
  'Veranda Greens is developed by an independent third-party developer (Horizon Estates Pvt. Ltd.). One Nine Rezo Private Limited acts solely as an authorised marketing partner and is not the developer or owner.',
  'Horizon Estates Pvt. Ltd.',
  'West Hyderabad',
  'An independent third-party residential enclave marketed by One Nine Rezo, featuring its own standalone microsite.',
  'Veranda Greens is an independent residential enclave in West Hyderabad marketed by One Nine Rezo, featuring dedicated branding and explicit developer disclosure.',
  '{"headline": "Veranda Greens — Independent Living", "subheadline": "A standalone third-party residential community marketed through One Nine Rezo.", "image": "/projects/mycasa/street.jpg"}'::jsonb,
  '[
    {"id": "v1", "type": "hero", "title": "Veranda Greens", "subtitle": "Independent Residential Enclave — Third-Party Developer", "image": "/projects/mycasa/gardens.jpg"},
    {"id": "v2", "type": "features", "title": "Project Highlights", "items": ["Independent Developer Branding", "Dedicated Subdomain Microsite", "Direct Lead Attribution", "Clear Developer Disclosure"]},
    {"id": "v3", "type": "enquiry_form", "title": "Enquire About Veranda Greens", "subtitle": "Your enquiry is routed directly with microsite attribution."}
  ]'::jsonb,
  '["Independent branded microsite", "Explicit third-party developer disclosure", "Dedicated enquiry routing"]'::jsonb,
  '["Clubhouse", "Landscaped Park", "Children''s Play Area"]'::jsonb,
  '[{"label": "Developer", "value": "Horizon Estates Pvt. Ltd."}, {"label": "ONR Role", "value": "Marketing Partner Only"}]'::jsonb,
  '["West Hyderabad IT & Residential Corridor"]'::jsonb,
  '[{"url": "/projects/mycasa/street.jpg", "alt": "Veranda Greens residential streetscape"}, {"url": "/projects/mycasa/clubhouse.jpg", "alt": "Veranda Greens clubhouse"}]'::jsonb,
  true, true, true,
  '{
    "logo_url": "/images/logo-thirdparty-demo.svg",
    "primary_color": "#2D5A4C",
    "accent_color": "#8AA67A",
    "background_color": "#FAFBF9",
    "text_color": "#1F2D27",
    "show_onr_attribution": true,
    "attribution_text": "Marketing enquiries managed by One Nine Rezo"
  }'::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.domains (domain, domain_type, project_id, verification_status, ssl_status, is_primary)
VALUES (
  'veranda-greens.oneninerezo.com',
  'subdomain',
  '11111111-1111-4111-8111-111111111103',
  'verified',
  'active',
  true
) ON CONFLICT (domain) DO NOTHING;
