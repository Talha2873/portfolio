import { Braces, Layers, ServerCog, Sparkles } from "lucide-react";
import { Card } from "../components/Card";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SERVICES } from "../data/services";

const ICONS = { Layers, Sparkles, Braces, ServerCog };

export function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="GET /services"
          title="How I can help"
          description="Available for full-time roles and, through Delta Developers, focused freelance or contract engagements."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={i * 0.07}>
                <Card className="h-full">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
