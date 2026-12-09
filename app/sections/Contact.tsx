"use client";

import { useState, type FormEvent } from "react";
import Reveal from "../components/Reveal";
import { profile, socials } from "../data";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "empty">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setStatus("empty");
      return;
    }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n- ${name} (${email})`);
    // Opens the visitor's mail app. Swap for an API route / form service if you prefer.
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  const field =
    "w-full border border-hud/25 bg-background/60 px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 outline-none transition focus:border-hud focus:shadow-[0_0_14px_rgb(var(--hud-rgb) / 0.25)]";

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          index="06"
          title="Contact"
          subtitle="Open a secure channel - let's build something together."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="hud-panel flex flex-col gap-6 p-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">Direct line</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 block break-all py-2 font-heading text-xl font-bold text-hud glow-text"
            >
              {profile.email}
            </a>
          </div>
          {profile.phone && (
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">Phone</p>
              <a
                href={`tel:${profile.phone}`}
                className="mt-1 inline-block py-2 text-lg text-foreground/80 transition-colors hover:text-hud"
              >
                {profile.phone}
              </a>
            </div>
          )}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">Location</p>
            <p className="mt-2 text-lg text-foreground/80">{profile.location}</p>
          </div>
          <ul className="mt-auto space-y-1 font-mono text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  {...(s.url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex min-h-11 items-center justify-between border-b border-hud/10 text-foreground/70 transition hover:text-hud"
                >
                  {s.label} <span>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form onSubmit={onSubmit} className="hud-panel grid gap-5 p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-hud/80">Name</span>
                <input name="name" required className={field} placeholder="Your name" />
              </label>
              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-hud/80">Email</span>
                <input name="email" type="email" required className={field} placeholder="you@domain.com" />
              </label>
            </div>
            <label className="grid gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-hud/80">Message</span>
              <textarea
                name="message"
                required
                rows={6}
                className={`${field} resize-y`}
                placeholder="Tell me about your project…"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-foreground/45" aria-live="polite">
                {status === "sent"
                  ? `▸ Opening your mail app… If nothing opened, email ${profile.email}.`
                  : status === "empty"
                    ? "▸ Please fill in your name and message."
                    : "▸ Awaiting input_"}
              </p>
              <button
                type="submit"
                className="hud-btn w-full bg-hud px-8 py-3 font-heading text-sm font-bold uppercase tracking-widest text-background transition-colors hover:bg-white sm:w-auto"
              >
                Transmit
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
