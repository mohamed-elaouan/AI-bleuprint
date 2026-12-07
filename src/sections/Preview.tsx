import { BookOpen, GraduationCap, ShieldCheck, Smartphone } from "lucide-react";
import { BookMockup } from "../components/BookMockup";
import { CTAButton } from "../components/CTAButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { COVER } from "../config";

const details = [
  { icon: BookOpen, label: "Format", value: "Digital e-book" },
  { icon: GraduationCap, label: "Level", value: "Beginner-friendly" },
  { icon: Smartphone, label: "Reading", value: "At your own pace" },
  { icon: ShieldCheck, label: "Purchase & access", value: "Official Whop page" },
];

export function Preview() {
  return (
    <section aria-labelledby="preview-title" className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="preview-title"
          eyebrow="Product preview"
          title="Take a Closer Look Inside the AI Career Blueprint."
          lead="A focused, well-structured guide you can read on your own schedule."
        />

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-14 shadow-lift sm:px-10 lg:py-20">
            <div aria-hidden="true" className="bg-grid-dark mask-fade absolute inset-0" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[360px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-[110px]" />

            <div className="relative flex items-center justify-center gap-6 sm:gap-12">
              {/* tablet */}
              <div className="hidden rotate-[-6deg] sm:block">
                <div className="rounded-[26px] bg-gradient-to-b from-[#2A3150] to-[#141A30] p-2.5 shadow-book ring-1 ring-white/10">
                  <div className="overflow-hidden rounded-[18px] bg-black">
                    <img
                      src={COVER.src}
                      width={COVER.width}
                      height={COVER.height}
                      alt="AI Career Blueprint shown on a tablet"
                      loading="lazy"
                      className="block h-auto w-[180px] lg:w-[230px]"
                    />
                  </div>
                </div>
              </div>
              <BookMockup sizeClass="[--w:200px] sm:[--w:230px] lg:[--w:280px]" />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {details.map(({ icon: Icon, label, value }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <div className="flex h-full flex-col items-start gap-2.5 rounded-2xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted sm:text-xs">{label}</p>
                  <p className="font-display text-sm font-bold text-ink sm:text-[15px]">{value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <CTAButton location="preview">Get Your AI Career Blueprint</CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
