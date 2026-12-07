import { ShieldCheck } from "lucide-react";
import { BookMockup } from "../components/BookMockup";
import { CTAButton } from "../components/CTAButton";
import { Reveal } from "../components/Reveal";

export function FinalCTA() {
  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid-dark mask-fade absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500/35 via-violet-500/25 to-brand-500/35 blur-[140px]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="text-center lg:text-left">
          <h2 id="final-title" className="text-3xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.25rem]">
            Don't Just Watch the AI Revolution.{" "}
            <span className="text-gradient">Learn How to Be Part of It.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A9B2C8] sm:text-lg lg:mx-0">
            Start exploring artificial intelligence, develop useful skills and discover new opportunities with AI Career
            Blueprint.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <CTAButton location="final" className="w-full sm:w-auto">Get Your AI Career Blueprint Today</CTAButton>
          </div>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-[13px] text-[#8F99B3] lg:justify-start">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-brand-300" />
            Secure purchase and access through the official Whop product page.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center">
          <div className="relative py-6">
            <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-brand-500/30 blur-3xl" />
            <BookMockup float sizeClass="[--w:210px] sm:[--w:250px] lg:[--w:280px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
