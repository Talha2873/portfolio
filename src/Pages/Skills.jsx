import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SKILLS } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-surface/30">
      <div className="container-page">
        <SectionHeading eyebrow="GET /stack" title="What I build with" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.06}>
              <div className="glass-panel h-full p-5">
                <p className="font-mono text-xs text-ink-muted">
                  <span className="text-accent">//</span> {group.label.toLowerCase()}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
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
