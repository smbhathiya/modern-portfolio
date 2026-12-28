import { experience } from "../data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading title="Experience" subtitle="Work and education, most recent first." />
      <ol>
        {experience.map((e) => (
          // A strand of the mesh: each role is a node on one continuous bond
          <li
            key={`${e.title}|${e.org}`}
            className="group relative grid gap-x-10 pb-12 pl-10 before:absolute before:bottom-[-0.5rem] before:left-[0.55rem] before:top-2 before:w-px before:bg-gradient-to-b before:from-hud before:to-hud-2 last:pb-0 last:before:hidden md:grid-cols-[11rem_1fr] md:pl-12"
          >
            <span aria-hidden="true" className="hex absolute left-0 top-1 h-[1.35rem] w-[1.15rem] bg-hud transition-transform duration-300 group-hover:scale-150" />
            <p className="text-lg text-foreground/80">{e.period}</p>
            <div className="lit">
              <h3 className="mt-1 font-heading text-xl font-medium leading-snug tracking-tight text-white md:mt-0">
                {e.title}
              </h3>
              <p className="mt-1.5 text-lg text-hud">{e.org}</p>
              <p className="mt-3 max-w-[42rem] leading-relaxed text-foreground/85">{e.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
