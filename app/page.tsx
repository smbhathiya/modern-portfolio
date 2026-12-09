import BootSequence from "./components/BootSequence";
import ParticleField from "./components/ParticleField";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import { profile, skillGroups, socials } from "./data";

// Structured data (schema.org) describing the site owner. Built from data.ts.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: profile.name,
      description: profile.tagline,
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      description: profile.tagline,
      url: profile.siteUrl,
      image: `${profile.siteUrl}${profile.photo}`,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kadawatha",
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
      knowsAbout: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BootSequence />
      <ParticleField />
      <Nav />
      <main className="relative flex-1">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
