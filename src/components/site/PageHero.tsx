import { Container } from "./Section";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-on-navy">
      {image ? (
        <>
          <img
            src={image}
            alt={imageAlt ?? ""}
            className="absolute inset-0 size-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/50" />
        </>
      ) : (
        <div className="tech-grid absolute inset-0 opacity-70" />
      )}

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <p className="eyebrow eyebrow-on-navy">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-[2rem] leading-[1.08] text-on-navy sm:text-[2.75rem] lg:text-[3.25rem]">
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-on-navy-muted sm:text-base">
            {intro}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
