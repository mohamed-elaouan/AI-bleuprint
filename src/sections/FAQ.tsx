import { ExternalLink } from "lucide-react";
import { Accordion } from "../components/Accordion";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { WHOP_URL } from "../config";
import { trackCheckoutClick } from "../lib/analytics";
import { faqs } from "../content";

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20 sm:py-28">
      <div className="container-x max-w-3xl">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          lead="Straight answers to the questions beginners ask most."
        />
        <Reveal className="mt-12">
          <Accordion items={faqs} />
        </Reveal>
        <Reveal className="mt-8 text-center">
          <p className="text-[15px] text-muted">
            Want the full product details?{" "}
            <a
              href={WHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="whop"
              data-cta-location="faq"
              onClick={() => trackCheckoutClick("faq")}
              className="inline-flex items-center gap-1 rounded font-semibold text-brand-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              View the official Whop product page
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
