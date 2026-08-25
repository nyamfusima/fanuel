import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { QuoteSection } from "@/components/site/QuoteSection";
import access from "@/assets/access-control.jpg";
import { company } from "@/content/site";

const title = `Contact & Quotes | ${company.name}`;
const description =
  "Request a quote for security system installation, or get in touch about an existing system.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote."
        intro="Tell us about the property and what you would like covered."
        image={access}
        imageAlt="Access card presented to a brushed-steel reader at a glass office door"
      />
      <QuoteSection tone="light" />
      <ProcessSteps tone="surface" />
    </>
  );
}
