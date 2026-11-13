import Reveal from "../components/Reveal";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <SectionHeading
          index="03"
          title="Projects"
          subtitle="Mission archive — selected work I've designed and built."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.code} delay={(i % 2) * 120} className="h-full">
            <article className="hud-panel group flex h-full flex-col p-7">
              <div className="mb-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span className="text-hud-warm">{p.code}</span>
                <span className="flex items-center gap-1.5 text-emerald-400/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Deployed
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-white transition group-hover:text-hud group-hover:glow-text">
                {p.title}
              </h3>
              <p className="mt-4 flex-1 leading-relaxed text-foreground/65">{p.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-hud/25 bg-hud/5 px-2.5 py-1 font-mono text-[11px] text-hud/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex gap-6 border-t border-hud/15 pt-5 font-mono text-xs uppercase tracking-widest">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-hud transition hover:text-white"
                >
                  ▸ Live demo
                </a>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/55 transition hover:text-hud"
                >
                  ‹/› Source
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
