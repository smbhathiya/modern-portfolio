import Image from "next/image";
import NanoMesh from "../components/mesh/NanoMesh";
import { principles, profile } from "../data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem] sm:max-w-[21rem]">
          <div className="absolute inset-x-[-22%] inset-y-[-12%] -z-10 mix-blend-screen">
            <NanoMesh shape="ring" />
          </div>
          <Image
            src={profile.cutout}
            alt={`${profile.name}, ${profile.role}`}
            fill
            sizes="(min-width: 640px) 336px, 272px"
            className="object-cover object-top [mask-image:linear-gradient(#000_72%,transparent_98%)]"
          />
        </div>

        <div>
          <SectionHeading title="About" />
          <div className="-mt-4 max-w-[38rem] space-y-5 text-lg leading-relaxed text-foreground/85 sm:-mt-6">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2.5">
                <dt className="order-2 text-foreground/75">{s.label.toLowerCase()}</dt>
                <dd className="font-heading text-2xl font-medium text-hud">{s.value}</dd>
              </div>
            ))}
          </dl>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="btn liquid mt-8">
              Download résumé
            </a>
          )}
        </div>
      </div>

      <div className="mt-20 sm:mt-28">
        <h3 className="font-heading text-xl font-medium tracking-tight text-white">How I work</h3>
        <ul className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="lit">
              <p className="text-lg font-semibold text-white">{p.title}</p>
              <p className="mt-2 leading-relaxed text-foreground/80">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
