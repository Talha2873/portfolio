import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { EXPERIENCE } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-surface/30">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="GET /experience" title="Where I've worked" />

        <div className="mt-10 space-y-5">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.08}>
              <div className="glass-panel p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-ink">{job.role}</h3>
                  <span className="font-mono text-xs text-accent">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">
                  {job.org} · {job.location}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
