import { experience, profile, projects, services, skillGroups, socials } from "../data";
import { servicePageList } from "../service-pages";

// Plain-text site summary for AI assistants and LLM-based search (llmstxt.org).
// Generated from the same data as the site, so it never goes stale.

export function GET() {
  const body = `# ${profile.name}

> ${profile.name} is a ${profile.role} based in ${profile.location}, building web applications and internal business systems (LMS, payroll, CRM, inventory) with React, Next.js, TypeScript, Node.js, .NET and PostgreSQL, and managing cloud infrastructure on Vercel and Cloudflare.

Website: ${profile.siteUrl}
Email: ${profile.email}
Available for freelance projects, full-time roles and collaborations.

## Home page sections

- [About](${profile.siteUrl}/#about): background, principles and stats
- [Skills](${profile.siteUrl}/#skills): ${skillGroups.map((g) => g.title).join(", ")}
- [Services](${profile.siteUrl}/#services): ${services.map((s) => s.title).join("; ")}
- [Projects](${profile.siteUrl}/#projects): public projects and NDA-protected enterprise systems
- [Experience](${profile.siteUrl}/#experience): work history and education
- [Contact](${profile.siteUrl}/#contact): contact form, email and phone

## Service pages

${servicePageList.map((p) => `- [${p.heading}](${profile.siteUrl}${p.path}): ${p.description}`).join("\n")}

## Public projects

${projects
  .filter((p) => !p.internal)
  .map((p) => `- ${p.title}${p.tagline ? ` - ${p.tagline}` : ""}: ${p.description}${p.live ? ` (${p.live})` : ""}`)
  .join("\n")}

## Professional work (under NDA, no public pages)

${projects
  .filter((p) => p.internal)
  .map((p) => `- ${p.title}: ${p.description}`)
  .join("\n")}

## Experience & education

${experience.map((e) => `- ${e.title}, ${e.org} (${e.period})`).join("\n")}

## Profiles

${socials
  .filter((s) => s.url.startsWith("http"))
  .map((s) => `- ${s.url}`)
  .join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
