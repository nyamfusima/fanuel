import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "outlineOnNavy" | "accent" | "light" | "quiet";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-6 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const variants: Record<Variant, string> = {
  solid: "bg-navy text-on-navy hover:bg-navy-deep",
  outline:
    "border border-navy/25 text-navy-deep hover:border-navy hover:bg-navy hover:text-on-navy",
  outlineOnNavy:
    "border border-hairline-navy text-on-navy hover:border-transparent hover:bg-on-navy hover:text-navy-deep",
  /** The one saturated accent colour in the palette. Reserve for a single primary action per page. */
  accent: "bg-action text-action-foreground hover:bg-action-hover",
  /** White pill, for use on the navy header bar. */
  light: "bg-on-navy text-navy-deep hover:bg-steel",
  quiet: "px-0 text-navy-deep hover:text-navy-soft",
};

export function ActionLink({
  to,
  children,
  variant = "solid",
  className,
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link to={to} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function actionClasses(variant: Variant = "solid", className?: string) {
  return cn(base, variants[variant], className);
}
