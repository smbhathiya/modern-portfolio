// ─────────────────────────────────────────────────────────────
//  PORTFOLIO CONTENT — single source of truth for the whole site.
//  Imported from the previous portfolio (C:\Users\user\Desktop\ME\Web\portfolio).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Bhathiya Lakshan",
  handle: "BHATHIYA",
  // Canonical public URL of the site (no trailing slash). Used for metadata,
  // canonical links, sitemap, robots and JSON-LD.
  siteUrl: "https://bhathiya.dev",
  role: "Full Stack Software Engineer",
  tagline:
    "Architecting scalable web applications and managing robust cloud ecosystems.",
  location: "Kadawatha, Sri Lanka",
  email: "info@bhathiya.dev",
  phone: "+94758041606",
  photo: "/bhathiya-lakshan.jpg",
  // No résumé link yet — set a URL (e.g. "/resume.pdf") to show the download button.
  resumeUrl: "",
  about: [
    "I'm a Full Stack Software Engineer from Sri Lanka, currently driving digital innovation at Ishara Madhushan Online School (IMOS) and Digi Pro Solutions.",
    "I architect and maintain full-stack web applications with Next.js and PostgreSQL, build mission-critical internal software, and manage IT systems, networks and cloud infrastructure on Vercel and Cloudflare. Before that I engineered backend services with .NET at Nanosoft Global.",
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
  description: string;
  tags: string[];
  image?: string;
  /** Empty string = no public link (internal / NDA project). */
  live: string;
  /** Label for the `live` link; defaults to "Live demo". */
  liveLabel?: string;
  repo: string;
  internal?: boolean;
};

export const projects: Project[] = [
  {
    code: "PRJ-01",
    title: "Beez PDF Studio",
    description:
      "A fast desktop app for working with PDFs, written in Rust — everything runs locally, no uploads. Organize, merge, split, compress, protect and unlock PDFs, convert images losslessly, and edit links and properties, with live page thumbnails and a Windows 11-style UI.",
    tags: ["Rust", "Desktop app", "Open source"],
    live: "https://github.com/smbhathiya/beez_pdf_studio/releases/latest",
    liveLabel: "Download",
    repo: "https://github.com/smbhathiya/beez_pdf_studio",
  },
  {
    code: "PRJ-02",
    title: "UtilBee",
    description:
      "Simple, fast and free tools for everyday tasks right in your browser — a collection of utilities crafted for daily developer and general workflows.",
    tags: ["Web", "Utility tools"],
    image: "/projects/toolkit.jpg",
    live: "https://utilbee.bhathiya.dev",
    repo: "",
  },
  {
    code: "PRJ-03",
    title: "Life Plus",
    description:
      "A personal wellness companion with a BMI calculator, water intake tracker and calorie counter, plus daily habit tracking and nutrition guidance in a motion-driven dashboard.",
    tags: ["Web", "Health", "Dashboard"],
    image: "/projects/lifeplus.jpg",
    live: "https://lifeplus.bhathiya.dev",
    repo: "https://github.com/smbhathiya/life-plus-web",
  },
  {
    code: "PRJ-04",
    title: "Green Planet",
    description:
      "An environmental awareness website on climate change, pollution, wildlife conservation and sustainable living, told through cinematic visuals and interactive content.",
    tags: ["Web", "Awareness"],
    image: "/projects/greenplanet.jpg",
    live: "https://greenplanet.bhathiya.dev",
    repo: "",
  },
  {
    code: "PRJ-05",
    title: "VantageCar",
    description:
      "A modern car dealership platform with advanced vehicle search and filtering, focused on performance and SEO for automotive e-commerce.",
    tags: ["Web", "E-commerce", "SEO"],
    image: "/projects/vantagecar.jpg",
    live: "https://vantagecar.bhathiya.dev",
    repo: "",
  },
  {
    code: "PRJ-06",
    title: "Business Landing Page",
    description:
      "A clean, modern and fully responsive open-source single-page template for businesses, ready for rapid deployment.",
    tags: ["Next.js", "Tailwind CSS", "Open source"],
    image: "/projects/landingpage.jpg",
    live: "https://landing.bhathiya.dev",
    repo: "https://github.com/smbhathiya/landing-page-2025",
  },
  {
    code: "PRJ-07",
    title: "Bliss Café",
    description:
      "A modern, responsive coffee shop website with sleek UI alignment and premium design aesthetics.",
    tags: ["Next.js", "Tailwind CSS"],
    image: "/projects/blisscafe.jpg",
    live: "https://blisscafe.bhathiya.dev",
    repo: "",
  },
  {
    code: "SYS-01",
    title: "Enterprise Expense Management System",
    description:
      "Proprietary full-stack app to track organizational spending: real-time expense logging, category-based reporting and approval workflows.",
    tags: ["Next.js", "Neon PostgreSQL", "Internal"],
    live: "",
    repo: "",
    internal: true,
  },
  {
    code: "SYS-02",
    title: "HR & Automated Payroll Platform",
    description:
      "Internal system managing 50+ employees' lifecycles — automated salary calculations, attendance tracking and leave management at IMOS.",
    tags: ["Full Stack", "Internal"],
    live: "",
    repo: "",
    internal: true,
  },
  {
    code: "SYS-03",
    title: "Student Payment & Enrollment System",
    description:
      "High-traffic system for class enrollments and payment tracking, with secure transaction handling and real-time access to digital classes.",
    tags: ["Web", "Payments", "Internal"],
    live: "",
    repo: "",
    internal: true,
  },
  {
    code: "SYS-04",
    title: "Call & CRM Management System",
    description:
      "Internal tool to manage customer inquiries and call logs, giving staff real-time student insights during calls.",
    tags: ["Web", "CRM", "Internal"],
    live: "",
    repo: "",
    internal: true,
  },
  {
    code: "SYS-05",
    title: "Inventory & Store Logistics System",
    description:
      "Inventory app for tracking physical educational materials such as tutes and books, optimized for warehouse operations and distribution.",
    tags: ["Web", "Logistics", "Internal"],
    live: "",
    repo: "",
    internal: true,
  },
];

export const experience = [
  {
    period: "Apr 2025 — Present",
    title: "Software Engineer",
    org: "Ishara Madhushan Online School (IMOS)",
    detail:
      "Architecting and maintaining the full digital ecosystem of a leading online education academy (50+ employees): mission-critical internal software and full-stack web apps with Next.js and PostgreSQL, plus IT systems, networks and cloud infrastructure on Vercel and Cloudflare.",
  },
  {
    period: "Apr 2025 — Present",
    title: "Software Engineer",
    org: "Digi Pro Solutions",
    detail:
      "Developing scalable software and leading technical architecture for client projects, building high-performance web apps that streamline complex business processes.",
  },
  {
    period: "Aug 2024 — Apr 2025",
    title: ".NET Backend Developer Intern",
    org: "Nanosoft Global",
    detail:
      "Engineered backend services in the .NET ecosystem: scalable APIs, optimized database queries and core business logic in an agile team.",
  },
  {
    period: "2024 — 2025",
    title: "BSc (Hons) in Software Engineering",
    org: "Cardiff Metropolitan University",
    detail:
      "Focus on modern web development, software architecture and project management.",
  },
  {
    period: "2022 — 2024",
    title: "Higher Diploma in Computing and Software Engineering",
    org: "Cardiff Metropolitan University",
    detail:
      "Algorithms, data structures, software design patterns and full-stack development.",
  },
];
