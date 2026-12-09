import Image from "next/image";
import Reveal from "../components/Reveal";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          index="04"
          title="Projects"
          subtitle="Mission archive - selected work I've designed and built."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const hasLinks = Boolean(p.live || p.repo);
          return (
            <Reveal key={p.code} delay={(i % 2) * 120} className="h-full">
              <article className="hud-panel group flex h-full flex-col p-6 sm:p-7">
                {p.image && (
                  <div className="relative mb-6 aspect-[16/9] overflow-hidden border border-hud/20 bg-hud/5">
                    <Image
                      src={p.image}
                      alt={`${p.title} screenshot`}
                      fill
                      sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top opacity-80 saturate-[0.85] transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:saturate-100"
                    />
                    {/* HUD tint over the screenshot */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-hud/10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-2 top-2 border border-hud/30 bg-background/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-hud/80"
                    >
                      Feed · {p.code}
                    </span>
                  </div>
                )}
                {!p.image && !p.internal && (
                  // Placeholder keeps public cards the same height as their neighbours.
                  <div
                    aria-hidden="true"
                    className="hud-grid relative mb-6 grid aspect-[16/9] place-items-center overflow-hidden border border-dashed border-hud/25 bg-hud/5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-hud/50">
                      No visual feed
                    </span>
                    <span className="absolute left-2 top-2 font-mono text-[9px] uppercase tracking-widest text-hud/60">
                      Feed · {p.code}
                    </span>
                  </div>
                )}

                <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-hud-warm">{p.code}</span>
                  {p.internal ? (
                    <span className="flex items-center gap-1.5 text-hud-warm/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-hud-warm" />
                      Internal
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-emerald-400/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Deployed
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white transition group-hover:text-hud group-hover:glow-text sm:text-2xl">
                  {p.title}
                </h3>
                {p.tagline && (
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-hud/80">
                    {p.tagline}
                  </p>
                )}
                <p className="mt-4 leading-relaxed text-foreground/65">{p.description}</p>
                {p.features && p.features.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-foreground/70">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex gap-2">
                        <span aria-hidden="true" className="text-hud">▸</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex-1" />

                <ul className="mt-6 flex flex-wrap gap-2">
                  {[...(p.stack ?? []), ...p.tags.filter((t) => !(p.stack ?? []).includes(t))].map((t) => (
                    <li
                      key={t}
                      className="border border-hud/25 bg-hud/5 px-2.5 py-1 font-mono text-[11px] text-hud/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-0 border-t border-hud/15 pt-2 font-mono text-xs uppercase tracking-widest">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.liveLabel ?? "Live demo"}: ${p.title}`}
                      className="inline-block py-3 text-hud transition-colors hover:text-white"
                    >
                      <span aria-hidden="true">▸</span> {p.liveLabel ?? "Live demo"}
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source code: ${p.title}`}
                      className="inline-block py-3 text-foreground/55 transition-colors hover:text-hud"
                    >
                      <span aria-hidden="true">‹/›</span> Source
                    </a>
                  )}
                  {!hasLinks && (
                    <span className="text-foreground/40">
                      ▣ {p.internal ? "Private system · no public link" : "Link coming soon"}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
