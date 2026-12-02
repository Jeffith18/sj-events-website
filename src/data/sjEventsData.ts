export interface NavLink {
  label: string;
  href: string;
}

export interface TrustMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  iconName:
    | "Building2"
    | "Users"
    | "Megaphone"
    | "Sparkles"
    | "ConciergeBell"
    | "Layers";
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  entity: string;
  metric: string;
  unit: string;
  description: string;
  tag: string;
  iconName: "ClipboardCheck" | "Award" | "FileScan" | "Landmark" | "BarChart3";
}

export type ClientCategoryTab =
  | "All"
  | "Academic & Education"
  | "Government & Public Sector"
  | "Food & Beverage"
  | "Construction & Real Estate"
  | "Corporate & CSR"
  | "Hospitality, Retail & Lifestyle";

export interface ClientItem {
  name: string;
  category: Exclude<ClientCategoryTab, "All">;
  logoSrc: string;
  row: 1 | 2 | 3;
}

export const NAV_LINKS: NavLink[] = [
  { label: "HOME", href: "#top" },
  { label: "SERVICES", href: "#services" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "CLIENTS", href: "#clients" },
  { label: "ABOUT US", href: "#about" },
  { label: "VISION & MISSION", href: "#vision-mission" },
  { label: "CONTACT", href: "#contact" },
];

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: "9+ Years",
    label: "Experience",
    detail: "Established in Chennai since 2017",
  },
  {
    value: "TN, KL & KA",
    label: "Coverage",
    detail: "Major cities across South India",
  },
  {
    value: "250+",
    label: "Annual Exam Manpower",
    detail: "High-precision exam operations",
  },
  {
    value: "150+",
    label: "Event Volunteers",
    detail: "Trained on-ground deployment teams",
  },
];

export const ABOUT_COPY = {
  eyebrow: "About Us",
  headingPrefix: "Nearly Nine Years of",
  headingHighlight: "Proven Execution Across South India",
  paragraphs: [
    "Established in 2017 in Chennai, SJ Events brings nearly nine years of industry experience across weddings, corporate events, conferences, celebrations, and event-based services.",
    "From our foundation as a dedicated manpower deployment partner, we have grown into a full-service event management and manpower solutions powerhouse—serving corporate organizations, academic institutions, and State & Central Government projects across major cities in Tamil Nadu, Kerala, and Karnataka.",
  ],
};

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    tagline: "Pan-India Excellence & Benchmarks",
    statement:
      "To become a leading and trusted event management and manpower solutions partner, recognized for delivering exceptional experiences, seamless execution, and innovative event solutions, building lasting client relationships, expanding presence across India, and setting new benchmarks in service excellence and event execution.",
    pillars: [
      "Trusted Solutions Partner",
      "Expanding Pan-India Presence",
      "Benchmarks in Execution",
    ],
  },
  mission: {
    title: "Our Mission",
    tagline: "Right People, Proper Planning, Equal Commitment",
    statement:
      "To understand clients' needs and deliver events that meet expectations by providing the right people, proper planning, and smooth coordination for responsible execution, honest communication, quality service, and consistent support—giving every project, from small gatherings to large-scale corporate events, equal attention and commitment.",
    pillars: [
      "Right People & Planning",
      "Honest Communication",
      "Equal Attention to Every Scale",
    ],
  },
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    id: "corporate-event-solutions",
    title: "Corporate Event Solutions",
    description:
      "Conferences, product launches, corporate celebrations, and business events.",
    iconName: "Building2",
    highlights: ["Conferences & Summits", "Product Launches", "Business Gatherings"],
  },
  {
    number: "02",
    id: "event-manpower-solutions",
    title: "Event Manpower Solutions",
    description:
      "Event promoters, hostesses, registration executives, ushers, hospitality staff, supervisors, and support teams.",
    iconName: "Users",
    highlights: ["Promoters & Hostesses", "Registration & Ushers", "Supervisors & Support"],
  },
  {
    number: "03",
    id: "brand-promotions-activations",
    title: "Brand Promotions & Activations",
    description:
      "In-store promotions, product demonstrations, customer engagement activities, and promotional campaigns.",
    iconName: "Megaphone",
    highlights: ["In-Store Promotions", "Product Demonstrations", "Customer Engagement"],
  },
  {
    number: "04",
    id: "wedding-private-events",
    title: "Wedding & Private Events",
    description:
      "Wedding coordination, birthday celebrations, family functions, and private gatherings.",
    iconName: "Sparkles",
    highlights: ["Wedding Coordination", "Birthday Celebrations", "Family Functions"],
  },
  {
    number: "05",
    id: "hospitality-guest-management",
    title: "Hospitality & Guest Management",
    description:
      "Guest reception, welcome desk, VIP coordination, guest assistance, and event hospitality.",
    iconName: "ConciergeBell",
    highlights: ["Guest Reception & Desk", "VIP Coordination", "Event Hospitality"],
  },
  {
    number: "06",
    id: "event-production-coordination",
    title: "Event Production & Coordination",
    description:
      "Stage coordination, vendor management, event logistics, production support, and on-ground execution.",
    iconName: "Layers",
    highlights: ["Stage Coordination", "Vendor & Logistics", "On-Ground Execution"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "neet",
    entity: "NEET Examination",
    metric: "250",
    unit: "Manpower Annually",
    description: "250 manpower annually deployed with strict protocol adherence.",
    tag: "National Academic Operations",
    iconName: "ClipboardCheck",
  },
  {
    id: "hcl-marathon",
    entity: "HCL Marathon",
    metric: "150+",
    unit: "Volunteers",
    description: "150+ volunteers mobilized and supervised across event zones.",
    tag: "Flagship Sporting Event",
    iconName: "Award",
  },
  {
    id: "cbse",
    entity: "CBSE",
    metric: "Statewide",
    unit: "Paper Scanning",
    description: "Statewide paper scanning coordination.",
    tag: "Assessment Logistics",
    iconName: "FileScan",
  },
  {
    id: "tn-gov",
    entity: "Tamil Nadu Government",
    metric: "150+",
    unit: "Manpower",
    description: "SIR form operations with 150+ manpower.",
    tag: "State Government Project",
    iconName: "Landmark",
  },
  {
    id: "election-surveys",
    entity: "Election Surveys",
    metric: "India 360",
    unit: "Central & State",
    description:
      "Pre- and post-election surveys in Central and State government elections with India 360.",
    tag: "Public Research Operations",
    iconName: "BarChart3",
  },
];

