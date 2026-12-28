export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">
      <h2 className="font-heading text-[clamp(1.9rem,5vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-foreground/80">{subtitle}</p>}
    </div>
  );
}
