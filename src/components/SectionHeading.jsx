export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-2">
          <span className="text-accent">$</span> {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">{description}</p>}
    </div>
  );
}
