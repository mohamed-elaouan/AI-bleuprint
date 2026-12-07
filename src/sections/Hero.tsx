import { m as motion, useReducedMotion } from "framer-motion";
import { BookOpen, ChevronDown, Lightbulb, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { BookMockup } from "../components/BookMockup";
import { CTAButton } from "../components/CTAButton";

const chips = [
  { icon: Lightbulb, label: "Learn AI", pos: "left-[-6%] top-[12%]" },
  { icon: Sparkles, label: "Build Skills", pos: "right-[-8%] top-[42%]" },
  { icon: Rocket, label: "Unlock Opportunities", pos: "left-[-10%] bottom-[-4%]" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] as const },
        };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white">
      {/* background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid-dark mask-fade absolute inset-0 animate-grid-pan" />
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] animate-pulseglow rounded-full bg-brand-500/30 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="container-x grid items-center gap-6 pb-16 pt-20 sm:gap-12 sm:pb-20 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-28 lg:pt-36">
        {/* copy */}
        <div className="text-center lg:text-left">
          <motion.p
            {...fade(0)}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#C3CAE0] sm:inline-flex sm:text-sm"
          >
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-brand-300" />
            The AI Career Blueprint e-book
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            id="hero-title"
            className="mx-auto mt-2 max-w-xl text-[2.25rem] font-extrabold leading-[1.05] sm:mt-5 sm:text-5xl lg:mx-0 lg:text-[3.6rem]"
          >
            Master AI Skills. <span className="text-gradient">Future-Proof Your Career.</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-[#A9B2C8] sm:mt-5 sm:text-lg lg:mx-0"
          >
            Discover how to understand artificial intelligence, develop useful AI skills, and explore new opportunities
            in an evolving digital world.
          </motion.p>

          <motion.div
            {...fade(0.24)}
            className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:justify-center sm:gap-3 lg:justify-start"
          >
            <CTAButton id="hero-cta" location="hero">Get Your AI Career Blueprint</CTAButton>
            <a
              href="#inside"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-7 text-[15px] font-semibold text-[#C3CAE0] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:h-14 sm:border sm:border-white/15 sm:bg-white/5 sm:text-base sm:text-white"
            >
              Discover What's Inside
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.ul
            {...fade(0.32)}
            className="mt-4 hidden flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#8F99B3] sm:mt-7 sm:flex lg:justify-start"
          >
            <li className="flex items-center gap-1.5">
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-brand-300" /> Digital e-book
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-brand-300" /> Secure checkout via Whop
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-brand-300" /> Beginner-friendly
            </li>
          </motion.ul>
        </div>

        {/* visual */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto flex w-full max-w-md justify-center pb-6 pt-2 sm:py-6 lg:py-0"
        >
          <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand-500/25 blur-3xl" />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
          />
          <BookMockup priority float sizeClass="[--w:190px] sm:[--w:250px] lg:[--w:300px]" />
          {chips.map(({ icon: Icon, label, pos }) => (
            <div
              key={label}
              aria-hidden="true"
              className={`absolute ${pos} hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/80 px-3 py-2 text-sm font-semibold text-white shadow-lift backdrop-blur lg:flex`}
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/20 text-brand-300">
                <Icon className="h-4 w-4" />
              </span>
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
