import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
  id?: string;
}

export function SectionHeading({ eyebrow, title, lead, dark = false, align = "center", id }: SectionHeadingProps) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignCls}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
          dark ? "bg-white/5 text-brand-300 ring-1 ring-white/10" : "bg-brand-50 text-brand-600 ring-1 ring-brand-100"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-brand-400" : "bg-brand-500"}`} aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        id={id}
        className={`mt-5 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-[#9AA3B8]" : "text-muted"}`}>{lead}</p>
      )}
    </Reveal>
  );
}
