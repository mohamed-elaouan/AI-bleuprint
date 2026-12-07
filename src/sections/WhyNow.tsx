import { CTAButton } from "../components/CTAButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { whyNow } from "../content";

export function WhyNow() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute right-[-15%] top-[-10%] h-[480px] w-[480px] rounded-full bg-violet-500/20 blur-[130px]" />
        <div className="absolute bottom-[-20%] left-[20%] h-[380px] w-[380px] rounded-full bg-brand-500/20 blur-[120px]" />
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            dark
            align="left"
            eyebrow="Why learn AI now?"
            title="The Future Is Digital. Start Building Your Skills Today."
            lead="Artificial intelligence is becoming part of how people learn, communicate and get work done. Understanding it now gives you a stronger foundation for whatever comes next."
          />
          <Reveal className="mt-9 hidden lg:block">
            <CTAButton location="why_now">Unlock Your AI Career Blueprint</CTAButton>
          </Reveal>
        </div>

        <ul className="grid gap-4">
          {whyNow.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <li className="group flex gap-5 rounded-card border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.06]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-violet-500/25 text-brand-300 ring-1 ring-white/10">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#9AA3B8]">{text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="lg:hidden">
          <CTAButton location="why_now_mobile" fullWidth>Unlock Your AI Career Blueprint</CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
