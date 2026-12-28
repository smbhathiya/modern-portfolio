"use client";

import { useSeasonal } from "../components/Seasonal";
import { Icon } from "../components/Icon";
import { profile } from "../data";
import { setMotionPaused, useMotionPaused } from "../motion";
import { SEASON_LABEL } from "../season";

export default function Footer() {
  const { season, snowEnabled, toggleSnow } = useSeasonal();
  const paused = useMotionPaused();
  return (
    <footer className="relative mx-auto flex w-full max-w-[76rem] flex-wrap items-center justify-between gap-4 px-5 pb-10 pt-6 sm:px-8">
      <p className="text-foreground/80">
        © {profile.name}. Built with Next.js and Tailwind.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setMotionPaused(!paused)}
          className="btn btn-sm liquid motion-reduce:hidden"
        >
          <Icon name={paused ? "play" : "pause"} className="h-4 w-4" />
          {paused ? "Play background" : "Pause background"}
        </button>
        {season && (
          <button type="button" onClick={toggleSnow} className="btn btn-sm liquid">
            <Icon name="sparkle" className="h-4 w-4" />
            {snowEnabled ? "Turn off" : "Turn on"} {SEASON_LABEL[season]} theme
          </button>
        )}
        <a href="#top" className="btn btn-sm liquid">
          <Icon name="arrowUp" className="h-4 w-4" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
