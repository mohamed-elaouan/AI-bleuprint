import type { LucideIcon } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { audiences } from "../content";

const tones = {
  blue: {
    panel: "from-[#E8EDFF] via-[#F1F4FF] to-white",
    tile: "from-brand-500 to-brand-700",
    bar: "bg-brand-500",
    ring: "ring-brand-100",
  },
  violet: {
    panel: "from-[#EFEAFF] via-[#F5F2FF] to-white",
    tile: "from-violet-500 to-brand-600",
    bar: "bg-violet-500",
    ring: "ring-violet-400/20",
  },
  ink: {
    panel: "from-[#E4E7F0] via-[#EEF0F6] to-white",
    tile: "from-ink-600 to-ink",
    bar: "bg-ink",
    ring: "ring-line",
  },
} as const;

/** Lightweight, consistent illustration (no stock photos): icon tile + abstract learning UI. */
function Visual({ icon: Icon, tone, tags }: { icon: LucideIcon; tone: keyof typeof tones; tags: string[] }) {
  const t = tones[tone];
  return (
    <div aria-hidden="true" className={`relative h-52 overflow-hidden rounded-t-card bg-gradient-to-br ${t.panel}`}>
      <div className="bg-grid-light absolute inset-0 opacity-70 [mask-image:radial-gradient(circle_at_30%_40%,#000,transparent_75%)]" />
      <div className={`absolute left-6 top-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${t.tile} text-white shadow-lift`}>
        <Icon className="h-7 w-7" />
      </div>
      {/* abstract card */}
      <div className={`absolute bottom-[-18px] right-5 w-[62%] rounded-2xl bg-white p-4 shadow-lift ring-1 ${t.ring}`}>
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${t.bar}`} />
          <span className="h-2 w-20 rounded-full bg-[#E3E6EF]" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-2 rounded-full bg-[#EEF0F5]">
            <div className={`h-2 w-[78%] rounded-full ${t.bar}`} />
          </div>
          <div className="h-2 rounded-full bg-[#EEF0F5]">
            <div className={`h-2 w-[52%] rounded-full ${t.bar} opacity-60`} />
          </div>
          <div className="h-2 rounded-full bg-[#EEF0F5]">
            <div className={`h-2 w-[34%] rounded-full ${t.bar} opacity-30`} />
          </div>
        </div>
      </div>
      <div className="absolute left-6 top-[104px] flex flex-col items-start gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm ring-1 ring-black/5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Audience() {
  return (
    <section id="who" aria-labelledby="who-title" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="who-title"
          eyebrow="Who is this for?"
          title="Designed for People Ready to Grow with AI."
          lead="Whether you're still studying, just graduated or already working, the Blueprint meets you where you are."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.key} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <Visual icon={a.icon} tone={a.tone} tags={a.tags} />
                <div className="flex flex-1 flex-col p-6 pt-8 sm:p-7 sm:pt-9">
                  <h3 className="text-xl font-bold text-ink">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{a.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <p className="text-[15px] text-muted">
            Also a great fit for <strong className="font-semibold text-ink">job seekers</strong> and{" "}
            <strong className="font-semibold text-ink">anyone curious about AI</strong> who wants a clear place to start.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
