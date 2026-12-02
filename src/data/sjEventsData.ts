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
  typicalScale: string;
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
  | "Education"
  | "Government"
  | "FMCG & F&B"
  | "Corporate & CSR"
  | "Real Estate & Retail";

export interface ClientItem {
  name: string;
  category: Exclude<ClientCategoryTab, "All">;
  sectorLabel: string;
  monogram: string;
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
    detail: "Serving South India since 2017",
  },
  {
    value: "TN • KL • KA",
    label: "South India Coverage",
    detail: "Tamil Nadu, Kerala & Karnataka",
  },
  {
    value: "250+",
    label: "Annual Exam Manpower",
    detail: "High-compliance exam operations",
  },
  {
    value: "150+",
    label: "Event Volunteers",
    detail: "Trained on-ground deployment teams",
  },
];

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    tagline: "Pan-India Recognition & Lasting Partnerships",
    statement:
      "To become a leading and trusted event management and manpower solutions partner across India, recognized for delivering exceptional experiences, seamless execution, and innovative solutions while building lasting client relationships.",
    pillars: [
      "Trusted Enterprise Partner",
      "Innovative Execution",
      "Long-Term Client Retention",
    ],
  },
  mission: {
    title: "Our Mission",
    tagline: "Right People, Meticulous Planning, Equal Commitment",
    statement:
      "To understand client needs and deliver events that exceed expectations through the right people, meticulous planning, honest communication, and consistent support—giving every project, from intimate gatherings to large-scale corporate operations, equal commitment.",
    pillars: [
      "Vetted & Trained Manpower",
      "Transparent Communication",
      "Zero-Compromise Delivery",
    ],
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: "corporate-event-solutions",
    title: "Corporate Event Solutions",
    description:
      "Conferences, product launches, corporate celebrations, and business events.",
    iconName: "Building2",
    highlights: ["Conferences & Summits", "Product Launches", "Annual Celebrations"],
    typicalScale: "50 – 5,000+ Attendees",
  },
  {
    id: "event-manpower-solutions",
    title: "Event Manpower Solutions",
    description:
      "Event promoters, hostesses, registration executives, ushers, hospitality staff, supervisors, and support teams.",
    iconName: "Users",
    highlights: ["Promoters & Hostesses", "Registration & Ushers", "On-Ground Supervisors"],
    typicalScale: "10 – 300+ Personnel",
  },
  {
    id: "brand-promotions-activations",
    title: "Brand Promotions & Activations",
    description:
      "In-store promotions, product demonstrations, customer engagement activities, and promotional campaigns.",
    iconName: "Megaphone",
    highlights: ["In-Store Activations", "Live Product Demos", "Retail Campaigns"],
    typicalScale: "Multi-City Rollouts",
  },
  {
    id: "wedding-private-events",
    title: "Wedding & Private Events",
    description:
      "Wedding coordination, birthday celebrations, family functions, and private gatherings.",
    iconName: "Sparkles",
    highlights: ["Wedding Coordination", "Milestone Birthdays", "Private Functions"],
    typicalScale: "Intimate to Grand Scale",
  },
  {
    id: "hospitality-guest-management",
    title: "Hospitality & Guest Management",
    description:
      "Guest reception, welcome desks, VIP coordination, guest assistance, and event hospitality.",
    iconName: "ConciergeBell",
    highlights: ["VIP & Delegate Escort", "Welcome Desks", "Concierge Support"],
    typicalScale: "White-Glove Experience",
  },
  {
    id: "event-production-coordination",
    title: "Event Production & Coordination",
    description:
      "Stage coordination, vendor management, event logistics, production support, and on-ground execution.",
    iconName: "Layers",
    highlights: ["Stage & Show Calling", "Vendor Orchestration", "End-to-End Logistics"],
    typicalScale: "Turnkey Execution",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "neet",
    entity: "NEET Examination",
    metric: "250+",
    unit: "Manpower / Year",
    description: "250+ manpower deployed annually with precision.",
    tag: "National Academic Operations",
    iconName: "ClipboardCheck",
  },
  {
    id: "hcl-marathon",
    entity: "HCL Marathon",
    metric: "150+",
    unit: "Trained Volunteers",
    description: "150+ trained volunteers managed on-ground.",
    tag: "Large-Scale Sporting Event",
    iconName: "Award",
  },
  {
    id: "cbse",
    entity: "CBSE",
    metric: "Statewide",
    unit: "Coordination",
    description: "Statewide paper scanning coordination.",
    tag: "Academic Assessment Logistics",
    iconName: "FileScan",
  },
  {
    id: "tn-gov",
    entity: "Tamil Nadu Government",
    metric: "150+",
    unit: "Field Manpower",
    description: "SIR form operations executed with 150+ manpower.",
    tag: "State Government Operations",
    iconName: "Landmark",
  },
  {
    id: "election-surveys",
    entity: "Election Surveys",
    metric: "India 360",
    unit: "State & Central",
    description:
      "Pre- and post-election surveys for State and Central Government elections in partnership with India 360.",
    tag: "Public Research & Field Ops",
    iconName: "BarChart3",
  },
];

