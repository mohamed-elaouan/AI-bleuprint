import { useEffect, useState } from "react";
import { CTAButton } from "./CTAButton";
import { Logo } from "./Logo";

const links = [
  { href: "#whats-inside", label: "What's inside" },
  { href: "#who", label: "Who it's for" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          aria-label="AI Career Blueprint — back to top"
        >
          <Logo />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded text-sm font-medium text-[#B7BFD3] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <CTAButton location="navbar" size="md" showArrow={false} className="hidden sm:inline-flex">
          Get Instant Access
        </CTAButton>
        <CTAButton location="navbar_mobile" size="md" showArrow={false} className="h-9 px-4 text-[13px] sm:hidden">
          Get Access
        </CTAButton>
      </nav>
    </header>
  );
}
