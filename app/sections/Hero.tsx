import HudCore from "../components/HudCore";
import Typewriter from "../components/Typewriter";
import { profile, socials } from "../data";

const typeWords = [
  profile.role,
  "UI / UX Engineer",
  "AI Integrations",
  "Problem Solver",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="hud-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="flicker mb-6 inline-flex items-center gap-2 border border-hud/30 bg-hud/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.3em] text-hud">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            System online · Identity verified
          </p>

          <p className="mb-2 font-mono text-sm text-foreground/60">
            {">"} hello, world. I am
          </p>
          <h1
            className="glitch glow-text font-heading text-5xl font-black uppercase leading-none tracking-wide text-white sm:text-6xl lg:text-7xl"
            data-text={profile.name}
          >
            {profile.name}
          </h1>

          <div className="mt-5 h-9 font-mono text-xl text-hud sm:text-2xl">
            <Typewriter words={typeWords} />
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="hud-btn bg-hud px-7 py-3 font-heading text-sm font-bold uppercase tracking-widest text-background shadow-[0_0_24px_rgba(34,211,238,0.45)] transition hover:bg-white"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="hud-btn border border-hud/60 px-7 py-3 font-heading text-sm font-bold uppercase tracking-widest text-hud transition hover:bg-hud/10"
            >
              Open channel
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 transition hover:text-hud"
                >
                  ▸ {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[480px]">
          <HudCore size={480} />
          <div className="pointer-events-none absolute -left-2 top-6 hidden font-mono text-[10px] leading-5 text-hud/60 sm:block">
            <p>CORE.TEMP ··· 36.6°</p>
            <p>NEURAL.LINK ··· 98%</p>
            <p>UPTIME ··· ∞</p>
          </div>
          <div className="pointer-events-none absolute -right-2 bottom-6 hidden text-right font-mono text-[10px] leading-5 text-hud/60 sm:block">
            <p>LOC ··· {profile.location.toUpperCase()}</p>
            <p>STATUS ··· OPEN TO WORK</p>
            <p>MODE ··· CREATIVE</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-hud/60 transition hover:text-hud"
      >
        Scroll ▾
      </a>
    </section>
  );
}
