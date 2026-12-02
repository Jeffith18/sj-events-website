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
  monogram: string;
  accentColor: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Achievements", href: "#achievements" },
  { label: "Clients", href: "#clients" },
  { label: "Vision & Mission", href: "#vision-mission" },
];

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: "9+ Years",
    label: "Of Experience",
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
  // Academic & Educational Institutions
  { name: "Vedantu", category: "Academic & Education", monogram: "VE", accentColor: "#E86A58" },
  { name: "Aakash", category: "Academic & Education", monogram: "AK", accentColor: "#2B3278" },
  { name: "Allen", category: "Academic & Education", monogram: "AL", accentColor: "#4BB5C1" },
  { name: "Physics Wallah", category: "Academic & Education", monogram: "PW", accentColor: "#6A4C9C" },
  { name: "HelloMentor", category: "Academic & Education", monogram: "HM", accentColor: "#56C5C5" },

  // Government & Public Sector
  { name: "TASMAC", category: "Government & Public Sector", monogram: "TM", accentColor: "#2B3278" },
  { name: "CBSE", category: "Government & Public Sector", monogram: "CB", accentColor: "#6A4C9C" },
  { name: "MSME", category: "Government & Public Sector", monogram: "MS", accentColor: "#4BB5C1" },

  // Food & Beverage Industry
  { name: "McDonald's", category: "Food & Beverage", monogram: "MD", accentColor: "#E86A58" },
  { name: "Aashirvaad", category: "Food & Beverage", monogram: "AA", accentColor: "#6A4C9C" },
  { name: "KitKat", category: "Food & Beverage", monogram: "KK", accentColor: "#E86A58" },
  { name: "Dairy Milk", category: "Food & Beverage", monogram: "DM", accentColor: "#6A4C9C" },

  // Construction & Real Estate Industry
  { name: "Zion Boleni", category: "Construction & Real Estate", monogram: "ZB", accentColor: "#2B3278" },
  { name: "Casagrand", category: "Construction & Real Estate", monogram: "CG", accentColor: "#6A4C9C" },
  { name: "G Square", category: "Construction & Real Estate", monogram: "GS", accentColor: "#4BB5C1" },

  // CSR & Corporate Clients
  { name: "Capgemini", category: "Corporate & CSR", monogram: "CP", accentColor: "#4BB5C1" },
  { name: "Birlasoft", category: "Corporate & CSR", monogram: "BS", accentColor: "#2B3278" },
  { name: "Max Life", category: "Corporate & CSR", monogram: "ML", accentColor: "#E86A58" },
  { name: "HDFC", category: "Corporate & CSR", monogram: "HD", accentColor: "#2B3278" },
  { name: "Lenovo", category: "Corporate & CSR", monogram: "LN", accentColor: "#E86A58" },
  { name: "Mahindra Club", category: "Corporate & CSR", monogram: "MC", accentColor: "#6A4C9C" },

  // Hospitality, Retail & Lifestyle
  { name: "OYO", category: "Hospitality, Retail & Lifestyle", monogram: "OY", accentColor: "#E86A58" },
  { name: "Aura Gold", category: "Hospitality, Retail & Lifestyle", monogram: "AG", accentColor: "#6A4C9C" },
  { name: "Imagine", category: "Hospitality, Retail & Lifestyle", monogram: "IM", accentColor: "#2B3278" },
  { name: "Marlboro", category: "Hospitality, Retail & Lifestyle", monogram: "MB", accentColor: "#2B3278" },
  { name: "Zepto", category: "Hospitality, Retail & Lifestyle", monogram: "ZP", accentColor: "#6A4C9C" },
  { name: "Solitario", category: "Hospitality, Retail & Lifestyle", monogram: "SL", accentColor: "#4BB5C1" },
  { name: "Titan", category: "Hospitality, Retail & Lifestyle", monogram: "TT", accentColor: "#2B3278" },
  { name: "BigBasket", category: "Hospitality, Retail & Lifestyle", monogram: "BB", accentColor: "#56C5C5" },
];

export const SERVICE_LOCATIONS = [
  "Chennai",
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
] as const;
