import { Reveal } from "./Reveal";
import { Container, Section, SectionHeading } from "./Section";
import { processSteps } from "@/content/site";

export function ProcessSteps({ tone = "light" }: { tone?: "light" | "surface" }) {
  return (
    <Section id="process" tone={tone}>
      <Container>
        <SectionHeading eyebrow="Process" title="From first conversation to ongoing support." />

        <ol className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 70}
              className="bg-background p-7 sm:p-8"
            >
              <p className="font-display text-3xl text-steel">{step.number}</p>
              <h3 className="mt-6 text-lg text-navy-deep">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
