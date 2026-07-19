const VARIANTS = {
  primary:
    "bg-accent text-bg border border-accent hover:bg-transparent hover:text-accent",
  secondary:
    "bg-transparent text-ink border border-line hover:border-accent/60 hover:text-accent",
  ghost: "bg-transparent text-ink-muted border border-transparent hover:text-accent",
};

export function Button({
  children,
  icon: Icon,
  iconPosition = "left",
  variant = "primary",
  href,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";
  const classes = `${base} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
