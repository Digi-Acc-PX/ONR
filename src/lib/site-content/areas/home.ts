/**
 * The parts of the home page that ship with the code. The rest of the home page
 * (headline, sections, founder message and so on) lives in the CMS tables and is
 * read by ../records/home.
 */

export interface HeroScene {
  id: string;
  label: string;
  image: string;
  videoUrl?: string;
  location: string;
  href: string;
}

export const DEFAULT_HERO_SCENES: HeroScene[] = [
  {
    id: "nandana",
    label: "01 · Nandana",
    image: "/projects/nandana/footage/hero-morning-sky.jpg",
    location: "60-Acre Weekend Estate · Shadnagar",
    href: "/nandana",
  },
  {
    id: "mycasa",
    label: "02 · MyCasa",
    image: "/projects/mycasa/street.jpg",
    location: "391 Triplex Villas · Isnapur NH-65",
    href: "/projects/bollinenis-mycasa",
  },
  {
    id: "kitchen",
    label: "03 · Living Soil",
    image: "/projects/nandana/footage/garden-kitchen-pavilion.jpg",
    location: "Garden Kitchen & Organic Orchards",
    href: "/nandana",
  },
  {
    id: "plunge",
    label: "04 · 80/20 Living",
    image: "/projects/nandana/footage/private-plunge-pool.jpg",
    location: "Private Biophilic Plunge Pools",
    href: "/nandana",
  },
];

export const DEFAULT_MARQUEE_TILES = [
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "80% Living Soil · Nandana", href: "/nandana" },
  { src: "/projects/nandana/footage/private-plunge-pool.jpg", label: "Private Plunge Pools", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Morning Verandas", href: "/nandana" },
  { src: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", label: "Garden Kitchen", href: "/nandana" },
  { src: "/projects/mycasa/street.jpg", label: "Triplex Architecture · MyCasa", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "Gated Estates", href: "/nandana" },
  { src: "/projects/nandana/footage/open-dining-twilight.jpg", label: "Starry Sky Decks", href: "/nandana" },
  { src: "/projects/nandana/footage/clubhouse-aerial.jpg", label: "Orchard Walks", href: "/nandana" },
  { src: "/projects/mycasa/gardens.jpg", label: "Central Landscaped Spine", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "222 Signature Plots", href: "/nandana" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "20–25 Min ORR Exit 15", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Built for Generations", href: "/about" },
];

export const HOME_OWN = {
  hero: { phoneButton: "Book a Site Visit" },
  developments: {
    cards: [
      { label: "Flagship Community", title: "Nandana: Weekend Villas", detail: "60 Acres, near Shadnagar", link: "/nandana" },
      {
        label: "Signature Presentation",
        title: "Bollineni's MyCasa",
        detail: "391 villas, Isnapur NH-65. Presented by One Nine Rezo",
        link: "/projects/bollinenis-mycasa",
      },
      { label: "Delivered", title: "10 completed communities", detail: "Shankarpally, Bachupally and Mallampet", link: "/projects" },
      { label: "Partnerships", title: "JD/JV & Co-Investment", detail: "Landowners & Investors", link: "/landowners" },
    ],
  },
  nandana: {
    photo: "/media/nandana/hero-entrance.jpg",
    photoDescription: "Nandana 60-acre extended weekend villa community entrance by One Nine Rezo",
    title: "Nandana: 60-Acre Extended Weekend Villas",
    place: "Eadulapally, Shadnagar Corridor",
    text: "Standard 1,000 sq. yd. plots where 80% stays living soil, avenue trees, and orchards while 20% holds your private 3BHK weekend villa — just ~55–63 minutes signal-free from Financial District & Wipro Circle.",
    facts: [
      { value: "60 Acres", label: "Master Estate" },
      { value: "1,000 sq. yd.", label: "Standard Plots" },
      { value: "₹12,499", label: "Launch Rate / sq. yd." },
      { value: "36,000 sft", label: "Amenities Block" },
    ],
    button: "Explore Nandana",
    filmButton: "Watch Film",
  },
  approach: {
    notes: [
      "Land fundamentals, corridor connectivity, neighbourhood context, and initial development thesis.",
      "Technical feasibility, title diligence, statutory requirements, and architectural viability.",
      "Master planning, spatial proportions, sustainability integration, and execution roadmap.",
      "Disciplined delivery milestones, transparent updates, and lasting customer confidence.",
    ],
  },
  partnerships: {
    label: "Capital & Land Partnerships",
    investorTab: "Investors & Capital",
    landownerTab: "Landowners & JD",
    landownerNote:
      "We evaluate urban residential plots, joint-development parcels, and weekend-home or farmland opportunities across Hyderabad and surrounding growth corridors.",
    deskLabel: "Direct desk:",
    deskEmail: "info@oneninerezo.com",
    investorFormTitle: "Discuss Investment Opportunities",
    investorButton: "Discuss Investment Opportunities",
    landownerFormTitle: "Discuss a Development Partnership",
    landownerButton: "Discuss a Development Partnership",
  },
  founder: {
    label: "Founder's Message",
    name: "Kranthi Kurapati",
    role: "Founder & Director, One Nine Rezo Private Limited",
  },
  faq: {
    title: "Frequently Asked Questions",
    intro: "Quick answers on active developments, partnerships, and site visits.",
    questions: [
      {
        question: "What active developments are currently open for enquiries?",
        answer:
          "We feature Nandana (a 60-acre weekend cottage estate near Shadnagar, ORR Exit 15), Bollineni's MyCasa (391 G+2 triplex villas at Isnapur, NH-65, presented by One Nine Rezo), Vajra Residences & Villas, and Vasavi Enclave.",
      },
      {
        question: "How does One Nine Rezo clarify its role on each project?",
        answer:
          "Every project page and portfolio card explicitly states our exact role—whether One Nine Rezo is the Developer & Promoter or presenting an independent partner community—along with statutory details.",
      },
      {
        question: "How can I schedule a site visit or weekend preview at Nandana?",
        answer:
          "Visit the Nandana page and submit the Garden Kitchen Preview form, or reach our desk directly at sales@oneninerezo.com or +91 95819 19198.",
      },
      {
        question: "Can landowners or capital partners collaborate with One Nine Rezo?",
        answer:
          "Yes. Use the Capital & Land Partnerships section above to switch between Investor and Landowner Joint Development enquiries, or write to info@oneninerezo.com.",
      },
      {
        question: "Where can I see your previously delivered and sold projects?",
        answer:
          "Click 'View Sold & Delivered Gallery (10)' inside the Developments section to browse all 10 completed residential communities across Shankarpally, Bachupally, and Mallampet.",
      },
      {
        question: "Is cottage construction mandatory when I buy a plot at Nandana?",
        answer:
          "No—you can secure your plot at the First-30 launch rate of ₹12,499/sq. yd. and build your West-Facing 3BHK, East-Facing 3BHK, or Canopy House cottage on your own timeline, or choose our turnkey construction package.",
      },
    ],
  },
};

export type HomeOwn = typeof HOME_OWN;
