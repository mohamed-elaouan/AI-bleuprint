import {
  BriefcaseBusiness,
  CalendarCheck,
  FilePenLine,
  GraduationCap,
  Hammer,
  Laptop,
  Library,
  Link as LinkIcon,
  MapPin,
  MessageSquareText,
  Package,
  Repeat,
  Rocket,
  School,
  ShieldCheck,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";
import { BookMockup } from "../components/BookMockup";
import { CTAButton } from "../components/CTAButton";
import { Reveal } from "../components/Reveal";

/** [BUTTON TEXT] — change the closing CTA label here. The link itself is WHOP_URL in src/config.ts. */
const CTA_LABEL = "Start My 30-Day Roadmap";

const EBOOK_TITLE = "AI Skills for the Future: How to Stay Competitive in the Modern Job Market";

const chapters = [
  { n: "01", title: "Understand the AI Revolution", text: "What AI really is and what the evidence says about jobs." },
  { n: "02", title: "Master the 5 Essential AI Skills", text: "AI literacy, prompting, fact-checking, problem-solving, responsible use." },
  {
    n: "03",
    title: "Choose the Right AI Tool",
    text: "ChatGPT, Claude, Gemini, Copilot, Perplexity, NotebookLM, and Canva AI compared by task.",
  },
  { n: "04", title: "Boost Your Productivity", text: "Emails, reports, presentations, data analysis, project plans, automation." },
  {
    n: "05",
    title: "Apply AI in Your Career",
    text: "Marketing & Sales, Business Admin, Finance, Education, Software & IT, Data Analysis, HR, Entrepreneurship.",
  },
  { n: "06", title: "Build an AI-Powered Career", text: "Upgrade your CV and LinkedIn, ace interviews, build a portfolio." },
  { n: "07", title: "Complete 6 Hands-On Projects", text: "Real work samples to show employers." },
  { n: "08", title: "Prepare for the Future of Work", text: "Emerging roles, durable human skills, continuous learning." },
  { n: "09", title: "Follow Your 30-Day Roadmap", text: "Daily lessons, weekly challenges, a final project, a self-assessment." },
];

interface Item {
  icon: LucideIcon;
  title: string;
  text: string;
}

const reasons: Item[] = [
  { icon: Hammer, title: "Learn by doing", text: "Exercises and hands-on projects, not just theory." },
  { icon: MessageSquareText, title: "Ready-to-use prompts", text: "Copy them, adapt them, and use them in your own work." },
  {
    icon: Library,
    title: "Facts from trusted sources",
    text: "Draws on the World Economic Forum, Pew Research, Statistics Canada, and the OECD.",
  },
  { icon: ShieldCheck, title: "Honest and responsible", text: "Clear, balanced guidance on using AI responsibly." },
  { icon: BriefcaseBusiness, title: "Career-ready results", text: "Work samples, CV, and LinkedIn updates you build as you go." },
  { icon: MapPin, title: "Built for North America", text: "Written for learners and professionals in the US and Canada." },
];

const bonuses: Item[] = [
  { icon: Package, title: "Learning Resources Pack", text: "42 prompts, 10 exercises, 8 templates." },
  { icon: CalendarCheck, title: "Printable 30-Day Tracker", text: "Print it and check off each day." },
  { icon: FilePenLine, title: "Editable Word version", text: "Highlight, edit, and add your own notes." },
  { icon: LinkIcon, title: "Complete references", text: "Every source listed with links, so you can check the facts." },
];

const audiences: { icon: LucideIcon; label: string }[] = [
  { icon: School, label: "University students" },
  { icon: GraduationCap, label: "Recent graduates" },
  { icon: Rocket, label: "Young professionals" },
  { icon: Repeat, label: "Career changers" },
  { icon: Laptop, label: "Freelancers" },
  { icon: Store, label: "Entrepreneurs" },
];

const card =
  "h-full rounded-[20px] border border-white/10 bg-white/[0.04] transition-colors duration-300 hover:border-[#4D8DFF]/50 hover:bg-white/[0.06]";
const iconTile =
  "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#4D8DFF]/20 to-[#7B5CFF]/20 text-[#4D8DFF] ring-1 ring-[#4D8DFF]/30";
const blockTitle = "text-center text-2xl font-extrabold text-white sm:text-3xl";

export function InsideEbook() {
  return (
    <section
      id="whats-inside"
      aria-labelledby="whats-inside-title"
      className="relative isolate overflow-hidden bg-[#0B1437] py-20 text-white sm:py-28"
    >
      {/* Decorative glow: plain CSS gradients, no images or heavy blur filters */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_80%_0%,rgba(77,141,255,0.18),transparent_70%),radial-gradient(50%_35%_at_0%_45%,rgba(123,92,255,0.14),transparent_70%),radial-gradient(60%_30%_at_50%_100%,rgba(77,141,255,0.12),transparent_70%)]"
      />

      <div className="container-x">
        {/* 1 — Headline + cover */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4D8DFF] ring-1 ring-white/10">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7B5CFF]" />
              What's Inside the eBook
            </span>
            <h2
              id="whats-inside-title"
              className="mt-5 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[3rem]"
            >
              What You'll Learn{" "}
              <span className="bg-gradient-to-r from-[#4D8DFF] to-[#7B5CFF] bg-clip-text text-transparent">Inside</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A9B4D0] sm:text-lg lg:mx-0">
              Go from AI beginner to confident, AI-powered professional, with no technical background needed.
            </p>
            <p className="mx-auto mt-6 max-w-xl border-l-2 border-[#7B5CFF] pl-4 text-left text-sm italic text-[#C9D2E8] lg:mx-0">
              {EBOOK_TITLE}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex justify-center">
            <div className="relative py-4">
              <div
                aria-hidden="true"
                className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle,rgba(77,141,255,0.35),rgba(123,92,255,0.15)_45%,transparent_70%)]"
              />
              <BookMockup sizeClass="[--w:180px] sm:[--w:220px] lg:[--w:250px]" />
            </div>
          </Reveal>
        </div>

        {/* 2 — Chapter grid */}
        <ol aria-label="Chapters" className="mt-16 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c, i) => (
            <li key={c.n}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <article className={`${card} p-6 sm:p-7`}>
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(77,141,255,0.7)]"
                  >
                    {c.n}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    <span className="sr-only">Chapter {c.n}: </span>
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#A9B4D0]">{c.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* 3 — Why this eBook */}
        <div className="mt-20 sm:mt-28">
          <Reveal>
            <h3 className={blockTitle}>Why This eBook</h3>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className={`${card} flex gap-4 p-6`}>
                    <span className={iconTile}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-white">{title}</h4>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#A9B4D0]">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* 4 — Bonus materials */}
        <Reveal className="mt-20 sm:mt-28">
          <div className="rounded-[24px] bg-gradient-to-br from-[#4D8DFF]/60 via-[#7B5CFF]/50 to-[#4D8DFF]/20 p-px">
            <div className="rounded-[23px] bg-[#0E1A45] p-6 sm:p-10">
              <div className="flex flex-col items-center text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#7B5CFF]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#B9A8FF] ring-1 ring-[#7B5CFF]/30">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  Included with the eBook
                </span>
                <h3 className={`${blockTitle} mt-4`}>Bonus Materials Included</h3>
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {bonuses.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <span className={iconTile}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 font-bold text-white">{title}</h4>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#A9B4D0]">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* 5 — Who it's for */}
        <div className="mt-20 sm:mt-28">
          <Reveal>
            <h3 className={blockTitle}>Who It's For</h3>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
              {audiences.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-3 rounded-[20px] border border-white/10 bg-white/[0.04] px-3 py-5 text-center"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-[#4D8DFF]" />
                  <span className="text-sm font-semibold text-white">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* 6 — Closing CTA */}
        <Reveal className="mt-20 sm:mt-28">
          <div className="relative overflow-hidden rounded-[24px] border border-[#4D8DFF]/30 bg-gradient-to-br from-[#13235C] to-[#0B1437] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(123,92,255,0.25),transparent_70%)]"
            />
            <div className="relative">
              <h3 className="text-2xl font-extrabold text-white sm:text-4xl">Start your 30-day AI roadmap today</h3>
              <div className="mt-8 flex justify-center">
                <CTAButton location="inside_ebook" variant="electric" className="w-full sm:w-auto">
                  {CTA_LABEL}
                </CTAButton>
              </div>
              <p className="mt-4 text-sm text-[#A9B4D0]">No technical background needed.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
