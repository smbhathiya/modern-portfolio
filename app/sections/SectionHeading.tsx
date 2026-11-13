export default function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-hud/70">
        <span className="text-hud-warm">[{index}]</span> {"//"} module
      </p>
      <div className="flex items-center gap-5">
        <h2
          className="glitch font-heading text-3xl font-bold uppercase tracking-wider text-white sm:text-4xl"
          data-text={title}
        >
          {title}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-hud/60 via-hud/20 to-transparent" />
      </div>
      {subtitle && <p className="mt-4 max-w-2xl text-foreground/60">{subtitle}</p>}
    </div>
  );
}
