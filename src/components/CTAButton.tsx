import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { WHOP_URL } from "../config";
import { trackCheckoutClick } from "../lib/analytics";

type Variant = "primary" | "light" | "outline" | "outline-dark" | "electric";
type Size = "md" | "lg";

interface CTAButtonProps {
  children: ReactNode;
  /** Where on the page this CTA lives — sent to Google as cta_location. */
  location: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  id?: string;
  showArrow?: boolean;
  fullWidth?: boolean;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white shadow-glow hover:bg-brand-600 hover:-translate-y-0.5 focus-visible:ring-offset-ink",
  light: "bg-white text-ink shadow-lift hover:bg-brand-50 hover:-translate-y-0.5 focus-visible:ring-offset-ink",
  outline: "border border-line bg-white text-ink hover:border-brand-300 hover:text-brand-600",
  "outline-dark": "border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-visible:ring-offset-ink",
  /* Navy text on electric blue keeps AA contrast (~5.9:1); white text would fail. */
  electric:
    "bg-[#4D8DFF] text-[#0B1437] shadow-[0_10px_30px_-8px_rgba(77,141,255,0.7)] hover:bg-[#6A9FFF] hover:-translate-y-0.5 focus-visible:ring-offset-[#0B1437]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

/**
 * The ONLY component used to render purchase links.
 * Always points to the official Whop product page and opens in a new tab.
 */
export function CTAButton({
  children,
  location,
  variant = "primary",
  size = "lg",
  className = "",
  id,
  showArrow = true,
  fullWidth = false,
}: CTAButtonProps) {
  return (
    <a
      id={id}
      href={WHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whop"
      data-cta-location={location}
      onClick={() => trackCheckoutClick(location)}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
      <span className="sr-only"> (opens the official Whop product page in a new tab)</span>
    </a>
  );
}
