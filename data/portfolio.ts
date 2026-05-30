export type PlanetId = "about" | "projects" | "experience";

export type PlanetModelKey = "garden" | "egg" | "tower";

export type PlanetDef = {
  id: PlanetId;
  title: string;
  subtitle: string;
  model: PlanetModelKey;
  modelPath: string;
  accentColor: string;
  glowColor: string;
};

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  href?: string;
  variant?: "light" | "dark";
};

export type ProjectEntry = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
  logo?: string;
  logoUrl?: string;
  image?: ProjectGalleryImage;
  primaryLabel?: string;
  primaryUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
};

export type ExperienceEntry = {
  title: string;
  detail: string;
  logo: string;
  url?: string;
  /** Logos exported on black need screen blend to read on the dark panel. */
  logoTreatment?: "plain" | "screen";
  /** Scale up logos that have excess padding in the source file. */
  logoScale?: number;
};

export type AboutLink = {
  label: string;
  icon: string;
  url?: string;
  copyText?: string;
};

export const CONTACT_EMAIL = "arham.shuaib@gmail.com";

export const PLACEHOLDERS = {
  github: "https://github.com/javaxhaskell",
  linkedin: "https://www.linkedin.com/in/arham-shuaib/",
  email: CONTACT_EMAIL,
  arielRepo: "https://github.com/javaxhaskell/ExoHack-ML-Submission",
  arielWriteup: "https://placeholder.com/ariel-writeup",
  sentraRepo: "https://github.com/javaxhaskell/Zalos",
  sentraCaseStudy: "https://placeholder.com/sentra-case-study",
  timeExchangeDemo: "https://github.com/javaxhaskell/TimeExchange",
  timeExchangeWriteup: "https://placeholder.com/timeexchange-writeup",
  impliedVolRepo: "https://github.com/javaxhaskell/Live-Implied-Volatility-Project",
  astarCompany: "https://astarai.co.uk/",
  astarLinkedin: "https://linkedin.com/company/placeholder-a-star-ai",
  encodeProfile: "https://placeholder.com/encode-profile",
} as const;

export const MODEL_PATHS = {
  garden: "/models/planets/super_mario_galaxy_-_good_egg_garden_planet.glb",
  tower: "/models/planets/super_mario_galaxy_-_good_egg_tower_planet.glb",
  egg: "/models/planets/egg_planet.glb",
} as const;

export const planets: PlanetDef[] = [
  {
    id: "about",
    title: "About Me",
    subtitle: "",
    model: "garden",
    modelPath: MODEL_PATHS.garden,
    accentColor: "#7ee8a0",
    glowColor: "#7ee8a0",
  },
  {
    id: "projects",
    title: "Projects",
    subtitle: "",
    model: "egg",
    modelPath: MODEL_PATHS.egg,
    accentColor: "#ffd45e",
    glowColor: "#ffb86c",
  },
  {
    id: "experience",
    title: "Experience",
    subtitle: "Internships and programmes",
    model: "tower",
    modelPath: MODEL_PATHS.tower,
    accentColor: "#a8c0e8",
    glowColor: "#88b0ff",
  },
];

export const aboutContent = {
  name: "Arham Shuaib",
  bio: "Predicted First Class Honours. I build across AI systems, startups, quantitative finance, and full-stack product engineering, from ML research to fintech tooling.",
  bullets: [
    "BSc Computer Science, University of Warwick",
    "AI / ML: PyTorch, LLMs, RAG, agents",
    "Startups · quant dev + research · full-stack",
  ],
  links: [
    { label: "GitHub", url: PLACEHOLDERS.github, icon: "/icons/social/github.png" },
    { label: "LinkedIn", url: PLACEHOLDERS.linkedin, icon: "/icons/social/linkedin.svg" },
    { label: "Email", icon: "/icons/social/gmail.png", copyText: CONTACT_EMAIL },
  ] satisfies AboutLink[],
};

