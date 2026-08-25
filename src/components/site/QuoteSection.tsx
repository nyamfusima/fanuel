import { useState } from "react";

import { actionClasses } from "./ActionLink";
import { Container, Section, SectionHeading } from "./Section";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";

const fieldClasses =
  "min-h-11 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-navy-deep transition-colors placeholder:text-muted-foreground/70 focus:border-navy focus:outline-none";

const labelClasses = "text-[0.6875rem] font-semibold tracking-[0.16em] text-steel-dark uppercase";

/**
 * Quote form. No backend is wired up yet — submission is intentionally inert
 * until the client supplies a destination email or CRM.
 */
export function QuoteSection({ tone = "surface" }: { tone?: "light" | "surface" }) {
  const [submitted, setSubmitted] = useState(false);

  const contactRows = [
    contact.phone ? { term: "Phone", href: `tel:${contact.phone}`, detail: contact.phone } : null,
    contact.email
      ? { term: "Email", href: `mailto:${contact.email}`, detail: contact.email }
      : null,
    contact.location ? { term: "Location", href: undefined, detail: contact.location } : null,
    contact.hours ? { term: "Hours", href: undefined, detail: contact.hours } : null,
  ].filter((row) => row !== null);

  return (
    <Section id="contact" tone={tone}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Request a quote."
              intro="Send through the details of your property and what you would like covered."
            />

            {contactRows.length > 0 ? (
              <dl className="mt-10 divide-y divide-border border-y border-border">
                {contactRows.map((row) => (
                  <div key={row.term} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-4">
                    <dt className={labelClasses}>{row.term}</dt>
                    <dd className="min-w-0 text-sm break-words text-navy-deep/80">
                      {row.href ? (
                        <a href={row.href} className="transition-colors hover:text-navy">
                          {row.detail}
                        </a>
                      ) : (
                        row.detail
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <form
            className="border border-border bg-background p-6 sm:p-9"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClasses} htmlFor="name">
                  Name
                </label>
                <input id="name" name="name" required className={cn(fieldClasses, "mt-2")} />
              </div>
              <div>
                <label className={labelClasses} htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  className={cn(fieldClasses, "mt-2")}
                />
              </div>
              <div>
                <label className={labelClasses} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={cn(fieldClasses, "mt-2")}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClasses} htmlFor="service">
                  Service required
                </label>
                <select
                  id="service"
                  name="service"
                  defaultValue=""
                  className={cn(fieldClasses, "mt-2")}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {contact.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClasses} htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className={cn(fieldClasses, "mt-2 resize-y")}
                />
              </div>
            </div>

            <button type="submit" className={actionClasses("solid", "mt-8 w-full")}>
              Request a Quote
            </button>

            {submitted ? (
              <p className="mt-4 text-sm text-navy-deep/80" role="status">
                {/* No inbox is wired up yet: contact.email is unset. Once the client supplies
                    an address or form endpoint, replace this with a genuine confirmation. */}
                Thank you. Submissions are not yet delivered automatically: this will be enabled
                once contact details are confirmed.
              </p>
            ) : null}
          </form>
        </div>
      </Container>
    </Section>
  );
}
