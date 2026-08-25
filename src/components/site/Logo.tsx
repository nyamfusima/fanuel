import { Link } from "@tanstack/react-router";

import { company } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Client-supplied logo (public/fanuel_logo.png, background removed), used as-is at native aspect
 * ratio. The badge's own fine print isn't legible at nav-bar scale, so the
 * confirmed company name repeats alongside it as a readable wordmark.
 */
export function Logo({
  onNavy = false,
  className,
  size = "md",
}: {
  onNavy?: boolean;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <Link
      to="/"
      className={cn("group flex min-w-0 items-center gap-3", className)}
      aria-label={`${company.name}: home`}
    >
      <img
        src="/fanuel_logo.png"
        alt={`${company.name} logo`}
        width={64}
        height={112}
        className={cn(
          "w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03]",
          size === "sm" ? "h-9" : "h-11 sm:h-12",
        )}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "truncate font-display font-semibold tracking-[-0.01em]",
            size === "sm" ? "text-sm" : "text-[0.95rem] sm:text-base",
            onNavy ? "text-on-navy" : "text-navy-deep",
          )}
        >
          {company.shortName.toUpperCase()}
          <span className={onNavy ? "text-on-navy-muted" : "text-steel-dark"}> SECURITY</span>
        </span>
        <span
          className={cn(
            "mt-1 truncate text-[0.5625rem] font-medium tracking-[0.2em] uppercase",
            onNavy ? "text-on-navy-muted" : "text-steel-dark",
          )}
        >
          Systems Installation
        </span>
      </span>
    </Link>
  );
}
