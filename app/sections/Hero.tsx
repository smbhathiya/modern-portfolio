"use client";

import HudCore from "../components/HudCore";
import Typewriter from "../components/Typewriter";
import { profile, socials } from "../data";
import { useSeasonal } from "../components/Seasonal";
import { SEASON_LABEL } from "../season";

const typeWords = [
  profile.role,
  "Next.js & PostgreSQL",
  ".NET Backend Engineer",
  "Cloud & IT Systems",
];

export default function Hero() {
  const { season, snowEnabled } = useSeasonal();
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="hud-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 pt-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="flicker mb-6 inline-flex max-w-full items-center gap-2 border border-hud/30 bg-hud/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-hud sm:text-xs sm:tracking-[0.3em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            System online · Identity verified{season && snowEnabled ? ` · ${SEASON_LABEL[season]}` : ""}
          </p>

          <p className="mb-3 font-mono text-sm text-foreground/60">
            {">"} hello, world. I am
          </p>
          <h1
            className="glitch glow-text font-heading text-5xl font-black uppercase leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl"
            data-text={profile.name}
          >
            {profile.name}
          </h1>

          <div className="mt-5 h-8 font-mono text-lg text-hud sm:h-9 sm:text-2xl">
            <Typewriter words={typeWords} />
          </div>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/75 sm:text-xl">
            {profile.tagline}
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <a
              href="#projects"
              className="hud-btn whitespace-nowrap bg-hud px-3 py-3 font-heading text-[11px] font-bold uppercase tracking-wider text-background transition-colors hover:bg-white sm:px-7 sm:text-sm sm:tracking-widest"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="hud-btn hud-btn-outline whitespace-nowrap px-3 py-3 font-heading text-[11px] font-bold uppercase tracking-wider sm:px-7 sm:text-sm sm:tracking-widest"
            >
              Open channel
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  {...(s.url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-block py-3 text-foreground/55 transition-colors hover:text-hud"
                >
                  ▸ {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px]">
          <HudCore size={480} />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-hud/60 transition-colors hover:text-hud lg:block"
      >
        Scroll ▾
      </a>
    </section>
  );
}
