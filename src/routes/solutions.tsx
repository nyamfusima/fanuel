import { createFileRoute } from "@tanstack/react-router";

import { Differentiators } from "@/components/site/Differentiators";
import { PageHero } from "@/components/site/PageHero";
import { QuoteSection } from "@/components/site/QuoteSection";
import { SolutionsEditorial } from "@/components/site/SolutionsEditorial";
import installImage from "@/assets/install-technician.jpg";
import { company } from "@/content/site";

const title = `Solutions | ${company.name}`;
const description =
  "Security systems for residential, commercial, industrial and retail environments.";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Every property has a different exposure."
        intro="Camera coverage, access points and perimeter needs differ by property type. Each environment below is approached on its own terms."
        image={installImage}
        imageAlt="Technician mounting a dome CCTV camera on a commercial ceiling"
      />
      <SolutionsEditorial />
      <Differentiators />
      <QuoteSection tone="light" />
    </>
  );
}
