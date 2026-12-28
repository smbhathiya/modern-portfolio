import Link from "next/link";
import { Icon } from "../components/Icon";
import JsonLd from "../components/JsonLd";
import NanoMesh from "../components/mesh/NanoMesh";
import { profile } from "../data";
import projectsData from "../projects-data";
import { servicePageList, type ServicePage } from "../service-pages";
import Footer from "./Footer";
import Nav from "./Nav";

const h2 = "font-heading text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl";

export default function ServicePageView({ page }: { page: ServicePage }) {
  const url = `${profile.siteUrl}${page.path}`;
  const examples = page.projects.flatMap((slug) => projectsData.filter((p) => p.slug === slug));
  const others = servicePageList.filter((p) => p.path !== page.path);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: page.heading,
              serviceType: page.label,
              description: page.description,
              url,
              areaServed: [{ "@type": "Country", name: "Sri Lanka" }, "Worldwide"],
              provider: {
                "@type": "Person",
                "@id": `${profile.siteUrl}/#person`,
                name: profile.name,
                jobTitle: profile.role,
                url: profile.siteUrl,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: profile.siteUrl },
                { "@type": "ListItem", position: 2, name: page.label, item: url },
              ],
            },
          ],
        }}
      />
      <NanoMesh />
      <Nav base="/" />
      <main className="relative flex-1 overflow-x-clip">
        <section className="mx-auto w-full max-w-[76rem] px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-44">
          <div data-mesh-quiet className="max-w-[46rem]">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-x-2 text-foreground/80">
                <li>
                  <Link href="/" className="underline-offset-4 hover:text-white hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{page.label}</li>
              </ol>
            </nav>
            <h1 className="mt-5 font-heading text-[clamp(2rem,6.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.04em] text-white">
              {page.heading}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground/90 sm:text-xl">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
              <Link href="/#contact" className="btn liquid btn-tint">
                <Icon name="mail" />
                Ask for a proposal
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[76rem] space-y-16 px-5 pb-24 sm:space-y-24 sm:px-8">
          <div className="glass overflow-hidden">
            {page.sections.map((s) => (
              <section
                key={s.heading}
                className="lit lit-flush grid gap-x-12 gap-y-4 border-t border-hud-light/12 px-5 py-8 first:border-t-0 sm:px-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr]"
              >
                <h2 className={h2}>{s.heading}</h2>
                <div>
                  <p className="text-lg leading-relaxed text-foreground/90">{s.body}</p>
                  {s.points && (
                    <ul className="mt-6 grid gap-x-8 gap-y-3 text-foreground/85 sm:grid-cols-2">
                      {s.points.map((d) => (
                        <li key={d} className="flex gap-3 leading-snug">
                          <span aria-hidden="true" className="hex mt-[0.3em] h-2.5 w-[0.55rem] shrink-0 bg-hud-2" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <section>
            <h2 className={h2}>Related work</h2>
            <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {examples.map((p) => (
                <li key={p.slug} className="lit">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/85">{p.description}</p>
                  {!p.isInternal && p.previewUrl && (
                    <a
                      href={p.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm liquid mt-4"
                    >
                      Visit site
                      <Icon name="external" className="h-4 w-4" />
                      <span className="sr-only">: {p.title}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-foreground/80">Built with {page.stack.join(", ")}.</p>
          </section>

          <section>
            <h2 className={h2}>Questions</h2>
            <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {page.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="text-lg font-semibold text-white">{f.question}</dt>
                  <dd className="mt-2 leading-relaxed text-foreground/85">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label="Other services">
            <h2 className={h2}>Other services</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((p) => (
                <li key={p.path}>
                  <Link href={p.path} className="btn btn-sm liquid">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
