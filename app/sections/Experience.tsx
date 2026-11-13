import Reveal from "../components/Reveal";
import { experience } from "../data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <SectionHeading
          index="04"
          title="Mission Log"
          subtitle="Experience and education, most recent first."
        />
      </Reveal>

      <div className="relative ml-3 border-l border-hud/25">
        {experience.map((e, i) => (
          <Reveal key={e.title + e.period} as="div" delay={i * 100} className="relative mb-10 pl-10 last:mb-0">
            <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rotate-45 border border-hud bg-background shadow-[0_0_10px_#22d3ee]" />
            <div className="hud-panel p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-hud-warm">{e.period}</p>
              <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-wide text-white">
                {e.title}
              </h3>
              <p className="font-mono text-sm text-hud">@ {e.org}</p>
              <p className="mt-3 leading-relaxed text-foreground/65">{e.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
