import { useEffect, useState } from "react";
import { COVER } from "../config";
import { CTAButton } from "./CTAButton";

/**
 * Mobile-only sticky purchase bar.
 * Visible once the hero CTA has scrolled out of view; hidden while the final CTA section is on screen.
 */
export function StickyMobileCTA() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const final = document.getElementById("final");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const o = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0 });
      o.observe(hero);
      observers.push(o);
    }
    if (final) {
      const o = new IntersectionObserver(([e]) => setFinalVisible(e.isIntersecting), { threshold: 0.15 });
      o.observe(final);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const show = !heroVisible && !finalVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <img
          src={COVER.src}
          width={COVER.width}
          height={COVER.height}
          alt=""
          loading="lazy"
          className="h-12 w-8 shrink-0 rounded-[3px] object-cover shadow-lg ring-1 ring-white/10"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold text-white">AI Career Blueprint</p>
          <p className="truncate text-xs text-[#9AA3B8]">Digital e-book · via Whop</p>
        </div>
        <div className={show ? "" : "invisible"}>
          <CTAButton location="sticky_mobile" size="md" showArrow={false} className="h-11 px-4">
            Get Instant Access
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
