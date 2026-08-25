import { createFileRoute } from "@tanstack/react-router";

import { AboutBlock } from "@/components/site/AboutBlock";
import { Differentiators } from "@/components/site/Differentiators";
import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { QuoteSection } from "@/components/site/QuoteSection";
import { about, company } from "@/content/site";

const title = `About | ${company.name}`;
const description = about.body[0] ?? company.description;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={about.heading} intro={about.body[0] ?? ""} />
      <AboutBlock />
      <ProcessSteps tone="surface" />
      <Differentiators />
      <QuoteSection tone="light" />
    </>
  );
}
