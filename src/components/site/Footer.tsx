import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";
import { Container } from "./Section";
import { company, contact, nav, services, socialLinks } from "@/content/site";

export function Footer() {
  const contactRows = [
    contact.phone ? { key: "phone", href: `tel:${contact.phone}`, label: contact.phone } : null,
    contact.email ? { key: "email", href: `mailto:${contact.email}`, label: contact.email } : null,
    contact.location ? { key: "location", href: undefined, label: contact.location } : null,
  ].filter((row) => row !== null);

  return (
    <footer className="bg-navy-deep text-on-navy">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <Logo onNavy size="sm" />
            <p className="mt-6 text-sm leading-relaxed text-on-navy-muted">{company.description}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-on-navy-muted uppercase">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-on-navy/85 transition-colors hover:text-on-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-on-navy-muted uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-on-navy/85 transition-colors hover:text-on-navy"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>

            {contactRows.length > 0 ? (
              <>
                <h3 className="mt-10 text-[0.6875rem] font-semibold tracking-[0.18em] text-on-navy-muted uppercase">
                  Contact
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-on-navy/85">
                  {contactRows.map((row) => (
                    <li key={row.key}>
                      {row.href ? (
                        <a href={row.href} className="transition-colors hover:text-on-navy">
                          {row.label}
                        </a>
                      ) : (
                        row.label
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-hairline-navy pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-on-navy-muted">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          {/* Social links render only once the client supplies them — see /RULES.md */}
          {socialLinks.length > 0 ? (
            <ul className="flex gap-6">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs tracking-[0.12em] text-on-navy-muted uppercase transition-colors hover:text-on-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
