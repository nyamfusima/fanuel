import commercial from "@/assets/solution-commercial.jpg";
import industrial from "@/assets/solution-industrial.jpg";
import residential from "@/assets/solution-residential.jpg";
import retail from "@/assets/solution-retail.jpg";
import { Reveal } from "./Reveal";
import { Container, Section, SectionHeading } from "./Section";
import { solutions } from "@/content/site";
import { cn } from "@/lib/utils";

const imagery: Record<string, { src: string; alt: string }> = {
  residential: {
    src: residential,
    alt: "Contemporary home exterior at dusk with a discreet camera under the eaves",
  },
  commercial: {
    src: commercial,
    alt: "Modern office building entrance at night with access-controlled turnstiles",
  },
  industrial: {
    src: industrial,
    alt: "Industrial warehouse perimeter at dusk with a pole-mounted surveillance camera",
  },
  retail: {
    src: retail,
    alt: "Retail store interior with ceiling-mounted dome security cameras",
  },
};

/** Content from src/content/site.ts. */
export function SolutionsEditorial() {
  return (
    <Section id="solutions" tone="surface">
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title="Designed for the environment it protects."
          intro="A warehouse, a shopfront and a home each need a different approach to coverage and access."
        />

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {solutions.map((solution, index) => {
            const image = imagery[solution.id];
            const wide = index === 0 || index === 3;
            return (
              <Reveal
                as="article"
                id={solution.id}
                key={solution.id}
                delay={index * 70}
                className={cn("scroll-mt-24", wide && "lg:col-span-2")}
              >
                <div className="group relative isolate overflow-hidden bg-navy-deep">
                  <img
                    src={image?.src}
                    alt={image?.alt ?? solution.title}
                    loading="lazy"
                    width={1200}
                    height={912}
                    className={
                      "w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] " +
                      (wide ? "h-64 sm:h-80 lg:h-[24rem]" : "h-64 sm:h-80")
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <div className="flex items-end justify-between gap-6">
                      <div className="min-w-0">
                        <h3 className="text-xl text-on-navy sm:text-2xl">{solution.title}</h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-on-navy-muted">
                          {solution.summary}
                        </p>
                      </div>
                      <p className="hidden shrink-0 font-display text-sm text-on-navy-muted sm:block">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