export const CLIENT_TABS: ClientCategoryTab[] = [
  "All",
  "Academic & Education",
  "Government & Public Sector",
  "Food & Beverage",
  "Construction & Real Estate",
  "Corporate & CSR",
  "Hospitality, Retail & Lifestyle",
];

export const CLIENTS: ClientItem[] = [
  // Row 1: Academic & Government (8)
  { name: "Vedantu", category: "Academic & Education", logoSrc: "/logos/vedantu.png", row: 1 },
  { name: "Aakash", category: "Academic & Education", logoSrc: "/logos/aakash.png", row: 1 },
  { name: "Allen", category: "Academic & Education", logoSrc: "/logos/allen.svg", row: 1 },
  { name: "Physics Wallah", category: "Academic & Education", logoSrc: "/logos/physics-wallah.svg", row: 1 },
  { name: "HelloMentor", category: "Academic & Education", logoSrc: "/logos/hellomentor.png", row: 1 },
  { name: "TASMAC", category: "Government & Public Sector", logoSrc: "/logos/tasmac.gif", row: 1 },
  { name: "CBSE", category: "Government & Public Sector", logoSrc: "/logos/cbse.svg", row: 1 },
  { name: "MSME", category: "Government & Public Sector", logoSrc: "/logos/msme.svg", row: 1 },

  // Row 2: FMCG, F&B & Real Estate (7)
  { name: "McDonald's", category: "Food & Beverage", logoSrc: "/logos/mcdonalds.svg", row: 2 },
  { name: "Aashirvaad", category: "Food & Beverage", logoSrc: "/logos/aashirvaad.svg", row: 2 },
  { name: "KitKat", category: "Food & Beverage", logoSrc: "/logos/kitkat.svg", row: 2 },
  { name: "Dairy Milk", category: "Food & Beverage", logoSrc: "/logos/dairy-milk.svg", row: 2 },
  { name: "Casagrand", category: "Construction & Real Estate", logoSrc: "/logos/casagrand.png", row: 2 },
  { name: "G Square", category: "Construction & Real Estate", logoSrc: "/logos/g-square.webp", row: 2 },
  { name: "Zion Boleni", category: "Construction & Real Estate", logoSrc: "/logos/zion-boleni.jpg", row: 2 },

  // Row 3: Corporate, CSR, Retail & Hospitality (14)
  { name: "Capgemini", category: "Corporate & CSR", logoSrc: "/logos/capgemini.svg", row: 3 },
  { name: "Birlasoft", category: "Corporate & CSR", logoSrc: "/logos/birlasoft.png", row: 3 },
  { name: "Max Life", category: "Corporate & CSR", logoSrc: "/logos/max-life.svg", row: 3 },
  { name: "HDFC", category: "Corporate & CSR", logoSrc: "/logos/hdfc.svg", row: 3 },
  { name: "Lenovo", category: "Corporate & CSR", logoSrc: "/logos/lenovo.svg", row: 3 },
  { name: "Mahindra Club", category: "Corporate & CSR", logoSrc: "/logos/mahindra-club.svg", row: 3 },
  { name: "OYO", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/oyo.png", row: 3 },
  { name: "Titan", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/titan.png", row: 3 },
  { name: "Aura Gold", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/aura-gold.svg", row: 3 },
  { name: "Solitario", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/solitario.png", row: 3 },
  { name: "Zepto", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/zepto.svg", row: 3 },
  { name: "BigBasket", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/bigbasket.svg", row: 3 },
  { name: "Imagine", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/imagine.png", row: 3 },
  { name: "Marlboro", category: "Hospitality, Retail & Lifestyle", logoSrc: "/logos/marlboro.svg", row: 3 },
];

export const SERVICE_LOCATIONS = [
  "Chennai",
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
] as const;

export const CONTACT_PHONE_DISPLAY = "+91 72002 90682";
export const CONTACT_PHONE_TEL = "tel:+917200290682";
export const CONTACT_EMAIL = "Sjeventscrew@gmail.com";
export const MAP_SHARE_URL = "https://share.google/ZNSL7SCLgzFWLMe13";

export const WHATSAPP_URL =
  "https://wa.me/917200290682?text=Hi%20SJ%20Events%2C%20I%20would%20like%20to%20inquire%20about%20an%20event.";

export function buildWhatsAppUrl(customMessage?: string): string {
  const trimmed = customMessage?.trim();
  if (!trimmed) return WHATSAPP_URL;
  return `https://wa.me/917200290682?text=${encodeURIComponent(trimmed)}`;
}
