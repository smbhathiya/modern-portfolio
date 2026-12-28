import Image from "next/image";
import HexArt from "../components/HexArt";
import { BrandIcon, Icon } from "../components/Icon";
import { projects, type Project } from "../data";
import SectionHeading from "./SectionHeading";

const websites = projects.filter((p) => !p.internal && p.image);
const apps = projects.filter((p) => !p.internal && !p.image);
const internal = projects.filter((p) => p.internal);

function Links({ project: p }: { project: Project }) {
  if (!p.live && !p.repo) return null;
  return (
    <p className="mt-5 flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-sm liquid btn-tint">
          {p.liveLabel ?? "Visit site"}
          <Icon name={p.liveLabel === "Download" ? "download" : "external"} className="h-4 w-4" />
          <span className="sr-only">: {p.title}</span>
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-sm liquid">
          <BrandIcon name="GitHub" className="h-4 w-4" />
          Source code
          <span className="sr-only">: {p.title}</span>
        </a>
      )}
    </p>
  );
}

function Features({ project: p }: { project: Project }) {
  if (!p.features?.length) return null;
  return (
    <details className="mt-4">
      <summary className="flex w-fit items-center gap-2.5 py-2.5 font-semibold text-foreground/90 hover:text-white">
        <span className="toggle-mark scale-75" />
        Features
        <span className="sr-only"> of {p.title}</span>
      </summary>
      <ul className="list-disc space-y-1.5 pb-2 pl-5 leading-snug text-foreground/80 marker:text-hud-2">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </details>
  );
}

function Shot({ project: p, sizes }: { project: Project; sizes: string }) {
  if (!p.image) return null;
  return (
    <div data-ripple className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem_0.75rem_2.5rem_0.75rem] border border-hud-light/15">
      <Image
        src={p.image}
        alt={`Screenshot of ${p.title}${p.tagline ? `, ${p.tagline}` : ""}`}
        fill
        sizes={sizes}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

const h4 = "font-heading font-medium leading-snug tracking-tight text-white";

export default function Projects() {
  const [lead, ...others] = websites;
  return (
    <section id="projects" className="section">
      <SectionHeading title="Projects" subtitle="Websites, desktop apps and internal systems I've designed and built." />

      {lead && (
        <article className="lit group grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr]">
          <Shot project={lead} sizes="(min-width: 1216px) 690px, 100vw" />
          <div>
            <h3 className={`${h4} text-2xl sm:text-3xl`}>{lead.title}</h3>
            {lead.tagline && <p className="mt-2 text-lg text-hud">{lead.tagline}</p>}
            <p className="mt-4 text-lg leading-relaxed text-foreground/85">{lead.description}</p>
            <Features project={lead} />
            <Links project={lead} />
          </div>
        </article>
      )}

      <ul className="swipe-row mt-14 gap-x-8 gap-y-14 sm:mt-20 md:grid-cols-2 lg:grid-cols-6">
        {others.map((p, i) => {
          // Desktop rows alternate two wide and three narrow, so five projects fill 2 + 3.
          const wide = i % 5 < 2;
          return (
            <li key={p.code} className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
              <article className="lit group">
                <Shot project={p} sizes={`(min-width: 1024px) ${wide ? 50 : 33}vw, (min-width: 768px) 50vw, 100vw`} />
                <h3 className={`${h4} mt-5 text-xl`}>{p.title}</h3>
                {p.tagline && <p className="mt-1.5 text-hud">{p.tagline}</p>}
                <p className="mt-3 leading-relaxed text-foreground/85">{p.description}</p>
                <Features project={p} />
                <Links project={p} />
              </article>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-20 font-heading text-2xl font-medium tracking-tight text-white sm:mt-28">Desktop apps</h3>
      <p className="mt-3 max-w-2xl text-lg text-foreground/80">Open source, written in Rust, and fully offline.</p>
      <ul className="swipe-row mt-8 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {apps.map((p) => (
          <li key={p.code} className="lit glass overflow-hidden">
            <article>
              <div className="h-44 bg-background/60">
                <HexArt name={p.title} />
              </div>
              <div className="px-6 pb-6 pt-5">
                <h4 className={`${h4} text-xl`}>{p.title}</h4>
                <p className="mt-1.5 text-hud">{p.tagline}</p>
                <p className="mt-3 leading-relaxed text-foreground/85">{p.description}</p>
                <Features project={p} />
                <Links project={p} />
              </div>
            </article>
          </li>
        ))}
      </ul>

      <h3 className="mt-20 font-heading text-2xl font-medium tracking-tight text-white sm:mt-28">Internal systems</h3>
      <p className="mt-3 max-w-2xl text-lg text-foreground/80">
        Built for private use inside a business, so there is no public link.
      </p>
      <div className="mt-8 border-b border-hud-light/15">
        {internal.map((p) => (
          <details key={p.code} className="lit lit-flush border-t border-hud-light/15">
            <summary className="flex items-center justify-between gap-6 px-2 py-5 text-lg font-semibold text-white hover:text-hud">
              {p.title}
              <span className="toggle-mark" />
            </summary>
            <p className="max-w-3xl px-2 pb-6 leading-relaxed text-foreground/85">{p.description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
