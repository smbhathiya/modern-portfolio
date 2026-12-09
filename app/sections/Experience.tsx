import Reveal from "../components/Reveal";
import { experience } from "../data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          index="05"
          title="Mission Log"
          subtitle="Experience and education, most recent first."
        />
      </Reveal>

      <div className="relative ml-3 border-l border-hud/25">
        {experience.map((e, i) => (
          <Reveal key={`${e.title}|${e.org}|${e.period}|${i}`} as="div" delay={i * 100} className="relative mb-8 pl-8 last:mb-0 sm:pl-10">
            <span className="absolute -left-[7px] top-6 h-3.5 w-3.5 rotate-45 border border-hud bg-background shadow-[0_0_10px_var(--hud)]" />
            <span className="absolute left-[7px] top-[31px] h-px w-[calc(2rem-7px)] bg-gradient-to-r from-hud/70 to-hud/20 sm:w-[calc(2.5rem-7px)]" />
            <div className="hud-panel p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-hud-warm">{e.period}</p>
              <h3 className="mt-2 font-heading text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                {e.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-hud">@ {e.org}</p>
              <p className="mt-3 max-w-3xl leading-relaxed text-foreground/65">{e.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
