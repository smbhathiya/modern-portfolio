import Image from "next/image";
import Reveal from "../components/Reveal";
import { principles, profile } from "../data";
import SectionHeading from "./SectionHeading";

export default function About() {
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading index="01" title="About" subtitle="Subject profile - who I am and what drives me." />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <Reveal className="hud-panel p-6">
          <div className="relative mx-auto grid aspect-[3/4] w-full max-w-[260px] place-items-center overflow-hidden border border-hud/30 bg-hud/5">
            {profile.cutout || profile.photo ? (
              <>
                <Image
                  src={profile.cutout ?? profile.photo}
                  alt={`${profile.name}, ${profile.role}`}
                  fill
                  sizes="260px"
                  className="object-cover object-top contrast-110"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-hud/10 to-transparent mix-blend-normal" />
              </>
            ) : (
              <span className="font-heading text-7xl font-black text-hud/80 glow-text">
                {initials}
              </span>
            )}
            <span className="sweep-line pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-hud/25 to-transparent" />
            <span className="absolute left-2 top-2 font-mono text-[10px] text-hud/70">SCAN.ID</span>
            <span className="absolute bottom-2 right-2 font-mono text-[10px] text-emerald-400">MATCH ✓</span>
          </div>
          <dl className="mt-6 space-y-2 font-mono text-xs">
            <div className="flex justify-between border-b border-hud/10 pb-2">
              <dt className="text-foreground/50">NAME</dt>
              <dd className="text-hud">{profile.name}</dd>
            </div>
            <div className="flex justify-between border-b border-hud/10 pb-2">
              <dt className="text-foreground/50">ROLE</dt>
              <dd className="text-hud">{profile.role}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-foreground/50">BASE</dt>
              <dd className="text-hud">{profile.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="flex flex-col justify-between gap-8" delay={150}>
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {profile.stats.map((s) => (
              <div key={s.label} className="hud-panel p-5">
                <p className="font-heading text-4xl font-black text-hud glow-text">{s.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-foreground/55">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="border-l border-hud/30 pl-4">
                <p className="font-mono text-xs tracking-widest text-hud-warm">
                  PRINCIPLE 0{i + 1}
                </p>
                <p className="mt-1 font-heading text-sm font-bold uppercase tracking-wide text-white">
                  {p.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{p.description}</p>
              </div>
            ))}
          </div>

          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="hud-btn hud-btn-outline w-fit px-6 py-3 font-heading text-xs font-bold uppercase tracking-widest"
            >
              ⤓ Download résumé
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
