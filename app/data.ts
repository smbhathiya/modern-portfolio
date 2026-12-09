// ─────────────────────────────────────────────────────────────
//  PORTFOLIO CONTENT - single source of truth for the whole site.
//  Imported from the previous portfolio (C:\Users\user\Desktop\ME\Web\portfolio).
// ─────────────────────────────────────────────────────────────

import projectsData, { type Project as ProjectSource } from "./projects-data";
import { processSteps, servicesData, servicesFaqs } from "./services-data";

export const profile = {
  name: "Bhathiya Lakshan",
  handle: "BHATHIYA",
  // Canonical public URL of the site (no trailing slash). Used for metadata,
  // canonical links, sitemap, robots and JSON-LD.
  siteUrl: "https://m.bhathiya.dev",
  role: "Full Stack Software Engineer",
  tagline:
    "Architecting scalable web applications and managing robust cloud ecosystems.",
  location: "Kadawatha, Sri Lanka",
  email: "info@bhathiya.dev",
  phone: "+94758041606",
  photo: "/bhathiya-lakshan.jpg",
  // Transparent cut-out used in the About panel
  cutout: "/me-nobg.png",
  // No résumé link yet - set a URL (e.g. "/resume.pdf") to show the download button.
  resumeUrl: "",
  about: [
    "I'm a Full Stack Software Engineer based in Kadawatha, Sri Lanka, focused on designing and building scalable web applications and mission-critical internal platforms.",
    "Currently, I architect and manage the end-to-end digital ecosystem at IMOS (supporting 50+ staff across payroll, enrollment, CRM and logistics) while building client software at Digi Pro Solutions. Before that I engineered backend services with .NET at Nanosoft Global.",
  ],
  stats: [
    { label: "Years professional", value: "2+" },
    { label: "Projects shipped", value: "10+" },
    { label: "Technologies", value: "20+" },
  ],
};

export const socials = [
  { label: "GitHub", url: "https://github.com/smbhathiya" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/bhathiya-lakshan-91579722a/" },
  { label: "X", url: "https://x.com/smbhathiya" },
  { label: "Facebook", url: "https://www.facebook.com/smbhathiya" },
  { label: "Email", url: "mailto:info@bhathiya.dev" },
];

// `level` is optional; the old portfolio listed skills without levels.
export type Skill = { name: string; level?: number };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend & Core",
    skills: [
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "SASS" },
    ],
  },
  {
    title: "Backend & Systems",
    skills: [
      { name: ".NET / C#" },
      { name: "Node.js" },
      { name: "Python" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Firebase" },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker" },
      { name: "AWS" },
      { name: "Vercel" },
      { name: "Stripe" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Figma" },
    ],
  },
];

export type Project = {
  code: string;
  title: string;
  tagline?: string;
  description: string;
  tags: string[];
  stack?: string[];
  features?: string[];
  image?: string;
  /** Empty string = no public link (internal / NDA project). */
  live: string;
  /** Label for the `live` link; defaults to "Live demo". */
  liveLabel?: string;
  repo: string;
  internal?: boolean;
};

const RELEASE_LINKS: Record<string, string> = {
  "beez-pdf-studio": "https://github.com/smbhathiya/beez_pdf_studio/releases/latest",
};

const publicData = projectsData.filter((p) => !p.isInternal);
const internalData = projectsData.filter((p) => p.isInternal);

const toProject = (p: ProjectSource, code: string): Project => ({
  code,
  title: p.title,
  tagline: p.tagline,
  description: p.description,
  tags: p.tag.filter((t) => t !== "All"),
  stack: p.stack,
  features: p.features,
  image: p.images[0],
  live: p.isInternal ? "" : (RELEASE_LINKS[p.slug] ?? p.previewUrl ?? ""),
  liveLabel: RELEASE_LINKS[p.slug] ? "Download" : undefined,
  repo: p.gitUrl ?? "",
  internal: p.isInternal,
});

const pad = (n: number) => String(n + 1).padStart(2, "0");

export const projects: Project[] = [
  ...publicData.map((p, i) => toProject(p, `PRJ-${pad(i)}`)),
  ...internalData.map((p, i) => toProject(p, `SYS-${pad(i)}`)),
];

export const services = servicesData.map((s) => ({
  index: s.index,
  title: s.title,
  summary: s.shortDescription,
  deliverables: s.deliverables,
  stack: s.stack,
}));

export const workProcess = processSteps;
export const faqs = servicesFaqs;

// Search-snippet friendly description (<= ~160 chars) used for <meta> and social cards.
export const seoDescription =
  "Software Engineer in Sri Lanka specializing in React, Next.js, TypeScript and Node.js. I build custom LMS, payroll, CRM and cloud systems for businesses.";

export const twitterHandle = "@smbhathiya";

export const principles = [
  {
    title: "Reliability Over Hype",
    description:
      "Proven, maintainable architectures and strong typing so production systems stay predictable long after launch.",
  },
  {
    title: "Performance as a Feature",
    description:
      "Fast page loads, lean bundles, indexed database queries and clean SEO foundations from day one.",
  },
  {
    title: "Business-First Engineering",
    description:
      "Every technical decision maps to real operational impact: saving staff hours, reducing errors, improving clarity.",
  },
];

export const seoKeywords = [
  "Bhathiya Lakshan",
  "Bhathiya.dev",
  "smbhathiya",
  "Full Stack Software Engineer Sri Lanka",
  "Software Engineer Sri Lanka",
  "Next.js Developer Sri Lanka",
  "React TypeScript Developer",
  "Node.js Developer Sri Lanka",
  ".NET Backend Developer",
  "Custom Software Development Sri Lanka",
  "LMS Development Sri Lanka",
  "Payroll Software Developer",
  "Custom CRM Development",
  "PostgreSQL Developer",
  "Vercel Cloudflare Infrastructure",
  "Web Application Developer Colombo",
  "Freelance Software Engineer Sri Lanka",
  "Rust Desktop Developer",
  "Beez Video Studio",
  "Beez PDF Studio",
  "PDF Decoder",
];

export const experience = [
  {
    period: "Apr 2025 - Present",
    title: "Software Engineer",
    org: "Ishara Madhushan Online School (IMOS)",
    detail:
      "Architecting and maintaining the full digital ecosystem of a leading online education academy (50+ employees): mission-critical internal software and full-stack web apps with Next.js and PostgreSQL, plus IT systems, networks and cloud infrastructure on Vercel and Cloudflare.",
  },
  {
    period: "Apr 2025 - Present",
    title: "Software Engineer",
    org: "Digi Pro Solutions",
    detail:
      "Developing scalable software and leading technical architecture for client projects, building high-performance web apps that streamline complex business processes.",
  },
  {
    period: "Aug 2024 - Apr 2025",
    title: ".NET Backend Developer Intern",
    org: "Nanosoft Global",
    detail:
      "Engineered backend services in the .NET ecosystem: scalable APIs, optimized database queries and core business logic in an agile team.",
  },
  {
    period: "2024 - 2025",
    title: "BSc (Hons) in Software Engineering",
    org: "Cardiff Metropolitan University",
    detail:
      "Focus on modern web development, software architecture and project management.",
  },
  {
    period: "2022 - 2024",
    title: "Higher Diploma in Computing and Software Engineering",
    org: "Cardiff Metropolitan University",
    detail:
      "Algorithms, data structures, software design patterns and full-stack development.",
  },
];
