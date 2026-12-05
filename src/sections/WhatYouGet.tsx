import { BookOpen, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { learningSteps } from "../content";

const facts = [
  { icon: BookOpen, label: "Digital e-book" },
  { icon: Sparkles, label: "Beginner-friendly" },
  { icon: Clock, label: "Learn at your own pace" },
  { icon: ShieldCheck, label: "Purchase & access via Whop" },
];

export function WhatYouGet() {
  return (
    <section id="inside" aria-labelledby="inside-title" className="relative bg-mist py-20 sm:py-28">
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />
      <div className="container-x relative">
        <SectionHeading
          id="inside-title"
          eyebrow="What you'll get"
          title="Build Your Understanding of AI, Step by Step."
          lead="The guide is structured to take you from first understanding to practical direction — so you always know what to focus on next."
        />

        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-brand-100 via-brand-300 to-brand-100 lg:block"
          />
          {learningSteps.map(({ icon: Icon, step, title, text }, i) => (
            <Reveal key={step} delay={i * 0.08}>
              <li className="group relative flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center gap-3">
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-glow">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
                    Step {step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10">
          <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3">
            {facts.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-brand-500" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
