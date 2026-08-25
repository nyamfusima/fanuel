import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ActionLink } from "./ActionLink";
import { Logo } from "./Logo";
import { Container } from "./Section";
import { services, solutions } from "@/content/site";
import { cn } from "@/lib/utils";

const navLinkClasses =
  "relative flex items-center gap-1.5 py-2 text-[0.8125rem] font-semibold tracking-[0.1em] text-on-navy-muted uppercase transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-action after:transition-transform after:duration-300 group-hover:text-on-navy group-hover:after:scale-x-100 group-focus-within:text-on-navy group-focus-within:after:scale-x-100";

const navActiveProps = { className: "text-on-navy after:scale-x-100" };

/** Desktop mega-item: the label itself is a real link, the panel is a shortcut. */
function NavDropdown({
  label,
  to,
  items,
}: {
  label: string;
  to: "/services" | "/solutions";
  items: { id: string; title: string }[];
}) {
  return (
    <li className="group relative">
      <Link to={to} className={navLinkClasses} activeProps={navActiveProps}>
        {label}
        <ChevronDown
          aria-hidden
          className="size-3.5 transition-transform duration-200 group-hover:rotate-180"
        />
      </Link>

      <div className="invisible absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="divide-y divide-border border border-border bg-background shadow-lg">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                to={to}
                hash={item.id}
                hashScrollIntoView
                className="block px-5 py-3 text-sm text-navy-deep/85 transition-colors hover:bg-secondary hover:text-navy-deep"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline-navy bg-navy-deep">
      <Container>
        <div className="grid h-[4.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:h-20">
          <Logo onNavy className="min-w-0" />

          <div className="flex items-center gap-2 lg:gap-8">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                <NavDropdown
                  label="Services"
                  to="/services"
                  items={services.map((s) => ({ id: s.id, title: s.title }))}
                />
                <NavDropdown
                  label="Environments"
                  to="/solutions"
                  items={solutions.map((s) => ({ id: s.id, title: s.title }))}
                />
                <li className="group">
                  <Link to="/about" className={navLinkClasses} activeProps={navActiveProps}>
                    About
                  </Link>
                </li>
                <li className="group">
                  <Link to="/contact" className={navLinkClasses} activeProps={navActiveProps}>
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <ActionLink to="/contact" variant="light" className="hidden lg:inline-flex">
              Request a Quote
            </ActionLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-hairline-navy text-on-navy transition-colors hover:border-transparent hover:bg-on-navy hover:text-navy-deep lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-hairline-navy bg-navy-deep transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[36rem] overflow-y-auto opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <Container className="py-4">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-hairline-navy">
              <li className="py-1">
                <Link
                  to="/services"
                  className="flex min-h-[3rem] items-center font-display text-lg text-on-navy/90"
                  activeProps={{ className: "text-on-navy" }}
                >
                  Services
                </Link>
                <ul className="mb-3 grid grid-cols-2 gap-x-4 gap-y-2">
                  {services.map((service) => (
                    <li key={service.id}>
                      <Link
                        to="/services"
                        hash={service.id}
                        hashScrollIntoView
                        className="block py-1 text-sm text-on-navy-muted"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="py-1">
                <Link
                  to="/solutions"
                  className="flex min-h-[3rem] items-center font-display text-lg text-on-navy/90"
                  activeProps={{ className: "text-on-navy" }}
                >
                  Environments
                </Link>
                <ul className="mb-3 grid grid-cols-2 gap-x-4 gap-y-2">
                  {solutions.map((solution) => (
                    <li key={solution.id}>
                      <Link
                        to="/solutions"
                        hash={solution.id}
                        hashScrollIntoView
                        className="block py-1 text-sm text-on-navy-muted"
                      >
                        {solution.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link
                  to="/about"
                  className="flex min-h-[3.25rem] items-center font-display text-lg text-on-navy/90"
                  activeProps={{ className: "text-on-navy" }}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex min-h-[3.25rem] items-center font-display text-lg text-on-navy/90"
                  activeProps={{ className: "text-on-navy" }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <ActionLink to="/contact" variant="light" className="mt-5 w-full">
            Request a Quote
          </ActionLink>
        </Container>
      </div>
    </header>
  );
}
