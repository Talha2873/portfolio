import { ArrowUpRight } from "lucide-react";
import { Card } from "../components/Card";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { PROJECTS } from "../data/projects";

export function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-page">
        <SectionHeading eyebrow="GET /projects" title="Things I've shipped" />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <Card className="flex h-full flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-base font-semibold text-ink">{project.title}</h3>
                  <span className="font-mono text-xs text-ink-muted">{project.period}</span>
                </div>

                <ul className="mt-4 flex-1 space-y-2.5">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {project.stack.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                  >
                    Live demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
