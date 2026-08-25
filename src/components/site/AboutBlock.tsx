import { Reveal } from "./Reveal";
import { Container, Section, SectionHeading } from "./Section";
import { about, company, solutions } from "@/content/site";

/** Copy sourced from src/content/site.ts. Never fabricate a company story (/RULES.md). */
export function AboutBlock({ tone = "light" }: { tone?: "light" | "surface" }) {
  return (
    <Section id="about" tone={tone}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="flex aspect-[4/5] items-center justify-center border border-border bg-navy-deep p-10 sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src="/fanuel_logo.png"
                alt={`${company.name} logo`}
                loading="lazy"
                width={320}
                height={560}
                className="max-h-[22rem] w-auto object-contain"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="About" title={about.heading} />
            <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2">
              {[
                { term: "Focus", detail: company.tagline },
                { term: "Sectors", detail: solutions.map((s) => s.title).join(", ") },
              ].map((row) => (
                <div key={row.term} className="bg-background p-5">
                  <dt className="text-[0.6875rem] font-semibold tracking-[0.16em] text-steel-dark uppercase">
                    {row.term}
                  </dt>
                  <dd className="mt-2 text-sm text-navy-deep/80">{row.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
