import type { Metadata } from "next";
import { profile, twitterHandle } from "./data";

/**
 * One page per thing people search for (see docs/seo/keyword-research.md).
 * Every claim here must match real work in projects-data.ts or data.ts.
 */
export type ServicePage = {
  path: `/services/${string}`;
  /** Short link label. */
  label: string;
  /** Id of the matching entry in services-data.ts. */
  parent: string;
  /** <title>, without the site name. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; body: string; points?: string[] }[];
  /** Slugs from projects-data.ts shown as proof. */
  projects: string[];
  faqs: { question: string; answer: string }[];
  stack: string[];
};

export const servicePages = {
  lms: {
    path: "/services/lms-system-sri-lanka",
    label: "LMS and class management",
    parent: "enterprise-systems",
    title: "LMS & Class Management Systems in Sri Lanka",
    description:
      "Custom learning management systems for online schools and tuition classes in Sri Lanka: student enrollment, payment tracking and access to digital classes.",
    heading: "LMS and class management systems in Sri Lanka",
    intro:
      "I build learning management systems for online schools, academies and tuition classes. I work on this every day: I run the digital systems of Ishara Madhushan Online School, an online academy with more than 50 staff.",
    sections: [
      {
        heading: "What the system can handle",
        body: "Most schools start with spreadsheets, bank slips and chat groups. A single system keeps the student, the class and the payment together, so staff can see who has paid and who should have access.",
        points: [
          "Student registration and class enrollment",
          "Payment tracking for each student and class",
          "Access to digital classes that follows payment status",
          "Student details on screen while staff answer a call",
          "Stock and distribution of tutes and books",
          "Reports for management",
        ],
      },
      {
        heading: "Custom build or ready-made LMS?",
        body: "A ready-made LMS is usually the cheaper choice if you mainly need to publish lessons and quizzes. A custom system makes sense when the work around the lessons is the hard part: monthly class fees, printed tutes, call handling, or several teachers and batches. If a ready-made product fits you better, I'll say so.",
      },
    ],
    projects: ["student-payment-enrollment-system", "call-crm-management-system", "inventory-store-logistics-system"],
    faqs: [
      {
        question: "Can it work for a single tuition class?",
        answer:
          "Yes. We can start with enrollment and payment tracking, then add more once those are in daily use.",
      },
      {
        question: "How much does a custom LMS cost?",
        answer:
          "It depends on the features and the number of user roles. Send me a short list of what you need and I'll reply with a scope, timeline and proposal.",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel", "Cloudflare"],
  },
  payroll: {
    path: "/services/payroll-system-sri-lanka",
    label: "Payroll and HR",
    parent: "enterprise-systems",
    title: "Custom Payroll & HR Systems in Sri Lanka",
    description:
      "Custom payroll and HR software for Sri Lankan businesses: salary calculation, attendance and leave in one system, by the engineer behind a 50+ staff platform.",
    heading: "Payroll and HR systems in Sri Lanka",
    intro:
      "I build payroll systems around the way your company actually pays people. The one I built for Ishara Madhushan Online School covers salary calculation, attendance and leave for more than 50 employees.",
    sections: [
      {
        heading: "What the system can handle",
        body: "Payroll takes days when attendance, leave and salary rules live in different files. Bringing them together means the monthly run starts from data you already have.",
        points: [
          "Employee records from joining to leaving",
          "Attendance and leave tracking",
          "Salary calculation with your own allowances and deductions",
          "Separate access for HR, managers and accounts",
          "Reports and a history of past months",
        ],
      },
      {
        heading: "When a custom payroll system is worth it",
        body: "Standard payroll software suits companies with fixed monthly salaries. Custom software helps when pay depends on classes taught, shifts, commissions or other rules that a standard package can't express, or when payroll has to connect to systems you already use.",
      },
    ],
    projects: ["hr-automated-payroll-platform", "enterprise-expense-management-system"],
    faqs: [
      {
        question: "Can it calculate EPF and ETF?",
        answer:
          "Yes, contributions can be part of the calculation. We agree on the exact rules with your accountant first, and check the results against a past month before you rely on them.",
      },
      {
        question: "What does a payroll system cost?",
        answer:
          "It depends on how many pay rules, roles and reports you need. Tell me how you run payroll today and I'll reply with a scope, timeline and proposal.",
      },
    ],
    stack: ["Next.js", ".NET / C#", "Node.js", "PostgreSQL"],
  },
  crm: {
    path: "/services/crm-inventory-system-sri-lanka",
    label: "CRM and inventory",
    parent: "enterprise-systems",
    title: "Custom CRM & Inventory Systems in Sri Lanka",
    description:
      "Custom CRM and inventory management systems for Sri Lankan businesses: customer calls and inquiries, stock, distribution and expense approvals.",
    heading: "CRM and inventory systems in Sri Lanka",
    intro:
      "I build internal systems that replace scattered spreadsheets: who called, what they asked for, what is in the store and what was sent out. I've built both a call-handling CRM and a stock system that staff use at work.",
    sections: [
      {
        heading: "Customer and call management",
        body: "When a customer calls, your staff should see who they are without searching through files. The CRM can connect to your existing database, so nothing is typed twice.",
        points: [
          "Inquiry and call logs",
          "Customer details on screen during the call",
          "Follow-ups assigned to a person",
          "Reports by day, person or inquiry type",
        ],
      },
      {
        heading: "Stock, store and expenses",
        body: "The same approach works for physical goods and spending. Each movement is recorded once and shows up in the reports.",
        points: [
          "Stock levels and store movements",
          "Distribution tracking",
          "Expense logging by category",
          "Approval steps before money is spent",
        ],
      },
    ],
    projects: ["call-crm-management-system", "inventory-store-logistics-system", "enterprise-expense-management-system"],
    faqs: [
      {
        question: "Can we start with only one part?",
        answer: "Yes, and I recommend it. Start with the part that costs your team the most time, then add the next one.",
      },
      {
        question: "Can you move our data from Excel?",
        answer:
          "Yes. Existing spreadsheets can be cleaned up and imported, so your team starts with real data.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  web: {
    path: "/services/web-development-sri-lanka",
    label: "Websites and web apps",
    parent: "web-applications",
    title: "Freelance Web Developer in Sri Lanka",
    description:
      "Freelance web developer in Sri Lanka building fast business websites and web apps with Next.js and React. See live examples and ask for a proposal.",
    heading: "Freelance web developer in Sri Lanka",
    intro:
      "I design and build websites and web applications for businesses in Sri Lanka and abroad. You work directly with the engineer who writes the code, from the first call to launch and support.",
    sections: [
      {
        heading: "What I build",
        body: "Every site is built with Next.js and React rather than a page builder. That keeps pages quick and leaves room to add logins, payments or an admin area later.",
        points: [
          "Business websites and landing pages",
          "Web applications with logins and user roles",
          "Online payments with Stripe",
          "Search setup: page titles, sitemap and structured data",
          "Hosting, domain, SSL and backups",
        ],
      },
      {
        heading: "What decides the price",
        body: "Website prices in Sri Lanka vary widely because the work does. The main factors are the number of page designs, whether you have text and photos ready, whether you need to edit content yourself, and features such as payments or bookings. Send me those four answers and I can give you a proper quote.",
      },
    ],
    projects: ["vantagecar-car-dealership", "bliss-cafe-coffee-shop", "business-landing-page-template", "life-plus"],
    faqs: [
      {
        question: "Do you work with clients outside Sri Lanka?",
        answer: "Yes. I work remotely from Kadawatha (UTC+5:30), with weekly previews and scheduled calls.",
      },
      {
        question: "Can you improve a website I already have?",
        answer: "Yes. I can work on speed, search setup and design, or rebuild it if that turns out to be cheaper.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
} satisfies Record<string, ServicePage>;

export const servicePageList: ServicePage[] = Object.values(servicePages);

export function servicePageMetadata(page: ServicePage): Metadata {
  const title = `${page.title} | ${profile.name}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      url: page.path,
      siteName: profile.name,
      title,
      description: page.description,
      locale: "en_US",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description: page.description,
      images: ["/opengraph-image"],
    },
  };
}
