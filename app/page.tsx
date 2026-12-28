import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import NanoMesh from "./components/mesh/NanoMesh";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import { faqs, profile, projects, seoDescription, services, skillGroups, socials } from "./data";

// Set here, not in the layout, so other pages never inherit the home page as their canonical.
export const metadata: Metadata = { alternates: { canonical: "/" } };

// Structured data (schema.org) describing the site owner. Built from data.ts.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: profile.name,
      description: seoDescription,
      inLanguage: "en-US",
      author: { "@id": `${profile.siteUrl}/#person` },
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      alternateName: ["smbhathiya", "Bhathiya"],
      description: seoDescription,
      url: profile.siteUrl,
      image: `${profile.siteUrl}${profile.photo}`,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kadawatha",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
      sameAs: socials
        .filter((s) => !s.url.startsWith("mailto:"))
        .map((s) => s.url),
      worksFor: [
        { "@type": "Organization", name: "Ishara Madhushan Online School (IMOS)" },
        { "@type": "Organization", name: "Digi Pro Solutions" },
      ],
      alumniOf: { "@type": "CollegeOrUniversity", name: "Cardiff Metropolitan University" },
      telephone: profile.phone,
      knowsAbout: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#profilepage`,
      url: profile.siteUrl,
      name: `${profile.name} - ${profile.role}`,
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${profile.siteUrl}/#service`,
      name: "Bhathiya.dev - Custom Software Development",
      url: profile.siteUrl,
      image: `${profile.siteUrl}/opengraph-image`,
      telephone: profile.phone,
      email: profile.email,
      founder: { "@id": `${profile.siteUrl}/#person` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kadawatha",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
      areaServed: ["LK", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((sv) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: sv.title, description: sv.summary },
        })),
      },
    },
    {
      "@type": "ItemList",
      "@id": `${profile.siteUrl}/#projects`,
      name: "Projects",
      itemListElement: projects
        .filter((p) => !p.internal)
        .map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            description: p.description,
            creator: { "@id": `${profile.siteUrl}/#person` },
            ...(p.live ? { url: p.live } : {}),
            ...(p.image ? { image: `${profile.siteUrl}${p.image}` } : {}),
          },
        })),
    },
    {
      "@type": "FAQPage",
      "@id": `${profile.siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <NanoMesh />
      <Nav />
      <main className="relative flex-1 overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
