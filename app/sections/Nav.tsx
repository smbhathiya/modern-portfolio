"use client";

import { useEffect, useState } from "react";
import { profile } from "../data";
import { useSeasonal } from "../components/Seasonal";
import { SEASON_LABEL } from "../season";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Log" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { season, snowEnabled } = useSeasonal();
  const seasonLabel = season && snowEnabled ? SEASON_LABEL[season] : null;
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("--:--:--");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    tick();
    const t = window.setInterval(tick, 1000);

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // "top" (hero) is observed too, so no link stays highlighted at the top of the page
    for (const id of ["top", ...links.map((l) => l.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearInterval(t);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-hud/20 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative grid h-8 w-8 place-items-center rounded-full border border-hud/60">
            <span className="pulse-core h-2.5 w-2.5 rounded-full bg-hud shadow-[0_0_12px_var(--hud)]" />
          </span>
          <span className="font-heading text-sm font-bold tracking-[0.3em] text-hud glow-text">
            {profile.handle}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                  active === l.id ? "text-hud" : "text-foreground/60 hover:text-hud"
                }`}
              >
                {l.label}
                {active === l.id && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-hud shadow-[0_0_8px_var(--hud)]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 font-mono text-xs text-hud/70 xl:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span suppressHydrationWarning>
            {seasonLabel ? `${seasonLabel} · ` : "SYS "}
            {time}
          </span>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-11 w-11 place-items-center border border-hud/40 text-hud transition-colors hover:border-hud hover:bg-hud/10 md:hidden"
        >
          <span className="font-mono text-lg">{open ? "×" : "≡"}</span>
        </button>
      </nav>

      {open && (
        <ul className="border-t border-hud/20 px-5 py-4 md:hidden">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 font-mono text-sm uppercase tracking-widest text-foreground/80 hover:text-hud"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
