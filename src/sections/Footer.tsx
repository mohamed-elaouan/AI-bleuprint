import { ExternalLink } from "lucide-react";
import { Logo } from "../components/Logo";
import { WHOP_URL } from "../config";
import { trackCheckoutClick } from "../lib/analytics";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink pb-28 pt-14 text-[#9AA3B8] md:pb-14">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed">
              AI Career Blueprint — Learn AI, Build Skills, Unlock New Opportunities. An educational e-book for students,
              graduates and professionals getting started with artificial intelligence.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
            <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">Get the e-book</p>
            <a
              href={WHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="whop"
              data-cta-location="footer"
              onClick={() => trackCheckoutClick("footer")}
              className="inline-flex items-center gap-1.5 rounded hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              Buy on Whop <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="#inside" className="rounded hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
              What's inside
            </a>
            <a href="#faq" className="rounded hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
              FAQ
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} AI Career Blueprint. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Educational content only. Results depend on individual effort; no specific career or income outcome is
            guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}
