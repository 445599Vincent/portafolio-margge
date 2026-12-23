import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/content";
import { ArrowRight } from "./Icons";

/**
 * Sobre papel o tintes: `primary` y `secondary`.
 * Sobre carbón o tinta: `light` y `outline-light`.
 * Sobre durazno: `on-peach` y `secondary`.
 */
type Variant = "primary" | "secondary" | "light" | "outline-light" | "on-peach";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-terracotta hover:text-ink",
  secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-paper",
  light: "bg-peach text-ink hover:bg-paper",
  "outline-light": "border-2 border-paper text-paper hover:bg-paper hover:text-ink",
  "on-peach": "bg-ink text-paper hover:bg-paper hover:text-ink",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 rounded-pill px-6 text-[0.95rem] font-bold transition-colors duration-300",
    variants[variant],
    className,
  );

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className, arrow = true, external }: Props) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, className)}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {content}
    </Link>
  );
}
