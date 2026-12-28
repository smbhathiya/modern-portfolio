import { faqs } from "../data";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <SectionHeading title="Common questions" />
      <div className="glass overflow-hidden">
        {faqs.map((f) => (
          <details key={f.question} className="lit lit-flush border-t border-hud-light/12 first:border-t-0">
            <summary className="flex items-center justify-between gap-6 px-6 py-5 text-lg font-semibold text-white sm:px-10 sm:py-6">
              {f.question}
              <span className="toggle-mark" />
            </summary>
            <p className="max-w-3xl px-6 pb-7 text-lg leading-relaxed text-foreground/85 sm:px-10">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
