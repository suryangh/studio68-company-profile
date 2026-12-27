export interface TeamMember {
  slug: string;
  name: string;
  firstName: string;
  nim: string;
  role: string;
  initials: string;
  focus: string[];
  bio: string;
  approach: string;
  portraitTone: {
    base: string;
    accent: string;
    gridLines: number;
    motif: "o" | "d-right" | "d-left" | "bars" | "cross";
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "muhamad-surya-nugraha",
    name: "Muhamad Surya Nugraha",
    firstName: "Surya",
    nim: "102022680017",
    role: "DevSecMLOps Engineer",
    initials: "MSN",
    focus: [
      "ML Pipeline Automation",
      "CI/CD & Security Hardening",
      "Cloud Infrastructure",
      "Observability & Model Serving",
    ],
    bio: "Designs automated delivery pipelines, container security gates, and reproducible machine learning workflows so models and web applications ship reliably from local code to production.",
    approach:
      "Security and observability belong in the first commit, not as an afterthought before release.",
    portraitTone: {
      base: "#1e1e1e",
      accent: "#d6d6d6",
      gridLines: 6,
      motif: "o",
    },
  },
  {
    slug: "kevin-septianus-tjahjadi",
    name: "Kevin Septianus Tjahjadi",
    firstName: "Kevin",
    nim: "102022680021",
    role: "Creative Technologist & Frontend Architect",
    initials: "KST",
    focus: [
      "Interactive Web Systems",
      "Motion Choreography",
      "Design Engineering",
      "Frontend Performance",
    ],
    bio: "Builds structured frontend architectures, kinetic grid layouts, and responsive browser interactions that hold up cleanly across desktop and mobile screens.",
    approach:
      "Every transition needs a clear physical job: orient the reader, confirm an action, and step out of the way.",
    portraitTone: {
      base: "#2c2b2b",
      accent: "#e2e2e2",
      gridLines: 5,
      motif: "d-right",
    },
  },
  {
    slug: "tegar-fadillah",
    name: "Tegar Fadillah",
    firstName: "Tegar",
    nim: "102022680009",
    role: "Head of Visual & Design Systems",
    initials: "TF",
    focus: [
      "Editorial Typography",
      "Design Tokens",
      "Grid Systems",
      "Brand Direction",
    ],
    bio: "Defines color tokens, typographic scales, and grid rules that keep multi-page digital products consistent without falling back on stock templates.",
    approach:
      "When type hierarchy and hairline spacing do their job, extra decoration only gets in the way.",
    portraitTone: {
      base: "#171717",
      accent: "#cfcfcf",
      gridLines: 4,
      motif: "d-left",
    },
  },
  {
    slug: "m-syahputra-atanggae",
    name: "M Syahputra Atanggae",
    firstName: "Syahputra",
    nim: "102022680029",
    role: "Backend & Systems Engineer",
    initials: "MSA",
    focus: [
      "API Architecture",
      "Database Modeling",
      "Distributed Services",
      "System Reliability",
    ],
    bio: "Engineers clean API contracts, structured data pipelines, and resilient service boundaries built for predictable latency and clear error handling.",
    approach:
      "Good interfaces fail gracefully, log clearly, and leave zero guesswork for the engineers maintaining them.",
    portraitTone: {
      base: "#242424",
      accent: "#dcdcdc",
      gridLines: 7,
      motif: "bars",
    },
  },
  {
    slug: "muhammad-hafid-sukarno",
    name: "Muhammad Hafid Sukarno",
    firstName: "Hafid",
    nim: "102022680016",
    role: "Product Designer & QA Strategist",
    initials: "MHS",
    focus: [
      "Interaction Design",
      "Accessibility Audits",
      "Usability Testing",
      "Content Architecture",
    ],
    bio: "Shapes user journeys, keyboard accessibility checks, and mobile reflow testing so every page reads clearly and every control behaves as promised.",
    approach:
      "A layout is only finished after you click every button, switch every theme, and test it on a phone.",
    portraitTone: {
      base: "#202020",
      accent: "#d4d4d4",
      gridLines: 5,
      motif: "cross",
    },
  },
];

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}
