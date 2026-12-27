export interface ProjectDeliverable {
  code: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  client: string;
  year: string;
  category: string;
  featured: boolean;
  summary: string;
  services: string[];
  leadStatement: string;
  narrative: string[];
  visualPalette: {
    bg: string;
    fg: string;
    accent: string;
    pattern: "radar" | "grid" | "waveform" | "pipeline" | "strata" | "matrix";
  };
  deliverables: ProjectDeliverable[];
  architectureNotes: {
    title: string;
    body: string;
  }[];
  credits: {
    role: string;
    memberSlug: string;
  }[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "sentinel-mlops-fabric",
    title: "Sentinel MLOps Fabric",
    shortTitle: "SENTINEL MLOPS",
    client: "STUDIO 68 LABS [INTERNAL]",
    year: "2026",
    category: "DEVSECMLOPS",
    featured: true,
    summary:
      "An internal reference platform combining automated model training, container vulnerability scanning, and deployment gating in one reproducible workflow.",
    services: [
      "DEVSECMLOPS ARCHITECTURE",
      "CI/CD SECURITY GATES",
      "OBSERVABILITY UI",
      "CLOUD INFRASTRUCTURE",
    ],
    leadStatement:
      "Unifying model versioning, supply-chain security checks, and deployment telemetry.",
    narrative: [
      "Machine learning teams often split model experimentation from production security controls. Sentinel MLOps Fabric brings dataset validation, SBOM generation, and container signing into one linear release stage.",
      "The web interface exposes build status, artifact checksums, and rollback controls in a high-contrast tabular layout designed for fast incident scanning.",
    ],
    visualPalette: {
      bg: "#1d1c1c",
      fg: "#f4f4f4",
      accent: "#ffea28",
      pattern: "pipeline",
    },
    deliverables: [
      {
        code: "01",
        label: "Signed Artifact Pipeline",
        detail:
          "Automated container image scanning, policy verification, and reproducible model registry tagging on every push.",
      },
      {
        code: "02",
        label: "Zero-Downtime Rollout Spec",
        detail:
          "Canary traffic routing paired with latency and drift health checks before full promotion.",
      },
    ],
    architectureNotes: [
      {
        title: "POLICY AS CODE",
        body: "Every pull request runs static analysis, dependency checks, and container policy validation before reaching staging.",
      },
      {
        title: "TELEMETRY SURFACE",
        body: "Structured logs, trace IDs, and model latency histograms share a single keyboard-navigable operations console.",
      },
    ],
    credits: [
      { role: "DEVSECMLOPS ENGINEER", memberSlug: "muhamad-surya-nugraha" },
      { role: "CYBERSECURITY RED TEAM", memberSlug: "tegar-fadillah" },
      { role: "FULL STACK DEVELOPER", memberSlug: "muhammad-hafid-sukarno" },
      { role: "BACKEND & SYSTEMS", memberSlug: "m-syahputra-atanggae" },
      { role: "FRONTEND ARCHITECT", memberSlug: "kevin-septianus-tjahjadi" },
    ],
  },
  {
    slug: "monolith-editorial-system",
    title: "Monolith Editorial System",
    shortTitle: "MONOLITH DESIGN SYSTEM",
    client: "STUDIO 68 [CONCEPT]",
    year: "2026",
    category: "DESIGN SYSTEM",
    featured: true,
    summary:
      "A Swiss-brutalist web design system built on 1px hairline grids, dual light/dark semantic tokens, fluid viewport typography, and zero-shadow hierarchy.",
    services: [
      "DESIGN TOKENS",
      "WEBSITE DESIGN & DEVELOPMENT",
      "MOTION SPECIFICATION",
      "ACCESSIBILITY AUDIT",
    ],
    leadStatement:
      "Replacing decorative cards and drop shadows with strict typographic rhythm and 1px hairlines.",
    narrative: [
      "Monolith strips a marketing site down to structural fundamentals: a charcoal and off-white base, one acid-yellow signal accent, and a two-font pairing of geometric sans and technical monospace.",
      "Desktop users navigate a horizontally framed exhibition track while tablet and phone viewports reflow cleanly into a stacked editorial column.",
    ],
    visualPalette: {
      bg: "#252424",
      fg: "#ffea28",
      accent: "#f4f4f4",
      pattern: "grid",
    },
    deliverables: [
      {
        code: "01",
        label: "Dual-Theme Token Sheet",
        detail:
          "Complete CSS variable system covering light and dark surfaces with verified WCAG AA contrast ratios.",
      },
      {
        code: "02",
        label: "Kinetic Component Library",
        detail:
          "Reusable marquee headers, curtain-inversion cards, radial-clip tags, and reduced-motion fallbacks.",
      },
    ],
    architectureNotes: [
      {
        title: "ZERO-GAP HAIRLINES",
        body: "Grid cells meet edge to edge using 1px pointer-events-none overlays so shared dividers never double in thickness.",
      },
      {
        title: "ACCESSIBLE MOTION",
        body: "All scroll choreography and hover flips degrade immediately under prefers-reduced-motion settings.",
      },
    ],
    credits: [
      { role: "FRONTEND ARCHITECT", memberSlug: "kevin-septianus-tjahjadi" },
      { role: "FULL STACK DEVELOPER", memberSlug: "muhammad-hafid-sukarno" },
      { role: "DEVSECMLOPS", memberSlug: "muhamad-surya-nugraha" },
      { role: "CYBERSECURITY RED TEAM", memberSlug: "tegar-fadillah" },
      { role: "SYSTEMS ENGINEER", memberSlug: "m-syahputra-atanggae" },
    ],
  },
  {
    slug: "pulse-telemetry-console",
    title: "Pulse Telemetry Console",
    shortTitle: "PULSE TELEMETRY",
    client: "CAMPUS INFRASTRUCTURE [CONCEPT]",
    year: "2025",
    category: "WEB APPLICATION",
    featured: true,
    summary:
      "A real-time network and service health interface designed for operators who need fast anomaly triage without noisy dashboard clutter.",
    services: [
      "DATA VISUALIZATION",
      "BACKEND API",
      "FRONTEND ARCHITECTURE",
      "USABILITY TESTING",
    ],
    leadStatement:
      "Putting failing services and root-cause timelines first instead of decorative stat cards.",
    narrative: [
      "Operations consoles often bury alerts beneath ornamental charts. Pulse orders the screen around active incidents, live stream status, and direct remediation triggers.",
      "Every view ships with explicit empty, loading, and error states alongside full keyboard shortcuts for hands-on-keyboard debugging.",
    ],
    visualPalette: {
      bg: "#181818",
      fg: "#f4f4f4",
      accent: "#ffea28",
      pattern: "waveform",
    },
    deliverables: [
      {
        code: "01",
        label: "Event Stream Ingestion API",
        detail:
          "Structured service health endpoints with deterministic schema validation and clear retry contracts.",
      },
      {
        code: "02",
        label: "Keyboard-First Triage UI",
        detail:
          "High-contrast alert rows, focus rings, and instant dark/light mode parity for control-room environments.",
      },
    ],
    architectureNotes: [
      {
        title: "RESILIENT DATA STATES",
        body: "Empty, loading, and disconnected states clearly state what happened and offer a direct recovery action.",
      },
      {
        title: "STRUCTURED PAYLOADS",
        body: "Backend endpoints enforce typed contracts so frontend filters stay predictable under high event volume.",
      },
    ],
    credits: [
      { role: "BACKEND & SYSTEMS", memberSlug: "m-syahputra-atanggae" },
      { role: "FULL STACK DEVELOPER", memberSlug: "muhammad-hafid-sukarno" },
      { role: "DEVSECMLOPS ENGINEER", memberSlug: "muhamad-surya-nugraha" },
      { role: "CYBERSECURITY RED TEAM", memberSlug: "tegar-fadillah" },
      { role: "FRONTEND ARCHITECT", memberSlug: "kevin-septianus-tjahjadi" },
    ],
  },
  {
    slug: "aegis-container-audit",
    title: "Aegis Container Audit CLI",
    shortTitle: "AEGIS AUDIT",
    client: "OPEN SOURCE [CONCEPT]",
    year: "2025",
    category: "DEVSECOPS TOOLING",
    featured: false,
    summary:
      "Automated Dockerfile linting, secret detection, and minimal base-image reporting built for pre-merge CI pipelines.",
    services: ["DEVSECMLOPS", "SECURITY AUTOMATION"],
    leadStatement:
      "Catching misconfigured containers and leaked credentials before images reach the registry.",
    narrative: [
      "Aegis inspects build layers, root-user defaults, and pinned package digests during continuous integration and outputs structured JSON reports for engineering teams.",
    ],
    visualPalette: {
      bg: "#212020",
      fg: "#f4f4f4",
      accent: "#ffea28",
      pattern: "radar",
    },
    deliverables: [
      {
        code: "01",
        label: "CI Gate Action",
        detail: "Drop-in workflow step that blocks unverified container builds with human-readable fix hints.",
      },
    ],
    architectureNotes: [
      {
        title: "DETERMINISTIC CHECKS",
        body: "Zero opaque heuristics: every warning maps to a concrete rule ID and remediation command.",
      },
    ],
    credits: [
      { role: "DEVSECMLOPS ENGINEER", memberSlug: "muhamad-surya-nugraha" },
      { role: "CYBERSECURITY RED TEAM", memberSlug: "tegar-fadillah" },
      { role: "BACKEND & SYSTEMS", memberSlug: "m-syahputra-atanggae" },
    ],
  },
  {
    slug: "kinetik-archive-index",
    title: "Kinetik Typography Archive",
    shortTitle: "KINETIK ARCHIVE",
    client: "STUDIO 68 [CONCEPT]",
    year: "2025",
    category: "INTERACTIVE DESIGN",
    featured: false,
    summary:
      "A catalog of variable-font motion specimens and Swiss editorial layout studies built with CSS linear() easing curves.",
    services: ["TYPOGRAPHY", "INTERACTION DESIGN"],
    leadStatement:
      "Documenting crisp typographic transitions without heavy JavaScript overhead.",
    narrative: [
      "Built as a live laboratory for our team to test fluid viewport type scales, masked line reveals, and dark-mode contrast pairs.",
    ],
    visualPalette: {
      bg: "#292828",
      fg: "#f4f4f4",
      accent: "#ffea28",
      pattern: "strata",
    },
    deliverables: [
      {
        code: "01",
        label: "Fluid Type Specimen",
        detail: "Interactive viewport tester for Plus Jakarta Sans and IBM Plex Mono scales.",
      },
    ],
    architectureNotes: [
      {
        title: "NATIVE EASING",
        body: "Uses CSS linear() approximations of power4 curves with standard fallbacks for older browsers.",
      },
    ],
    credits: [
      { role: "FRONTEND ARCHITECT", memberSlug: "kevin-septianus-tjahjadi" },
      { role: "FULL STACK DEVELOPER", memberSlug: "muhammad-hafid-sukarno" },
    ],
  },
  {
    slug: "veritas-a11y-matrix",
    title: "Veritas A11y Test Matrix",
    shortTitle: "VERITAS MATRIX",
    client: "STUDIO 68 [CONCEPT]",
    year: "2025",
    category: "QUALITY ENGINEERING",
    featured: false,
    summary:
      "A structured release checklist and contrast verification harness covering keyboard navigation, focus states, and mobile tap targets.",
    services: ["ACCESSIBILITY", "QA ENGINEERING"],
    leadStatement:
      "Turning accessibility criteria into repeatable pre-release verification steps.",
    narrative: [
      "Veritas pairs automated contrast checks with a manual keyboard tab-order walkthrough so every page ships operable without a mouse.",
    ],
    visualPalette: {
      bg: "#1c1b1b",
      fg: "#f4f4f4",
      accent: "#ffea28",
      pattern: "matrix",
    },
    deliverables: [
      {
        code: "01",
        label: "Release Gate Spec",
        detail: "Covers desktop, tablet, and phone reflow plus dual-theme contrast verification.",
      },
    ],
    architectureNotes: [
      {
        title: "ZERO DEAD CONTROLS",
        body: "Every interactive control is audited for semantic role, focus ring visibility, and real state transition.",
      },
    ],
    credits: [
      { role: "FULL STACK DEVELOPER", memberSlug: "muhammad-hafid-sukarno" },
      { role: "CYBERSECURITY RED TEAM", memberSlug: "tegar-fadillah" },
      { role: "FRONTEND ARCHITECT", memberSlug: "kevin-septianus-tjahjadi" },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const OTHER_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
