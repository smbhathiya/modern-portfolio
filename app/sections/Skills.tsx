import Reveal from "../components/Reveal";
import { skillGroups } from "../data";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="Capability matrix — the tools and systems I work with every day."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} className="hud-panel p-6" delay={gi * 120}>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white">
                {g.title}
              </h3>
              <span className="font-mono text-[10px] text-hud/60">SYS.0{gi + 1}</span>
            </div>
            <ul className="space-y-5">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-2 flex justify-between font-mono text-xs">
                    <span className="text-foreground/80">{s.name}</span>
                    <span className="text-hud">{s.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-hud/10">
                    <div
                      className="bar-fill h-full bg-gradient-to-r from-hud-2 to-hud shadow-[0_0_10px_#22d3ee]"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
