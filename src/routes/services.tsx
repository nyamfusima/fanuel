import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { QuoteSection } from "@/components/site/QuoteSection";
import { ServicesShowcase } from "@/components/site/ServicesShowcase";
import monitoring from "@/assets/monitoring-room.jpg";
import { company } from "@/content/site";

const title = `Services | ${company.name}`;
const description =
  "Security system services: surveillance, access control, alarms, electric fencing, intercoms and installation.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Security systems designed, installed and supported."
        intro="Surveillance, access control, alarm, perimeter and intercom systems, installed and configured for the property they are protecting."
        image={monitoring}
        imageAlt="Security monitoring wall showing multiple camera views"
      />
      <ServicesShowcase withCta={false} />
      <ProcessSteps tone="surface" />
      <QuoteSection tone="light" />
    </>
  );
}
