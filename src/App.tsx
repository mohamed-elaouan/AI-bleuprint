import { Navbar } from "./components/Navbar";
import { StickyMobileCTA } from "./components/StickyMobileCTA";
import { Audience } from "./sections/Audience";
import { FAQ } from "./sections/FAQ";
import { FinalCTA } from "./sections/FinalCTA";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { InsideEbook } from "./sections/InsideEbook";
import { Preview } from "./sections/Preview";
import { Problem } from "./sections/Problem";
import { Solution } from "./sections/Solution";
import { WhatYouGet } from "./sections/WhatYouGet";
import { WhyNow } from "./sections/WhyNow";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <InsideEbook />
        <WhatYouGet />
        <Audience />
        <WhyNow />
        <Preview />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
