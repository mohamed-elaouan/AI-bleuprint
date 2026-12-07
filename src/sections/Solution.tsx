import { Check } from "lucide-react";
import { BookMockup } from "../components/BookMockup";
import { CTAButton } from "../components/CTAButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { solutionBenefits } from "../content";

export function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-title" className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid-dark absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
        <div className="absolute left-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-brand-500/25 blur-[120px]" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <div className="relative flex justify-center py-8">
            <div aria-hidden="true" className="absolute inset-0 m-auto h-[85%] w-[85%] rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent" />
            <BookMockup sizeClass="[--w:200px] sm:[--w:240px] lg:[--w:270px]" />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="solution-title"
            dark
            align="left"
            eyebrow="Introducing AI Career Blueprint"
            title="Your Starting Point for Understanding AI."
            lead="AI Career Blueprint is an educational guide designed to help you understand artificial intelligence, identify useful skills and explore practical ways to apply your AI knowledge."
          />

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {solutionBenefits.map((b, i) => (
              <Reveal key={b} delay={i * 0.04}>
                <li className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-medium leading-snug text-[#DDE2EF]">{b}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-9">
            <CTAButton location="solution">Start Learning AI Today</CTAButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
