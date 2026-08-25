import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  tone = "light",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "surface" | "navy";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24 lg:py-28",
        tone === "surface" && "bg-secondary",
        tone === "navy" && "bg-navy-deep text-on-navy",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onNavy = false,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  onNavy?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", onNavy && "eyebrow-on-navy")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-5 text-[1.75rem] leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
          onNavy ? "text-on-navy" : "text-navy-deep",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-[0.9375rem] leading-relaxed sm:text-base",
            onNavy ? "text-on-navy-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
