/**
 * SINGLE SOURCE OF EDITABLE CONTENT
 * ---------------------------------------------------------------------------
 * Keep business facts here so pages and shared components stay consistent.
 */

export const company = {
  name: "Fanuel Security Systems Installation Services",
  shortName: "Fanuel",
  tagline: "Security Systems Installation Services",
  description:
    "Security systems installation for residential, commercial and industrial properties.",
};

export const hero = {
  headline: "Security systems installed for the way your property works.",
  subline:
    "Fanuel installs surveillance, access control, alarm, perimeter and intercom systems for homes, businesses and industrial sites.",
  primaryCta: { label: "Start an enquiry", to: "/contact" as const },
  secondaryCta: { label: "View installation services", to: "/services" as const },
};

export type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  points: string[];
  placeholder: boolean;
};

export const services: ServiceItem[] = [
  {
    id: "cctv",
    title: "CCTV & Surveillance",
    summary:
      "Camera systems specified around the layout of the property, with recording and remote viewing configured on handover.",
    points: ["Site-specific camera layout", "Recording setup", "Remote viewing configuration"],
    placeholder: false,
  },
  {
    id: "access-control",
    title: "Access Control",
    summary:
      "Controlled entry for doors, gates and restricted areas, set up so access can be managed and reviewed.",
    points: ["Door and gate control", "User and access management", "Entry logging"],
    placeholder: false,
  },
  {
    id: "alarms",
    title: "Alarm Systems",
    summary:
      "Detection and signalling equipment installed and tested across the areas that need cover.",
    points: ["Detector placement", "Zoning", "Commissioning and testing"],
    placeholder: false,
  },
  {
    id: "electric-fencing",
    title: "Electric Fencing",
    summary: "Perimeter fencing installed along boundary lines, energised, signposted and tested.",
    points: ["Perimeter assessment", "Energiser installation", "Fault testing"],
    placeholder: false,
  },
  {
    id: "intercom",
    title: "Intercom Systems",
    summary:
      "Audio and video intercom at entrances so visitors can be identified before access is granted.",
    points: ["Entrance stations", "Indoor units", "Gate integration"],
    placeholder: false,
  },
  {
    id: "installation",
    title: "Security System Installation",
    summary:
      "Cabling, mounting, configuration and handover for complete systems or additions to existing equipment.",
    points: ["Cabling and mounting", "System configuration", "Handover and walkthrough"],
    placeholder: false,
  },
];

export type SolutionItem = {
  id: string;
  title: string;
  summary: string;
  placeholder: boolean;
};

export const solutions: SolutionItem[] = [
  {
    id: "residential",
    title: "Residential",
    summary: "Homes and estates, focused on perimeter, entrances and living areas.",
    placeholder: false,
  },
  {
    id: "commercial",
    title: "Commercial",
    summary: "Offices and mixed-use buildings, with controlled entry and monitored coverage.",
    placeholder: false,
  },
  {
    id: "industrial",
    title: "Industrial",
    summary: "Warehouses, yards and plants where perimeter and asset coverage matter most.",
    placeholder: false,
  },
  {
    id: "retail",
    title: "Retail",
    summary: "Stores and trading floors, covering entrances, aisles and stock areas.",
    placeholder: false,
  },
];

export const differentiators = [
  {
    title: "A clear view of the property",
    body: "Camera and surveillance layouts are considered around the spaces that need visibility.",
    placeholder: false,
  },
  {
    title: "Installation that belongs on site",
    body: "Mounting, cabling and configuration are treated as part of the system, not an afterthought.",
    placeholder: false,
  },
  {
    title: "The right control points",
    body: "Access, alarm and perimeter systems are placed around the way people and vehicles use a property.",
    placeholder: false,
  },
  {
    title: "A proper handover",
    body: "Systems are configured and tested so the next steps are clear when installation is complete.",
    placeholder: false,
  },
];

/** Generic workflow labels — describe the process, claim nothing. */
export const processSteps = [
  {
    number: "01",
    title: "Consultation",
    body: "We discuss what needs protecting and what the system should do.",
  },
  {
    number: "02",
    title: "Site Assessment",
    body: "The property is walked and assessed so equipment is placed where it works.",
  },
  {
    number: "03",
    title: "Installation",
    body: "Equipment is installed, cabled, configured and tested.",
  },
  {
    number: "04",
    title: "Support",
    body: "Handover, guidance on daily use, and support afterwards.",
  },
];

export const about = {
  heading: `About ${company.name}`,
  body: [
    "Fanuel Security Systems Installation Services installs security systems for properties that need better visibility, controlled access and dependable detection.",
    "The work covers the practical details that make a system useful: equipment placement, cabling, configuration, testing and handover.",
  ],
  placeholder: false,
};

export const contact = {
  phone: "",
  email: "",
  location: "",
  hours: "",
  placeholder: true,
  serviceOptions: services.map((s) => s.title).concat("Other / Not sure"),
};

export const nav = [
  { label: "Services", to: "/services" as const },
  { label: "About", to: "/about" as const },
  { label: "Environments", to: "/solutions" as const },
  { label: "Contact", to: "/contact" as const },
];

/** Social links intentionally empty — add only once the client supplies them. */
export const socialLinks: { label: string; href: string }[] = [];
