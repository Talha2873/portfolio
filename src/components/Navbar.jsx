import { useEffect, useState } from "react";
import { Menu, TerminalSquare, X } from "lucide-react";
import { PROFILE } from "../data/profile";

const NAV_ITEMS = [
  { id: "about", label: "about" },
  { id: "skills", label: "stack" },
  { id: "services", label: "services" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "faq", label: "faq" },
  { id: "contact", label: "contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  // close the mobile menu on resize back to desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
          <TerminalSquare className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{PROFILE.shortName.toLowerCase().replace(" ", ".")}</span>
          <span className="text-accent">/</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="rounded-md px-3 py-2 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
              >
                /{item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-lg border border-accent/60 px-3.5 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg md:inline-flex"
        >
          $ hire --me
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-5 py-3 md:hidden">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2.5 font-mono text-sm text-ink-muted hover:text-accent"
              >
                /{item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-md px-2 py-2.5 font-mono text-sm text-accent"
            >
              $ hire --me
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
