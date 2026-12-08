/**
 * Single source of truth for purchase links and product imagery.
 * Every purchase CTA on the page is rendered through <CTAButton/>, which reads WHOP_URL from here.
 */
export const WHOP_URL =
  "https://whop.com/simo-store-ai-services/ai-career-blueprint-learn-ai-build-skills-unlock-new-opportunities/";

/**
 * ⚠️ COVER IMAGE
 * `cover.svg` is a temporary, brand-matched PLACEHOLDER — it is NOT the original e-book cover.
 * To use the real cover: drop it in `src/assets/` (e.g. `cover.webp` or `cover.png`, 2:3 ratio
 * recommended) and change the import below. Everything else updates automatically.
 */
import coverSrc from "./assets/cover.svg";

export const COVER = {
  src: coverSrc,
  width: 800,
  height: 1200,
  alt: "AI Career Blueprint e-book cover — Learn AI, Build Skills, Unlock New Opportunities",
};

export const PRODUCT_NAME = "AI Career Blueprint";
export const PRODUCT_TAGLINE = "Learn AI, Build Skills, Unlock New Opportunities";

export const META_PIXEL_ID = "4124097951226791";
