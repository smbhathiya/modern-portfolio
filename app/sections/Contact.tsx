"use client";

import { useState, type FormEvent } from "react";
import { BrandIcon, Icon } from "../components/Icon";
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

  return (
    <section id="contact" className="section">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading title="Let's build something" subtitle="Tell me what you need and I'll reply by email." />
          <ul className="-mt-4 space-y-1 text-lg">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 py-2 font-semibold text-hud hover:text-white">
                <Icon name="mail" />
                {profile.email}
              </a>
            </li>
            {profile.phone && (
              <li>
                <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-3 py-2 text-foreground/90 hover:text-white">
                  <Icon name="phone" />
                  {profile.phone}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3 py-2 text-foreground/90">
              <Icon name="pin" />
              {profile.location}
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {socials
              .filter((s) => s.url.startsWith("http"))
              .map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm liquid">
                    <BrandIcon name={s.label} className="h-4 w-4" />
                    {/* X's mark is its name, so show it once */}
                    <span className={s.label === "X" ? "sr-only" : undefined}>{s.label}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="lit glass grid gap-5 p-6 sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 font-semibold">
              Name
              <input name="name" required autoComplete="name" className="field font-normal" />
            </label>
            <label className="grid gap-2 font-semibold">
              Email
              <input name="email" type="email" required autoComplete="email" className="field font-normal" />
            </label>
          </div>
          <label className="grid gap-2 font-semibold">
            Message
            <textarea
              name="message"
              required
              rows={6}
              placeholder="What are you building, and by when?"
              className="field resize-y font-normal"
            />
          </label>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" className="btn liquid btn-tint w-full sm:w-auto">
              Send message
              <Icon name="send" />
            </button>
            <p aria-live="polite" className="flex-1 basis-52 text-foreground/80">
              {status === "sent"
                ? `Finish sending in your email app. If it didn't open, write to ${profile.email}.`
                : status === "empty"
                  ? "Add your name and a message, then send again."
                  : "Opens in your email app."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
