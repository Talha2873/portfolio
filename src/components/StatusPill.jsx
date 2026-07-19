export function StatusPill({ label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 py-1.5 pl-2.5 pr-3.5 font-mono text-xs text-ink-muted">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent-2" aria-hidden="true" />
      {label}
    </span>
  );
}
