"use client";

import { profile } from "../data";
import { useSeasonal } from "../components/Seasonal";
import { SEASON_LABEL } from "../season";

export default function Footer() {
  const { season, snowEnabled, toggleSnow } = useSeasonal();
  return (
    <footer className="border-t border-hud/15 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 font-mono text-xs text-foreground/65 sm:flex-row">
        <p>
          © {profile.name} · Built with Next.js & Tailwind
        </p>
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> All systems nominal
        </p>
        {season && (
          <button
            type="button"
            onClick={toggleSnow}
            aria-pressed={snowEnabled}
            aria-label={snowEnabled ? "Disable seasonal effects" : "Enable seasonal effects"}
            className="hud-btn hud-btn-outline min-h-11 px-3 py-2 text-[10px] uppercase tracking-widest"
          >
            ◆ {SEASON_LABEL[season]} FX: {snowEnabled ? "ON" : "OFF"}
          </button>
        )}
        <a href="#top" className="inline-block py-3 text-hud/80 transition hover:text-hud">
          ▴ Return to top
        </a>
      </div>
    </footer>
  );
}
