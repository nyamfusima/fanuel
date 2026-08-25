import { createFileRoute } from "@tanstack/react-router";

import { AboutBlock } from "@/components/site/AboutBlock";
import { Differentiators } from "@/components/site/Differentiators";
import { Hero } from "@/components/site/Hero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { QuoteSection } from "@/components/site/QuoteSection";
import { ServicesShowcase } from "@/components/site/ServicesShowcase";
import { SolutionsEditorial } from "@/components/site/SolutionsEditorial";
import { company, hero } from "@/content/site";

const title = `${company.name} | Security Systems Installation`;
const description = hero.subline;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <SolutionsEditorial />
      <Differentiators />
      <ProcessSteps />
      <AboutBlock tone="surface" />
      <QuoteSection tone="light" />
    </>
  );
}
