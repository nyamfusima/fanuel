import { ArrowUpRight } from "lucide-react";

import accessImage from "@/assets/access-control.jpg";
import installImage from "@/assets/install-technician.jpg";
import { ActionLink } from "./ActionLink";
import { Reveal } from "./Reveal";
import { Container, Section, SectionHeading } from "./Section";
import { services } from "@/content/site";

/** Content comes from src/content/site.ts. */
export function ServicesShowcase({ withCta = true }: { withCta?: boolean }) {
  const [feature, second, ...rest] = services;
  if (!feature || !second) return null;

  return (
    <Section id="services">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Security systems, specified and installed."
            intro="Each system is scoped around the property it's installed in, from cabling and mounting through to configuration and handover."
          />
          {withCta ? (
            <ActionLink to="/services" variant="outline" className="self-start lg:self-auto">
              All Services
            </ActionLink>
          ) : null}
        </div>

        {/* Two feature blocks — asymmetric, image-led */}
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-12">
          <Reveal
            id={feature.id}
            className="group relative isolate scroll-mt-24 overflow-hidden bg-navy-deep text-on-navy lg:col-span-7"
          >
            <img
              src={installImage}
              alt="Technician mounting a dome CCTV camera on a commercial ceiling"
              loading="lazy"
              width={1280}
              height={1600}
              className="absolute inset-0 size-full object-cover opacity-70 transition-transform duration-[900ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/15" />
            <div className="relative flex min-h-[24rem] flex-col justify-end p-7 sm:min-h-[28rem] sm:p-10">
              <p className="eyebrow eyebrow-on-navy">01</p>
              <h3 className="mt-4 text-2xl text-on-navy sm:text-[1.75rem]">{feature.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-on-navy-muted">
                {feature.summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {feature.points.map((point) => (
                  <li
                    key={point}
                    className="text-[0.6875rem] font-semibold tracking-[0.14em] text-on-navy-muted uppercase"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal
            id={second.id}
            delay={80}
            className="group relative isolate scroll-mt-24 overflow-hidden lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between border border-border bg-secondary">
              <div className="p-7 sm:p-9">
                <p className="eyebrow">02</p>
                <h3 className="mt-4 text-2xl text-navy-deep">{second.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {second.summary}
                </p>
                <ul className="mt-6 space-y-2">
                  {second.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-navy-deep/80">
                      <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-steel-dark" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={accessImage}
                  alt="Access card presented to a brushed-steel reader beside a glass office door"
                  loading="lazy"
                  width={1200}
                  height={1200}
                  className="size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Remaining services — editorial rows, not a card grid */}
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {rest.map((service, index) => (
            <Reveal
              as="li"
              id={service.id}
              key={service.id}
              delay={index * 60}
              className="scroll-mt-24"
            >
              <div className="group grid gap-4 py-7 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-start sm:gap-8">
                <p className="font-display text-sm text-steel-dark">
                  {String(index + 3).padStart(2, "0")}
                </p>
                <div className="min-w-0">
                  <h3 className="text-xl text-navy-deep transition-colors group-hover:text-navy-soft sm:text-[1.375rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-5 text-steel-dark transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-navy sm:block"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