export const CLIENT_TABS: ClientCategoryTab[] = [
  "All",
  "Education",
  "Government",
  "FMCG & F&B",
  "Corporate & CSR",
  "Real Estate & Retail",
];

export const CLIENTS: ClientItem[] = [
  // Academic & Educational
  { name: "Vedantu", category: "Education", sectorLabel: "Academic & Educational", monogram: "VE" },
  { name: "Aakash", category: "Education", sectorLabel: "Academic & Educational", monogram: "AK" },
  { name: "Allen", category: "Education", sectorLabel: "Academic & Educational", monogram: "AL" },
  { name: "Physics Wallah", category: "Education", sectorLabel: "Academic & Educational", monogram: "PW" },
  { name: "HelloMentor", category: "Education", sectorLabel: "Academic & Educational", monogram: "HM" },

  // Government & Public Sector
  { name: "TASMAC", category: "Government", sectorLabel: "Government & Public Sector", monogram: "TM" },
  { name: "CBSE", category: "Government", sectorLabel: "Government & Public Sector", monogram: "CB" },
  { name: "MSME", category: "Government", sectorLabel: "Government & Public Sector", monogram: "MS" },

  // Food & Beverage
  { name: "McDonald's", category: "FMCG & F&B", sectorLabel: "Food & Beverage", monogram: "MD" },
  { name: "Aashirvaad", category: "FMCG & F&B", sectorLabel: "Food & Beverage", monogram: "AA" },
  { name: "KitKat", category: "FMCG & F&B", sectorLabel: "Food & Beverage", monogram: "KK" },
  { name: "Dairy Milk", category: "FMCG & F&B", sectorLabel: "Food & Beverage", monogram: "DM" },

  // Construction & Real Estate
  { name: "Casagrand", category: "Real Estate & Retail", sectorLabel: "Construction & Real Estate", monogram: "CG" },
  { name: "G Square", category: "Real Estate & Retail", sectorLabel: "Construction & Real Estate", monogram: "GS" },
  { name: "Zion Boleni", category: "Real Estate & Retail", sectorLabel: "Construction & Real Estate", monogram: "ZB" },

  // Corporate & CSR
  { name: "Capgemini", category: "Corporate & CSR", sectorLabel: "Corporate & CSR", monogram: "CP" },
  { name: "Birlasoft", category: "Corporate & CSR", sectorLabel: "Corporate & CSR", monogram: "BS" },
  { name: "Max Life", category: "Corporate & CSR", sectorLabel: "Corporate & CSR", monogram: "ML" },
  { name: "HDFC", category: "Corporate & CSR", sectorLabel: "Corporate & CSR", monogram: "HD" },
  { name: "Lenovo", category: "Corporate & CSR", sectorLabel: "Corporate & CSR", monogram: "LN" },
  {
    name: "Mahindra Holidays & Resorts (Club Mahindra)",
    category: "Corporate & CSR",
    sectorLabel: "Corporate & CSR",
    monogram: "MH",
  },

  // Hospitality, Retail & Lifestyle
  { name: "OYO", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "OY" },
  { name: "Titan", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "TT" },
  { name: "Aura Gold", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "AG" },
  { name: "Solitario", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "SL" },
  { name: "Zepto", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "ZP" },
  { name: "BigBasket", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "BB" },
  {
    name: "Imagine (Apple Premium Reseller)",
    category: "Real Estate & Retail",
    sectorLabel: "Hospitality, Retail & Lifestyle",
    monogram: "IM",
  },
  { name: "Marlboro", category: "Real Estate & Retail", sectorLabel: "Hospitality, Retail & Lifestyle", monogram: "MB" },
];

export const SERVICE_LOCATIONS = [
  "Chennai",
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
] as const;
