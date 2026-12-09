import Reveal from "../components/Reveal";
import { services, workProcess } from "../data";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          index="03"
          title="Services"
          subtitle="Mission types - what I can build and run for your business."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.index} delay={(i % 2) * 120} className="h-full">
            <article className="hud-panel flex h-full flex-col p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-widest text-hud-warm">
                SRV-{s.index}
              </p>
              <h3 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-foreground/65">{s.summary}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-foreground/70">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden="true" className="text-hud">▸</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.stack.map((t) => (
                  <li
                    key={t}
                    className="border border-hud/25 bg-hud/5 px-2.5 py-1 font-mono text-[11px] text-hud/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workProcess.map((p) => (
            <li key={p.step} className="border-l border-hud/30 pl-4">
              <p className="font-mono text-xs tracking-widest text-hud-warm">STEP {p.step}</p>
              <p className="mt-1 font-heading text-sm font-bold uppercase tracking-wide text-white">
                {p.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{p.description}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
