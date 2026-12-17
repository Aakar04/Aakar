/**
 * CREW — everything you'd change lives here: the designer, the words and the agents that build the hero when
 * the page opens.
 */
export const SITE = {
  name: ["NOA", "FERREIRA."],
  hello: "Hello, I'm",
  role: "Product designer / Creative technologist",
  title: "Noa Ferreira — Product designer & creative technologist",
  description: "Independent product designer and creative technologist building calm, useful software.",
  logo: "nf/",
  nav: ["Work", "About", "Process", "Contact"],
  talk: "Let's talk",
  intro: "I design and prototype products for teams who'd rather ship than meet: apps, design systems and the odd strange interface.",
  primary: { label: "View work", href: "#work" },
  secondary: { label: "Download CV", href: "#cv" },
  /** the file name shown in the hero's toolbar, like a design file */
  file: "noa-ferreira / portfolio-2026",
  stats: [
    { value: 12, suffix: "+", label: "Years in product" },
    { value: 48, suffix: "", label: "Products shipped" },
    { value: 3, suffix: "", label: "Webby awards", pad: true },
  ],
  available: "Available — Q1 2027",
  coords: "38.7223° N, 9.1393° W — Lisbon",
  version: "© 2026 — v4.2",
  /**
   * The portrait: a black-and-white cut-out on a transparent background (PNG or WebP), about 1200 × 1600.
   * Leave it empty to show the drawn placeholder.
   */
  portrait: "/portrait.png",
  /** how many agent cursors build the page, and how many layers the status counts */
  agents: 24,
  layers: 284,
};

/** the teams in the moving strip under the hero */
export const CLIENTS = ["Halo", "Fieldnotes", "Orbit", "Northwind", "Kite", "Lumen", "Parallel", "Monolith", "Atlas", "Verso"];

/**
 * The work grid. `img` is a 16:10 cover in public/work/ (leave it empty for the typographic stand-in);
 * `kind` is the filter it sits under.
 */
export const WORK = [
  { id: "halo", name: "Halo", kind: "Product", what: "Banking app for freelancers", year: 2026, role: "Lead product design", img: "https://smartduke.studio/demo/crew/work/halo.webp" },
  { id: "fieldnotes", name: "Fieldnotes", kind: "Brand", what: "Identity for a notebook maker", year: 2025, role: "Brand & packaging", img: "https://smartduke.studio/demo/crew/work/fieldnotes.webp" },
  { id: "orbit", name: "Orbit", kind: "Product", what: "Analytics for remote teams", year: 2025, role: "Product & data viz", img: "https://smartduke.studio/demo/crew/work/orbit.webp" },
  { id: "kite", name: "Kite", kind: "Systems", what: "Design system, 140 components", year: 2024, role: "System architecture", img: "https://smartduke.studio/demo/crew/work/kite.webp" },
  { id: "lumen", name: "Lumen", kind: "Product", what: "Smart lamp and its app", year: 2024, role: "Hardware UI", img: "https://smartduke.studio/demo/crew/work/lumen.webp" },
  { id: "northwind", name: "Northwind", kind: "Product", what: "Travel planner, 2M users", year: 2023, role: "Redesign lead", img: "https://smartduke.studio/demo/crew/work/northwind.webp" },
];
export const FILTERS = ["All", "Product", "Brand", "Systems"];

/** recognition: the big number, and the list */
export const AWARDS = {
  total: 10,
  title: ["The work.", "The recognition."],
  line: "Ten awards in twelve years, for work that was meant to be used, not looked at.",
  list: [
    { year: 2026, award: "Webby Award — Best Financial App", project: "Halo" },
    { year: 2025, award: "Awwwards — Site of the Day", project: "Fieldnotes" },
    { year: 2025, award: "Red Dot — Interface Design", project: "Orbit" },
    { year: 2024, award: "Webby Award — Design System", project: "Kite" },
    { year: 2024, award: "iF Design Award — UX", project: "Lumen" },
    { year: 2023, award: "Webby Award — Travel", project: "Northwind" },
  ],
};

/** how a project goes, one step per card on the sideways track */
export const STEPS = [
  { n: "01", title: "Listen", text: "A week with your team and your users. I map what's slow, what's loved and what nobody uses.", out: "Problem map · Interviews" },
  { n: "02", title: "Sketch", text: "Many rough directions, fast. We kill most of them together and keep the one that earns its place.", out: "Flows · Wireframes" },
  { n: "03", title: "Prototype", text: "A real, clickable thing in the hands of real people, in code when it matters.", out: "Prototype · Tests" },
  { n: "04", title: "Ship", text: "Pixel-perfect specs, a living component library, and I stay until it's in the store.", out: "System · Handoff · Launch" },
];

export const ABOUT = {
  lead: "I'm Noa. For twelve years I've helped small teams build software that feels calm: fewer screens, clearer words, nothing in the way. I started in print, moved to product, and now spend half my time in code.",
  facts: [["Based in", "Lisbon, PT"], ["Working since", "2014"], ["Languages", "EN · PT · ES"], ["Currently", "Halo 2.0"]],
  tools: ["Figma", "Framer", "React", "Three.js", "Swift UI", "Rive", "Notion", "Linear"],
};

export const QUOTES = [
  { text: "Noa turned a 40-screen mess into nine screens our customers actually understand. Support tickets halved in a month.", who: "Maya Okafor", role: "CEO, Halo" },
  { text: "The rare designer who prototypes in code and writes the spec engineers wish they'd written themselves.", who: "Leo Brandt", role: "CTO, Orbit" },
  { text: "Calm, quick and stubborn about the right things. Our design system finally has an owner.", who: "Ivy Chen", role: "Head of Design, Kite" },
];

export const CONTACT = {
  big: ["Let's build", "something."],
  email: "hello@noaferreira.design",
  zone: "Europe/Lisbon",
  socials: [["Read.cv", "#"], ["LinkedIn", "#"], ["Dribbble", "#"], ["GitHub", "#"]],
};
