import {
  BookOpen,
  Brain,
  Briefcase,
  Compass,
  GraduationCap,
  Layers,
  LineChart,
  MonitorSmartphone,
  Route,
  Search,
  Sparkles,
  Target,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { AccordionItem } from "./components/Accordion";

export interface IconItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

/* SECTION 2 — Problem */
export const problems: IconItem[] = [
  {
    icon: Compass,
    title: "Not sure where to start",
    text: "With so many topics to choose from, it's hard to know which AI skills are worth learning first.",
  },
  {
    icon: Layers,
    title: "Too many tools, too fast",
    text: "New AI tools appear constantly, making it easy to feel overwhelmed instead of informed.",
  },
  {
    icon: Briefcase,
    title: "Unclear real-world use",
    text: "It isn't always obvious how AI applies to everyday professional tasks, roles and industries.",
  },
  {
    icon: Search,
    title: "Hard to find the right path",
    text: "Identifying learning opportunities that are actually relevant to your goals takes time and direction.",
  },
  {
    icon: Wrench,
    title: "Curiosity without practice",
    text: "Many people are unsure how to turn interest in AI into practical, usable knowledge.",
  },
];

/* SECTION 3 — Solution benefits (from the product's stated promise) */
export const solutionBenefits: string[] = [
  "Understand artificial intelligence",
  "Explore useful AI tools and applications",
  "Develop relevant digital skills",
  "Discover practical learning directions",
  "Understand how AI relates to professional development",
  "Explore opportunities in an AI-driven economy",
];

/* SECTION 4 — What you'll get (high-level; no invented chapters) */
export const learningSteps: (IconItem & { step: string })[] = [
  {
    step: "01",
    icon: Brain,
    title: "Understand the fundamentals",
    text: "Build a clear, plain-language understanding of artificial intelligence and why it matters in today's world.",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Explore tools & applications",
    text: "Explore the kinds of AI tools and applications people use to learn, create and work more effectively.",
  },
  {
    step: "03",
    icon: Target,
    title: "Develop relevant skills",
    text: "Identify digital skills worth developing and practical learning directions to keep progressing.",
  },
  {
    step: "04",
    icon: Route,
    title: "Connect AI to your growth",
    text: "Understand how AI relates to professional development and explore opportunities in an AI-driven economy.",
  },
];

/* SECTION 5 — Audience */
export const audiences = [
  {
    key: "students",
    icon: GraduationCap,
    label: "Students",
    title: "Students",
    text: "Learn about AI and explore relevant skills for your academic and professional journey.",
    tags: ["Study smarter", "Explore skills", "Plan ahead"],
    tone: "blue" as const,
  },
  {
    key: "graduates",
    icon: Compass,
    label: "Recent Graduates",
    title: "Recent Graduates",
    text: "Discover how AI knowledge can complement your professional development and help you explore career directions.",
    tags: ["Career directions", "Stand out", "Keep learning"],
    tone: "violet" as const,
  },
  {
    key: "professionals",
    icon: LineChart,
    label: "Young Professionals",
    title: "Young Professionals",
    text: "Understand how AI can support productivity, workflows and continuous learning.",
    tags: ["Productivity", "Workflows", "Upskilling"],
    tone: "ink" as const,
  },
];

/* SECTION 6 — Why now */
export const whyNow: IconItem[] = [
  {
    icon: Workflow,
    title: "AI in everyday work",
    text: "AI is becoming part of common tasks such as writing, research, analysis and communication across many fields.",
  },
  {
    icon: Zap,
    title: "Productivity & automation",
    text: "Knowing how AI tools can help with repetitive work frees up time and attention for higher-value thinking.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital skills that travel",
    text: "Understanding AI builds on broader digital literacy — a foundation that's useful in almost any role.",
  },
  {
    icon: BookOpen,
    title: "Learning & development",
    text: "AI can support how you learn, helping you explore new subjects and keep your skills current.",
  },
  {
    icon: Route,
    title: "New and evolving opportunities",
    text: "As AI evolves, so do the ways people work. Early understanding helps you explore these changes with confidence.",
  },
];

/* SECTION 8 — FAQ (honest, no invented policies) */
export const faqs: AccordionItem[] = [
  {
    q: "Do I need technical or programming knowledge to learn AI?",
    a: "No programming background is needed to start learning about AI. AI Career Blueprint is designed as an educational starting point for students, graduates, professionals and beginners from any field. Its focus is on understanding AI, the skills around it and how it can be applied — not on writing code.",
  },
  {
    q: "Is this guide suitable for complete beginners?",
    a: "Yes. The guide is written for people who want to understand where to start with AI, including those with no prior experience. It aims to give you a clear, structured starting point rather than assuming existing knowledge.",
  },
  {
    q: "Which AI tools should I learn first?",
    a: "There's no single right answer — it depends on your goals and your field. A sensible approach is to begin with general-purpose AI assistants for tasks like writing, research and brainstorming, then explore tools that are specific to your area of interest. The guide helps you explore AI tools and applications so you can choose learning directions that make sense for you.",
  },
  {
    q: "Can AI skills really improve my career opportunities?",
    a: "AI skills are increasingly relevant across many fields, and understanding AI can complement your professional development. That said, no guide can guarantee a job, promotion or income — outcomes depend on your effort, background and the opportunities available to you. AI Career Blueprint is an educational resource designed to help you learn and explore.",
  },
  {
    q: "How do I access the e-book after purchasing?",
    a: "Purchasing and product access are handled through the official Whop product page. Click any “Get Your AI Career Blueprint” button to visit Whop, where you can review the product details and complete your purchase securely. After checkout, access is provided through Whop according to the details shown on the product page.",
  },
  {
    q: "Who is this guide designed for?",
    a: "University students, recent graduates, job seekers, young professionals and anyone interested in artificial intelligence who wants to build relevant skills — especially beginners looking for a clear place to start.",
  },
];
