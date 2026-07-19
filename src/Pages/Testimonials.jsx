import { Quote } from "lucide-react";
import { Card } from "../components/Card";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SHOW_TESTIMONIALS, TESTIMONIALS } from "../data/testimonials";

export function Testimonials() {
  if (!SHOW_TESTIMONIALS || TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonials" className="section-pad">
      <div className="container-page">
        <SectionHeading eyebrow="GET /testimonials" title="What people say" align="center" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <Card className="flex h-full flex-col">
                <Quote className="h-5 w-5 text-accent/60" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">"{t.quote}"</p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.role}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
