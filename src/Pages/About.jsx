import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { PROFILE } from "../data/profile";

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <Reveal>
          <SectionHeading eyebrow="GET /about" title="A little more context" />
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">{PROFILE.summary}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel overflow-hidden">
            <div className="border-b border-line px-5 py-3 font-mono text-[11px] text-ink-muted">
              response — 200 OK
            </div>
            <dl className="divide-y divide-line">
              {PROFILE.quickFacts.map((fact) => (
                <div key={fact.label} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="font-mono text-xs text-ink-muted">{fact.label}</dt>
                  <dd className="text-right text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
