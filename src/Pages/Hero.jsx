import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Button } from "../components/Button";
import { StatusPill } from "../components/StatusPill";
import { SOCIAL_LINKS } from "../constants/social";
import { PROFILE } from "../data/profile";

const COMMAND = "curl https://api.talha.dev/v1/profile";

const RESPONSE_LINES = [
  { key: "name", value: `"${PROFILE.name}"` },
  { key: "role", value: `"${PROFILE.role}"` },
  { key: "stack", value: `[${PROFILE.stackLine.map((s) => `"${s}"`).join(", ")}]` },
  { key: "location", value: `"${PROFILE.location}"` },
  { key: "status", value: `"${PROFILE.status}"` },
];

function useTypewriter(text, { start = true, speed = 28 } = {}) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!start) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setTyped(text);
      return undefined;
    }

    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, start, speed]);

  return typed;
}

export function Hero() {
  const typedCommand = useTypewriter(COMMAND, { speed: 26 });
  const commandDone = typedCommand.length === COMMAND.length;

  return (
    <section id="top" className="bg-grid relative overflow-hidden section-pad pt-32 sm:pt-40">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <StatusPill label={PROFILE.status} />

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 max-w-md text-lg text-ink-muted">
            {PROFILE.role} building on <span className="text-accent">Django</span>,{" "}
            <span className="text-accent">React</span>, <span className="text-accent">.NET</span>, and{" "}
            <span className="text-accent">OpenAI / LangChain</span>.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {PROFILE.stackLine.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" icon={ArrowUpRight} iconPosition="right">
              View projects
            </Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glow glass-panel overflow-hidden"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent-2/70" />
            <span className="ml-3 font-mono text-[11px] text-ink-muted">profile.sh</span>
          </div>

          <div className="min-h-[260px] p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
            <p className="text-ink-muted">
              <span className="text-accent">$</span> {typedCommand}
              <span className="caret ml-0.5 h-4 translate-y-0.5" />
            </p>

            {commandDone && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="mt-3"
              >
                <p className="text-ink-muted">{"{"}</p>
                {RESPONSE_LINES.map((line, i) => (
                  <motion.p
                    key={line.key}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.25 }}
                    className="pl-4"
                  >
                    <span className="text-accent-2">"{line.key}"</span>
                    <span className="text-ink-muted">: </span>
                    <span className="text-ink">{line.value}</span>
                    {i < RESPONSE_LINES.length - 1 && <span className="text-ink-muted">,</span>}
                  </motion.p>
                ))}
                <p className="text-ink-muted">{"}"}</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="mt-16 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
