"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "../data";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** `base` is "/" on pages other than the home page, so links lead back to its sections. */
export default function Nav({ base = "" }: { base?: string }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const dropRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // Sections without a link (the hero, the FAQ) are watched too, so no link stays lit there.
    for (const el of document.querySelectorAll("main section[id]")) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Slide the highlight under the current link.
  useEffect(() => {
    const list = listRef.current;
    const drop = dropRef.current;
    if (!list || !drop) return;
    const place = () => {
      const link = list.querySelector<HTMLElement>('[aria-current="true"]');
      drop.style.opacity = link ? "1" : "0";
      if (!link) return;
      drop.style.width = `${link.offsetWidth}px`;
      drop.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={`liquid mx-auto max-w-[76rem] rounded-[1.75rem] ${open ? "[--tint:rgb(var(--ink-rgb)/0.92)]" : "[--tint:rgb(var(--ink-rgb)/0.58)]"}`}
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-1.5">
          <a href={base || "#top"} className="py-2.5 font-heading text-[0.95rem] font-medium tracking-tight text-white">
            {profile.name.split(" ")[0]}
          </a>

          <ul ref={listRef} className="relative hidden items-center md:flex">
            <span
              ref={dropRef}
              aria-hidden="true"
              className="absolute left-0 top-0 h-full rounded-full bg-hud/20 opacity-0 shadow-[inset_0_1.5px_1px_-0.5px_rgb(255_255_255/0.55),inset_0_-1px_1px_rgb(255_255_255/0.2)] transition-all duration-500 ease-[cubic-bezier(0.3,1.3,0.4,1)]"
            />
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`${base}#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className="relative block rounded-full px-4 py-2.5 text-[0.95rem] text-foreground/80 transition-colors hover:text-white aria-[current]:text-hud"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="min-h-11 rounded-full px-4 font-semibold text-hud md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <ul id="mobile-menu" hidden={!open} className="px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`${base}#${l.id}`}
                onClick={() => setOpen(false)}
                className="block border-t border-hud-light/10 py-3.5 text-lg text-foreground/90"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
