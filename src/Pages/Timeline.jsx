import { Award, Briefcase, GraduationCap, Rocket, Sparkles } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { TIMELINE } from "../data/timeline";

const TYPE_META = {
  education: { icon: GraduationCap, tone: "text-accent" },
  work: { icon: Briefcase, tone: "text-accent" },
  project: { icon: Sparkles, tone: "text-accent-2" },
  certification: { icon: Award, tone: "text-accent-2" },
  milestone: { icon: Rocket, tone: "text-accent" },
};

export function Timeline() {
  return (
    <section id="timeline" className="section-pad bg-surface/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="GET /timeline"
          title="Changelog"
          description="A running log of what shipped, when — read top to bottom like release notes."
        />

        <div className="relative mt-12 pl-8">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-line" aria-hidden="true" />

          <ol className="space-y-8">
            {TIMELINE.map((entry, i) => {
              const meta = TYPE_META[entry.type] || TYPE_META.milestone;
              const Icon = meta.icon;
              return (
                <Reveal as="li" key={entry.id} delay={i * 0.05} y={12} className="relative">
                  <span
                    className={`absolute -left-8 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface ${meta.tone}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <p className="font-mono text-xs text-ink-muted">{entry.date}</p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-ink">{entry.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted">{entry.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
