import Link from "next/link";
import { services, workProcess } from "../data";
import { servicePageList } from "../service-pages";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="section">
      <SectionHeading title="Services" subtitle="What I can build and run for your business." />

      <div className="glass overflow-hidden">
        {services.map((s) => (
          <article
            key={s.index}
            className="lit lit-flush grid gap-x-12 gap-y-4 px-5 sm:px-10 border-t border-hud-light/12 py-8 first:border-t-0 sm:py-10 lg:grid-cols-[0.8fr_1.2fr]"
          >
            <div>
              <h3 className="font-heading text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-3 text-hud">{s.stack.join(", ")}</p>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-foreground/90">{s.summary}</p>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-foreground/80 sm:grid-cols-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 leading-snug">
                    <span aria-hidden="true" className="hex mt-[0.3em] h-2.5 w-[0.55rem] shrink-0 bg-hud-2" />
                    {d}
                  </li>
                ))}
              </ul>
              {servicePageList.some((p) => p.parent === s.id) && (
                <ul className="mt-6 flex flex-wrap gap-3">
                  {servicePageList
                    .filter((p) => p.parent === s.id)
                    .map((p) => (
                      <li key={p.path}>
                        <Link href={p.path} className="btn btn-sm liquid">
                          {p.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-20 font-heading text-xl font-medium tracking-tight text-white">How a project runs</h3>
      <ol className="mt-8 grid gap-x-8 lg:grid-cols-4">
        {workProcess.map((p) => (
          // The connecting bond runs down on phones and across on desktop
          <li
            key={p.step}
            className="group relative pb-9 pl-14 before:absolute before:bottom-0 before:left-[1.15rem] before:top-10 before:w-px before:bg-hud/40 last:pb-0 last:before:hidden lg:pb-0 lg:pl-0 lg:pt-16 lg:before:bottom-auto lg:before:left-12 lg:before:right-[-1.6rem] lg:before:top-5 lg:before:h-px lg:before:w-auto"
          >
            <span
              aria-hidden="true"
              className="hex absolute left-0 top-0 grid h-[2.6rem] w-9 place-items-center bg-hud font-bold text-background transition-transform duration-300 group-hover:scale-125"
            >
              {Number(p.step)}
            </span>
            <p className="pt-1.5 text-lg font-semibold text-white lg:pt-0">{p.title}</p>
            <p className="mt-2 leading-relaxed text-foreground/80">{p.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
