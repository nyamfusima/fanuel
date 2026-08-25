import monitoring from "@/assets/monitoring-room.jpg";
import { Reveal } from "./Reveal";
import { Container, Section, SectionHeading } from "./Section";
import { differentiators } from "@/content/site";

/** Differentiator copy must avoid statistics or unverifiable claims. See /RULES.md. */
export function Differentiators() {
  return (
    <Section tone="navy" className="relative isolate overflow-hidden">
      <img
        src={monitoring}
        alt="Security monitoring wall showing multiple camera views of a building"
        loading="lazy"
        width={1600}
        height={1000}
        className="absolute inset-0 size-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-navy-deep/80" />
      <div className="tech-grid absolute inset-0 opacity-40" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Why work with us"
          title="A considered approach to security technology."
          intro="What that means in practice:"
          onNavy
        />

        <dl className="mt-14 grid gap-px overflow-hidden border border-hairline-navy bg-hairline-navy sm:grid-cols-2 lg:mt-16">
          {differentiators.map((item, index) => (
            <Reveal key={item.title} delay={index * 70} className="bg-navy-deep/90 p-7 sm:p-9">
              <p className="font-display text-xs tracking-[0.16em] text-on-navy-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <dt className="mt-5 font-display text-lg leading-snug text-on-navy sm:text-xl">
                {item.title}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-on-navy-muted">{item.body}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