export const projects: ProjectEntry[] = [
  {
    id: "astar",
    title: "A* AI",
    summary: "AI Developer, scaled to 5,000 users and four-figure MRR at a VC-backed startup.",
    bullets: [
      "Model development and ML training",
      "Sterling Road VC-backed",
    ],
    tags: ["Startup", "AI", "Growth"],
    logo: "/icons/projects/astar-ai.png",
    logoUrl: PLACEHOLDERS.astarCompany,
  },
  {
    id: "ariel",
    title: "Ariel Data Challenge",
    summary: "Exoplanet atmospheric retrieval from Ariel transmission spectra.",
    bullets: [
      "Developed a final target-specialised neural retrieval system",
      "Ranked 3/100 nationally",
    ],
    tags: ["Python", "ML", "Research"],
    image: {
      src: "/projects/ariel/regime-plane.png",
      alt: "Regime plane scatter plots coloured by temperature and grouped split bins",
      href: "https://www.linkedin.com/in/arham-shuaib/details/projects/",
    },
    primaryUrl: PLACEHOLDERS.arielRepo,
  },
  {
    id: "sentra",
    title: "Sentra",
    summary: "AI authoring, repair, and control layer for high-stakes FinTech workflows.",
    bullets: [
      "Runtime control and governance in regulated environments",
      "AI agents operating safely in document and approval workflows",
    ],
    tags: ["AI Agents", "FinTech", "Governance"],
    image: {
      src: "/projects/sentra/expense-review.png",
      alt: "Sentra author workflow showing describe-the-task step with understood plan draft",
      href: PLACEHOLDERS.sentraRepo,
    },
    primaryUrl: PLACEHOLDERS.sentraRepo,
  },
  {
    id: "timeexchange",
    title: "TimeExchange",
    summary: "Trading platform prototype for human expertise. 2nd at NatWest FinTech hackathon.",
    bullets: [
      "v0, Supabase, Google Cloud, terminal-style trading UI",
      "Led core platform infrastructure",
    ],
    tags: ["Product Engineering", "v0", "Supabase"],
    image: {
      src: "/projects/timeexchange/trading-terminal.png",
      alt: "TimeExchange trading terminal with live market chart, order book, and recent trades",
      href: PLACEHOLDERS.timeExchangeDemo,
      variant: "dark",
    },
    primaryUrl: PLACEHOLDERS.timeExchangeDemo,
  },
  {
    id: "implied-volatility",
    title: "Implied Volatility Surface Modelling",
    summary:
      "Quantitative analytics framework to parameterise and visualise implied volatility surfaces, σ(K, T), from live option-chain data.",
    bullets: [
      "Black-Scholes inversion with Gaussian interpolation and smoothing for smiles, skews, and term structures",
      "Python, SciPy, NumPy, Plotly, Streamlit, SQLAlchemy",
    ],
    tags: ["Quant", "Python", "Options"],
    image: {
      src: "/projects/implied-volatility/surface-plot.png",
      alt: "3D implied volatility surface plot across moneyness and time to maturity",
      href: PLACEHOLDERS.impliedVolRepo,
      variant: "dark",
    },
    primaryUrl: PLACEHOLDERS.impliedVolRepo,
  },
];

export const EXPERIENCE_LINKEDIN_URL =
  "https://www.linkedin.com/in/arham-shuaib/details/experience/" as const;

export const experienceEntries: ExperienceEntry[] = [
  {
    title: "PDT Partners",
    detail: "Summer Insight Programme",
    logo: "/experience/logos/pdt-partners.png",
    logoTreatment: "screen",
  },
  {
    title: "Barclays",
    detail: "Spring internship",
    logo: "/experience/logos/barclays.png",
    logoTreatment: "screen",
  },
  {
    title: "Citadel Securities",
    detail: "Europe Spring Terminal 2026",
    logo: "/experience/logos/citadel-securities.png",
    logoTreatment: "plain",
    url: "https://www.credential.net/116387ec-dd1a-4745-9aba-95eddb8d3425#acc.19HorCEF",
  },
  {
    title: "National Grid",
    detail: "Spring internship",
    logo: "/experience/logos/national-grid.png",
    logoTreatment: "screen",
  },
  {
    title: "Disney+",
    detail: "Internship",
    logo: "/experience/logos/disney-plus.png",
    logoTreatment: "screen",
  },
  {
    title: "J.P. Morgan",
    detail: "Pre-university internship",
    logo: "/experience/logos/jp-morgan.png",
    logoTreatment: "screen",
    logoScale: 1.78,
  },
  {
    title: "Bank of America",
    detail: "Pre-university internship",
    logo: "/experience/logos/bank-of-america.png",
    logoTreatment: "screen",
    logoScale: 1.62,
  },
];

export function getPlanet(id: PlanetId): PlanetDef | undefined {
  return planets.find((p) => p.id === id);
}
