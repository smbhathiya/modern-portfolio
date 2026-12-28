"use client";

import { useRef, useState } from "react";
import { BrandIcon } from "./Icon";

type Group = { title: string; skills: { name: string }[] };
type Line = { x1: number; y1: number; x2: number; y2: number };
type Selection = { name: string; lines: Line[] } | null;

/** Splits skills into honeycomb rows of 3 and 2 (8 becomes 3-2-3, 7 becomes 2-3-2). */
function toRows<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  let size = items.length % 5 === 2 ? 2 : 3;
  for (let i = 0; i < items.length; size = 5 - size) {
    rows.push(items.slice(i, i + size));
    i += size;
  }
  return rows;
}

const listNames = new Intl.ListFormat("en", { type: "conjunction" });

/**
 * Skills as lattice cells. Pointing at, focusing or tapping a cell bonds it to
 * the skills it ships with, taken from the stacks listed under Services.
 */
export default function SkillLattice({ groups, stacks }: { groups: Group[]; stacks: string[][] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<Selection>(null);
  const [pinned, setPinned] = useState<Selection>(null);
  const shown = preview ?? pinned;

  const known = groups.flatMap((g) => g.skills.map((s) => s.name));
  const partnersOf = (name: string) =>
    known.filter((other) => other !== name && stacks.some((s) => s.includes(name) && s.includes(other)));

  const select = (name: string): Selection => {
    const root = rootRef.current;
    if (!root) return null;
    const base = root.getBoundingClientRect();
    const centre = (skill: string) => {
      const r = root.querySelector(`[data-skill="${CSS.escape(skill)}"]`)?.getBoundingClientRect();
      return r ? { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top } : null;
    };
    const from = centre(name);
    const lines = partnersOf(name).flatMap((other) => {
      const to = centre(other);
      return from && to ? [{ x1: from.x, y1: from.y, x2: to.x, y2: to.y }] : [];
    });
    return { name, lines };
  };

  const partners = shown ? partnersOf(shown.name) : [];
  const group = shown && groups.find((g) => g.skills.some((s) => s.name === shown.name));

  return (
    <div ref={rootRef} className="relative">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] h-full w-full overflow-visible">
        {shown?.lines.map((l) => (
          <line key={`${l.x2},${l.y2}`} {...l} stroke="var(--hud)" strokeWidth="1.5" strokeOpacity="0.8" />
        ))}
      </svg>

      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="mb-6 text-center text-lg font-semibold text-white">{g.title}</h3>
            <ul className="mx-auto w-full max-w-[21.5rem]">
              {toRows(g.skills).map((row, r) => (
                <li key={row[0].name} className={r ? "-mt-[7.4%]" : undefined}>
                  <ul className="flex justify-center gap-[1.6%]">
                    {row.map((s) => {
                      const state = !shown
                        ? undefined
                        : shown.name === s.name
                          ? "on"
                          : partners.includes(s.name)
                            ? "linked"
                            : "off";
                      return (
                        <li key={s.name} className="w-[32.2%]">
                          <button
                            type="button"
                            data-skill={s.name}
                            data-state={state}
                            aria-pressed={pinned?.name === s.name}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(select(s.name))}
                            onPointerLeave={() => setPreview(null)}
                            onFocus={() => setPreview(select(s.name))}
                            onBlur={() => setPreview(null)}
                            onClick={() => {
                              const unpin = pinned?.name === s.name;
                              setPinned(unpin ? null : select(s.name));
                              setPreview(null);
                            }}
                            className="cell hex w-full cursor-pointer text-[0.78rem] font-semibold sm:text-[0.86rem]"
                          >
                            <BrandIcon name={s.name} className="h-7 w-7 sm:h-8 sm:w-8" />
                            <span>{s.name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mx-auto mt-10 min-h-[3.5rem] max-w-[40rem] text-center text-lg text-foreground/85">
        {!shown
          ? "Pick a skill to see what I use it with."
          : partners.length
            ? `I use ${shown.name} with ${listNames.format(partners)}.`
            : `${shown.name} is part of my ${group?.title} toolkit.`}
      </p>
    </div>
  );
}
