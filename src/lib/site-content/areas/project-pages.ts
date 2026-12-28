/*
 * The fixed wording on the project pages (MyCasa, Vasavi, Vajra and any new one).
 * Each project's own facts and photos are edited under "Projects". A button or menu
 * name set on one project there still wins over the wording here.
 */

export const PROJECT_PAGES_OWN = {
  top: {
    mainButton: "Enquire About This Project",
    brochureButton: "Download Brochure",
  },
  menu: {
    overview: "Overview",
    highlights: "Highlights",
    amenities: "Amenities",
    gallery: "Gallery & Footage",
    specifications: "Specifications & Location",
    map: "Map & Connectivity",
    downloads: "Brochures & Plans",
    enquire: "Enquire",
  },
  headings: {
    overview: "Project Overview",
    highlights: "What Defines This Development",
    amenities: "Planned Amenities",
    gallery: "Project Gallery",
    specifications: "Project Specifications",
    location: "Location Advantages",
    mapHeading: "Interactive Corridor & Drive Map",
    mapHint: "Select a place to see the drive distance and time.",
    downloads: "Brochures & Floor Plans",
  },
  enquiry: {
    heading: "Enquire About {project}",
    text: "Submit your details to connect with our team regarding this development.",
  },
};

export type ProjectPagesOwn = typeof PROJECT_PAGES_OWN;
