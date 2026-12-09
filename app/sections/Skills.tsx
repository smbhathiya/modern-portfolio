import Reveal from "../components/Reveal";
import { skillGroups, type Skill } from "../data";
import SectionHeading from "./SectionHeading";

function SkillBar({ s }: { s: Skill & { level: number } }) {
  return (
    <li>
      <div className="mb-2 flex justify-between font-mono text-xs">
        <span className="text-foreground/80">{s.name}</span>
        <span className="text-hud">{s.level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden bg-hud/10">
        <div
          className="bar-fill h-full bg-gradient-to-r from-hud-2 to-hud shadow-[0_0_10px_var(--hud)]"
          style={{ width: `${s.level}%` }}
        />
      </div>
    </li>
  );
}

function SkillChip({ s }: { s: Skill }) {
  return (
    <li className="flex items-center gap-2 border border-hud/20 bg-hud/5 px-3 py-2 font-mono text-xs text-foreground/80 transition-colors hover:border-hud/60 hover:text-hud">
      <span className="h-1 w-1 shrink-0 bg-hud shadow-[0_0_6px_var(--hud)]" />
      <span className="whitespace-nowrap">{s.name}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="Capability matrix - the tools and systems I work with every day."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => {
          // Show progress bars only when every skill in the group has a level.
          const leveled = g.skills.every((s) => typeof s.level === "number");
          return (
            <Reveal key={g.title} className="hud-panel p-6 md:last:col-span-2 lg:last:col-span-1" delay={gi * 120}>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white">
                  {g.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] text-hud/60">
                  SYS.0{gi + 1} · {String(g.skills.length).padStart(2, "0")}
                </span>
              </div>
              {leveled ? (
                <ul className="space-y-5">
                  {g.skills.map((s) => (
                    <SkillBar key={s.name} s={s as Skill & { level: number }} />
                  ))}
                </ul>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <SkillChip key={s.name} s={s} />
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
