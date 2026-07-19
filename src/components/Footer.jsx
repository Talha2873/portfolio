import { Github, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "../constants/social";
import { PROFILE } from "../data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-center gap-5 py-10 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">{PROFILE.shortName}</p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            <span className="text-accent">$</span> exit 0 — thanks for scrolling to the bottom.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="font-mono text-xs text-ink-muted">© {year} {PROFILE.name}</p>
      </div>
    </footer>
  );
}
