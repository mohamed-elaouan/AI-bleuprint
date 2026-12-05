import { ArrowDown } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { problems } from "../content";

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="relative bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="problem-title"
          eyebrow="The challenge"
          title="AI Is Changing the Way We Learn, Work and Build Careers."
          lead="Interest in AI is everywhere, but knowing how to begin isn't always clear. If any of these sound familiar, you're not alone."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {problems.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <article className="group h-full rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-lift sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-ink ring-1 ring-line transition-colors group-hover:bg-brand-50 group-hover:text-brand-600 group-hover:ring-brand-100">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-bold text-[#C5CAD8]">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-ink p-6 text-white shadow-lift sm:p-7">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/40 blur-3xl" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">The good news</p>
                <p className="mt-4 font-display text-xl font-bold leading-snug">
                  A structured starting point makes AI far more approachable.
                </p>
              </div>
              <a
                href="#solution"
                className="relative mt-6 inline-flex items-center gap-2 self-start rounded text-sm font-semibold text-brand-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                See how the Blueprint helps <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
