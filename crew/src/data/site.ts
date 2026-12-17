/**
 * AAKAR — every word on the website lives here.
 *
 * Source of truth: the AAKAR Brand & Website Brief. Rules that apply to everything in this file:
 *  - Nothing invented: no clients, testimonials, awards, team members, results, credentials or locations.
 *  - Capabilities are split into what AAKAR does today ("current") and what it is still exploring ("exploring").
 *    Exploring capabilities must never be described as established services.
 *  - Collections that need real, approved material (WORK, CLIENTS, QUOTES, AWARDS) are intentionally empty.
 *    The components that show them render nothing until they have data.
 */

/* ───────────────────────── contact (one place, used everywhere) ───────────────────────── */

const WHATSAPP_NUMBER = "919409084511"; // +91 9409084511 in international format, without "+" or spaces
const WHATSAPP_TEXT = "Hi AAKAR, I'd like to discuss a project. I have a challenge or idea I'd like to explore.";

export const CONTACT = {
  email: "aakarrr04@gmail.com",
  whatsappDisplay: "+91 9409084511",
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`,
  /** only add a social link once the real, verified profile URL exists: [label, url] */
  socials: [
    ["Instagram", "https://www.instagram.com/aakarstudio_04?cnvx=MXdxejk1eDl3bzE2Mw%3D%3D&utm_source=qr"],
  ] as [string, string][],
  instagramHandle: "@aakarstudio_04",
  instagramUrl: "https://www.instagram.com/aakarstudio_04?cnvx=MXdxejk1eDl3bzE2Mw%3D%3D&utm_source=qr",
  /** the closing call-to-action at the end of every page */
  eyebrow: "Contact",
  big: ["Let's build", "something meaningful."],
  text: "Have an idea, a project or a business challenge? Let's talk about how AAKAR can help turn it into something meaningful.",
  footer: "An independent Strategy, Design & Technology Studio helping businesses turn challenges and opportunities into meaningful outcomes.",
};

/** the current year, so the footer never goes out of date */
export const year = () => new Date().getFullYear();

/* ───────────────────────── global + hero ───────────────────────── */

export const SITE = {
  logo: "AAKAR",
  tagline: "Ideas into Form.",

  /**
   * Interim single-page navigation. When the separate pages are built it becomes
   * Home · About · What We Do · Work · Contact. "Work" stays out until there is approved work to show.
   */
  nav: [
    { label: "What we do", href: "#what-we-do" },
    { label: "How we work", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Start a project", href: "#contact" },

  /* the hero */
  hello: "AAKAR — Ideas into Form.",
  headline: ["Ideas deserve more", "than just execution."],
  role: "Strategy · Design · Technology",
  intro: "We bring strategy, design and technology together to turn ambitious ideas into meaningful outcomes.",
  primary: { label: "Start a conversation", href: "#contact" },
  /** becomes "Explore what we do" once the What We Do page exists */
  secondary: { label: "Explore what we do", href: "#what-we-do" },
  /** the file name shown in the hero's design-tool toolbar */
  file: "aakar / ideas-into-form",
  /** counts that are simply facts about how AAKAR is organised (see PROCESS, OUTCOMES) */
  stats: [
    { value: 3, suffix: "", label: "Disciplines", pad: true },
    { value: 4, suffix: "", label: "Outcome areas", pad: true },
    { value: 2, suffix: "", label: "Ways to work", pad: true },
  ],
  /** the status badge in the hero inspector */
  available: "Open to enquiries",
  /** small meta lines in the hero's footer bar */
  meta: "Independent · Founder-led studio",
  /**
   * The founder portrait: a cut-out on a transparent background (PNG or WebP), 3:4, in /public.
   * Set to "" to show the typographic founder card in the About section instead.
   */
  portrait: "/portrait.webp",
  /** how many agent cursors build the hero, and how many layers the status pill counts (decorative) */
  agents: 24,
  layers: 284,
};

export const FOUNDER = {
  name: "Nirmit Thakkar",
  role: "Founder & Studio Lead",
  focus: "Strategy · Creative Direction · Digital Experiences",
};

/* ───────────────────────── home: point of view, outcomes, capabilities ───────────────────────── */

export const POINT_OF_VIEW = {
  eyebrow: "Our point of view",
  title: "The right solution starts with the right question.",
  body: [
    "A website, an app, a new identity or an automated workflow is only useful when it addresses the right need. Before jumping into execution, we take time to understand the context, challenge assumptions and identify what will make a meaningful difference.",
    "Then we bring the right mix of thinking, creativity and technology to the work.",
  ],
  quote: "Less about delivering tasks. More about making the work matter.",
};

export type Status = "current" | "partial" | "exploring";

/** the four outcomes AAKAR leads with. `status` keeps the cards honest about what is available today. */
export const OUTCOMES = {
  eyebrow: "What we help move forward",
  title: "What are you looking to achieve?",
  intro: "Every business has different priorities. We focus on understanding the outcome first, then identifying the work that can help move it forward.",
  cards: [
    {
      n: "01",
      title: "Business growth & digital presence",
      text: "Build a clearer, more useful digital presence that communicates your value and helps people take the next step.",
      status: "current" as Status,
    },
    {
      n: "02",
      title: "Digital products",
      text: "Turn an idea or product requirement into a thoughtful digital experience, from early direction to an agreed build.",
      status: "partial" as Status,
      note: "Websites and UI/UX design today. Mobile applications and SaaS products are still under exploration.",
    },
    {
      n: "03",
      title: "Brand recognition & positioning",
      text: "Bring clarity to how your business is positioned and consistency to how it communicates.",
      status: "current" as Status,
    },
    {
      n: "04",
      title: "Business efficiency through technology & AI",
      text: "Explore practical ways to improve workflows, connect tools and reduce repetitive work.",
      status: "exploring" as Status,
      note: "Under exploration. Not yet offered as an established service.",
    },
  ],
};

export const EXPLORING_NOTE = "Under exploration. Not yet offered as an established service.";

export const CAPABILITIES = {
  eyebrow: "What we bring to the table",
  title: "Different disciplines. One connected approach.",
  intro:
    "The best solution is not always one discipline working alone. We bring together strategy, design and technology according to what the challenge actually needs.",
  /** what AAKAR delivers today */
  currentLabel: "Current focus",
  current: [
    {
      id: "graphic-design",
      title: "Graphic Design",
      text: "Purposeful creative work that helps a business communicate clearly, in digital channels and in print.",
      items: ["Social media creatives", "Campaign design", "Posters and banners", "Brochures and flyers", "Presentation design", "Print-ready artwork"],
    },
    {
      id: "branding-creative",
      title: "Branding & Creative",
      text: "A brand is more than a logo. It is the impression people form through what a business says, how it looks and how consistently it shows up. We help shape the visual and communication elements that make a brand easier to recognise and understand.",
      items: ["Logo design", "Visual identity systems", "Colour and typography direction", "Brand guidelines", "Creative direction"],
    },
    {
      id: "website-design-development",
      title: "Website Design & Development",
      text: "A website needs more than working code. It needs a clear purpose, a considered experience and a reliable implementation. We bring design and development together to turn an agreed idea into a usable website.",
      items: ["Business websites", "Landing pages", "Responsive layouts", "Content and page structure"],
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      text: "Good digital experiences make complex things feel clear. We consider the people using a product, what they need to accomplish and how the interface can support them. Offered within AAKAR’s current capabilities.",
      items: ["User flows", "Wireframes", "Interactive prototypes", "Interface design", "Responsive design"],
    },
  ],
  /** what AAKAR is still developing: never presented as an established service */
  exploringLabel: "Under exploration",
  exploring: [
    {
      id: "ai-automation",
      title: "AI Automation",
      text: "Exploring how AI tools and workflow automation can reduce repetitive work where there is a clear use case. The use case comes first, then the technology.",
    },
    {
      id: "advanced-ai",
      title: "Advanced AI Solutions",
      text: "Learning how more advanced, custom AI-enabled solutions could be applied responsibly, with privacy, accuracy and human review in mind.",
    },
    {
      id: "mobile-apps",
      title: "Mobile Applications",
      text: "Exploring mobile application design and development as a future direction.",
    },
    {
      id: "saas",
      title: "SaaS Products",
      text: "Exploring the design and development of software-as-a-service products as a future direction.",
    },
  ],
  cta: "Explore our capabilities",
};

/* ───────────────────────── how we work (the Process section) ───────────────────────── */

export const PROCESS = {
  label: "How we work",
  title: ["Start with a challenge.", "Or bring us a clear brief."],
  intro:
    "Some projects need a partner to help define the right solution. Others need a capable partner to deliver a specific part of the work. We can discuss either approach, subject to the project’s scope and delivery requirements.",
  /** the two routes; `out` lists the stages a route may include, depending on the project */
  steps: [
    {
      n: "A",
      title: "From challenge to solution",
      text: "Bring us the problem, opportunity or early idea. We’ll work with you to understand it, define a direction and deliver the agreed solution.",
      out: "May include: Conversation · Discovery · Direction · Proposal · Build · Delivery",
    },
    {
      n: "B",
      title: "Collaborate on execution",
      text: "Already have a brief or plan? We’ll work alongside your team on the design, development or technology work you need.",
      out: "May include: Brief review · Responsibilities · Plan · Collaboration · Delivery · Handover",
    },
  ],
};

/* ───────────────────────── about ───────────────────────── */

export const ABOUT = {
  label: "A little about AAKAR",
  title: "Thoughtful work, built around what matters.",
  lead: "AAKAR is being built by Nirmit Thakkar around a simple belief: good work begins with understanding the bigger picture and choosing the right way forward, not simply starting with a list of deliverables.",
  body: "The studio brings strategic thinking, creative problem-solving and technology together.",
  /** founder details (brief, "Founder details") */
  facts: [
    ["Role", "Founder & Studio Lead"],
    ["Background", "IT student, with graphic design and website creation experience"],
    ["Focus", "Strategy, creative direction and digital experiences"],
    ["Exploring", "AI-assisted coding"],
  ],
  cta: "Get to know AAKAR",
};

/** the full About page (built in a later stage) */
export const ABOUT_PAGE = {
  eyebrow: "About AAKAR",
  headline: "A different way to think about getting things done.",
  intro: "AAKAR is a founder-led Strategy, Design & Technology Studio being built by Nirmit Thakkar around a simple belief: good work begins with understanding what actually needs to change.",
  why: {
    title: "Ideas need more than execution.",
    body: [
      "An idea can have potential and still need direction. A business can have a clear goal and still need the right solution. A digital product can have strong functionality and still need a better experience.",
      "We believe the work becomes more meaningful when the problem is understood before the solution is chosen. That’s why we bring thinking, creativity and technology into the same conversation.",
    ],
  },
  principles: [
    { title: "Understand before assuming.", text: "We take time to understand the context, people and objective before recommending a direction." },
    { title: "Choose the right tool for the problem.", text: "We do not believe every challenge needs the same solution. The approach should fit the need, constraints and intended outcome." },
    { title: "Make the work useful.", text: "Good execution matters, but it should serve a purpose. We focus on creating solutions that are clear, considered and practical." },
  ],
  founder: {
    title: "Built with curiosity. Guided by purpose.",
    body: "AAKAR is being built by Nirmit Thakkar, an IT student and creative builder interested in the intersection of design and technology. His work and learning span graphic design, website creation and the exploration of AI-assisted coding. Through AAKAR, he is bringing these interests together to build a studio focused on understanding real challenges and creating useful digital solutions.",
    interests: "Graphic design, website development and AI-assisted coding",
  },
  together:
    "Strategy helps define the direction. Design makes ideas understandable and usable. Technology makes solutions work in the real world. AAKAR brings these disciplines together so the work can move from thought to form.",
  closing: { title: "Ideas into Form.", text: "If you have a challenge, an opportunity or something you want to build, let’s start with a conversation." },
};

/* ───────────────────────── what we do (page, built in a later stage) ───────────────────────── */

export const WHAT_WE_DO_PAGE = {
  eyebrow: "Capabilities",
  headline: "The right mix of thinking, design and technology.",
  intro: "No two challenges are exactly alike. We bring together the capabilities needed to understand the problem, shape the direction and deliver the right solution.",
  note: "Our capabilities are connected. A project may need one focused discipline or a combination of several. We recommend the scope based on the objective, not on a fixed list of services.",
  closing: {
    title: "Not sure which capability you need?",
    text: "That’s okay. Tell us what you’re trying to achieve and we’ll start by understanding the challenge.",
    cta: "Talk through your project",
  },
};

/* ───────────────────────── work ───────────────────────── */

export type Project = {
  id: string;
  name: string;
  /** the filter it sits under, e.g. a discipline */
  kind: string;
  /** one-sentence summary */
  what: string;
  year: number;
  /** AAKAR's actual contribution */
  role: string;
  /** 16:10 cover in public/work/ (leave empty for the typographic stand-in) */
  img: string;
  /** must be set honestly: "Client project" | "Concept" | "Exploration" | "Self-initiated project" */
  label: string;
};

/**
 * Only genuine, approved projects and clearly labelled personal explorations belong here.
 * While this is empty the Work section is not shown anywhere on the site.
 */
export const WORK: Project[] = [];
export const FILTERS: string[] = ["All"];

export const WORK_PAGE = {
  eyebrow: "Selected work",
  title: ["Work shaped by", "ideas and intent."],
  intro: "A selection of projects, experiments and solutions that show how we approach challenges and turn thinking into tangible work.",
};

/** no approved clients, testimonials or awards yet — these stay empty until real material exists */
export const CLIENTS: string[] = [];
export const QUOTES: { text: string; who: string; role: string }[] = [];
export const AWARDS: { total: number; title: [string, string]; line: string; list: { year: number; award: string; project: string }[] } = {
  total: 0,
  title: ["The work.", "The recognition."],
  line: "",
  list: [],
};

/* ───────────────────────── contact page + enquiry form (built in a later stage) ───────────────────────── */

export const CONTACT_PAGE = {
  eyebrow: "Start a conversation",
  headline: "Tell us what you’re trying to make possible.",
  intro: "Have a challenge to solve, an idea to explore or a project that needs the right partner? Tell us a little about it. You do not need to arrive with every detail figured out.",
  outcomes: [
    "Improve business growth or digital presence",
    "Build or launch a digital product",
    "Strengthen brand recognition or positioning",
    "Improve business efficiency through technology or AI",
    "Explore an idea or discuss another challenge",
  ],
  stages: ["Exploring an idea", "Defining the direction", "Have a clear brief", "Ready to begin", "Improving an existing solution"],
  budgets: ["Not sure yet"],
  submit: "Send project enquiry",
  success: "Thanks for reaching out. Your enquiry has been received. We’ll review the details and get back to you.",
  error: "We couldn’t send your enquiry just now. Please try again or contact us directly by email.",
  privacy: "The details you submit will be used only to respond to your enquiry.",
};

/* ───────────────────────── FAQ ───────────────────────── */

export const FAQ = [
  {
    q: "What does AAKAR do?",
    a: "AAKAR brings strategy, design and technology together to help businesses solve challenges and build meaningful solutions. Our current focus is graphic design, branding and creative work, website design and development, and UI/UX design.",
  },
  {
    q: "Do I need to know exactly what I need before contacting you?",
    a: "No. You can start with a challenge, an idea or an outcome you want to work towards. We can begin by understanding the context and exploring a suitable direction.",
  },
  {
    q: "Can AAKAR work with an existing team?",
    a: "We can discuss a defined role alongside your existing strategy, brief or internal team. The work we accept depends on the required capability and the project scope.",
  },
  {
    q: "Can AAKAR handle a project from start to finish?",
    a: "Depending on the project and its scope, AAKAR can support work from initial direction through design, development and agreed delivery within its current focus areas. The exact responsibilities and deliverables are confirmed before the project begins.",
  },
  {
    q: "Does AAKAR build websites and applications?",
    a: "Website design and development and UI/UX design are part of AAKAR’s current focus. Mobile applications and SaaS products are still under exploration and are not offered as established services yet.",
  },
  {
    q: "Does AAKAR work on AI automation?",
    a: "AI automation is something AAKAR is exploring and developing. It is not yet offered as an established service. If it is relevant to your challenge, we can talk about whether it is suitable and what a realistic scope would be.",
  },
  {
    q: "How much does a project cost?",
    a: "Pricing depends on the project’s objectives, scope, complexity and timeline. AAKAR uses custom project pricing. Share some details and we can discuss an appropriate scope.",
  },
  {
    q: "How do we get started?",
    a: `Email ${CONTACT.email} or contact AAKAR on WhatsApp at ${CONTACT.whatsappDisplay}. A project enquiry form will be available on the Contact page.`,
  },
  {
    q: "Does AAKAR offer ongoing support?",
    a: "Ongoing support, maintenance or improvement can be discussed and agreed separately where a project requires it. It is not automatically included in every project.",
  },
];

/* ───────────────────────── SEO (per page) ───────────────────────── */

export const SEO = {
  home: { title: "AAKAR — Strategy, Design & Technology Studio", description: "AAKAR brings strategy, design and technology together to help businesses build digital products, strengthen brands and improve how they work." },
  about: { title: "About AAKAR — Ideas into Form", description: "Learn about AAKAR, an independent Strategy, Design & Technology Studio focused on understanding challenges and building meaningful solutions." },
  whatWeDo: { title: "What We Do — Strategy, Design & Technology | AAKAR", description: "Explore AAKAR’s current focus across graphic design, branding, website design and development, and UI/UX design." },
  work: { title: "Selected Work — AAKAR", description: "Explore selected projects and creative explorations from AAKAR across strategy, design and technology." },
  contact: { title: "Start a Project — Contact AAKAR", description: "Have a challenge, opportunity or idea? Start a conversation with AAKAR about your next strategy, design or technology project." },
};
