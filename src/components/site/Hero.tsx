import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero-building-dusk.jpg";
import { ActionLink } from "./ActionLink";
import { Container } from "./Section";
import { company, hero, services } from "@/content/site";

const featured = services[0];

/** TEMPORARY hero imagery — replace with the client's own photography. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-on-navy">
      <img
        src={heroImage}
        alt="Security camera mounted on the facade of a modern commercial building at dusk"
        width={1920}
        height={1200}
        className="absolute inset-0 size-full object-cover object-[68%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/35" />
      <div className="absolute inset-0 bg-navy-deep/25" />

      <Container className="relative flex min-h-[36rem] flex-col justify-end gap-10 py-20 sm:min-h-[38rem] lg:min-h-[44rem] lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-on-navy">{company.name}</p>
          <h1 className="mt-6 text-[2.125rem] leading-[1.06] text-on-navy sm:text-5xl lg:text-[3.75rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-on-navy-muted sm:text-lg">
            {hero.subline}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ActionLink to={hero.primaryCta.to} variant="accent">
              {hero.primaryCta.label}
            </ActionLink>
            <ActionLink to={hero.secondaryCta.to} variant="outlineOnNavy">
              {hero.secondaryCta.label}
            </ActionLink>
          </div>
        </div>

        {featured ? (
          <div className="w-full max-w-sm border border-border bg-background p-6 shadow-lg sm:p-7 lg:absolute lg:top-16 lg:right-12 lg:w-72 xl:right-20">
            <p className="eyebrow">Featured service</p>
            <h2 className="mt-3 text-lg text-navy-deep">{featured.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{featured.summary}</p>
            <ActionLink to="/services" variant="quiet" className="mt-4">
              View all services
              <ArrowRight aria-hidden className="size-4" />
            </ActionLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
