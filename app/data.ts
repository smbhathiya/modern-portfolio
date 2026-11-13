// ─────────────────────────────────────────────────────────────
//  PORTFOLIO CONTENT — edit this file to put in your own details.
//  Everything below is PLACEHOLDER / EXAMPLE data.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Your Name",
  handle: "YOURNAME",
  // Canonical public URL of the site (no trailing slash). Used for metadata,
  // canonical links, sitemap, robots and JSON-LD. Replace before deploying.
  siteUrl: "https://example.com",
  role: "Full-Stack Developer",
  tagline: "I build intelligent, fast and beautiful web experiences.",
  location: "Your City, Country",
  email: "you@example.com",
  resumeUrl: "#",
  about: [
    "I'm a developer who loves turning complex problems into simple, elegant interfaces. I work across the stack — from pixel-perfect frontends to reliable APIs and databases.",
    "Right now I'm focused on modern web apps with React, Next.js and TypeScript, and on bringing AI features into everyday products.",
  ],
  stats: [
    { label: "Years coding", value: "3+" },
    { label: "Projects shipped", value: "20+" },
    { label: "Technologies", value: "15+" },
  ],
};

export const socials = [
  { label: "GitHub", url: "https://github.com/" },
  { label: "LinkedIn", url: "https://www.linkedin.com/" },
  { label: "Email", url: "mailto:you@example.com" },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "REST & GraphQL", level: 78 },
      { name: "PostgreSQL / MongoDB", level: 75 },
    ],
  },
  {
    title: "Tools & AI",
    skills: [
      { name: "Git & CI/CD", level: 85 },
      { name: "Docker", level: 70 },
      { name: "LLM integration", level: 72 },
    ],
  },
];

export const projects = [
  {
    code: "PRJ-01",
    title: "Project One",
    description:
      "A short description of what this project does, the problem it solves and your role in it.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    live: "#",
    repo: "#",
  },
  {
    code: "PRJ-02",
    title: "Project Two",
    description:
      "An AI-powered app example. Replace with your real project, its impact and key features.",
    tags: ["React", "Node.js", "OpenAI API"],
    live: "#",
    repo: "#",
  },
  {
    code: "PRJ-03",
    title: "Project Three",
    description:
      "A full-stack dashboard example with authentication, charts and a REST API.",
    tags: ["PostgreSQL", "Express", "Chart.js"],
    live: "#",
    repo: "#",
  },
  {
    code: "PRJ-04",
    title: "Project Four",
    description:
      "A mobile-friendly web app example. Describe the stack and what you learned.",
    tags: ["PWA", "Firebase", "CSS"],
    live: "#",
    repo: "#",
  },
];

export const experience = [
  {
    period: "2024 — Present",
    title: "Software Engineer",
    org: "Company Name",
    detail: "What you build there, the stack you use and one measurable result.",
  },
  {
    period: "2023 — 2024",
    title: "Web Developer Intern",
    org: "Company Name",
    detail: "Key responsibilities and achievements during the internship.",
  },
  {
    period: "2020 — 2024",
    title: "BSc in Computer Science",
    org: "University Name",
    detail: "Relevant coursework, final-year project or honours.",
  },
];
