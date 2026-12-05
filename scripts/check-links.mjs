// Audits the rendered page HTML for purchase-link correctness.
// Usage: node scripts/check-links.mjs <path-to-rendered-html>
// (The rendered HTML is produced by a headless browser dump of the built site.)
import { readFileSync } from "node:fs";

const WHOP_URL =
  "https://whop.com/simo-store-ai-services/ai-career-blueprint-learn-ai-build-skills-unlock-new-opportunities/";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/check-links.mjs <rendered.html>");
  process.exit(2);
}
const html = readFileSync(file, "utf8");
const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

let errors = 0;
let whop = 0;
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const a of anchors) {
  const href = attr(a, "href");
  if (!href || href === "#") {
    console.error("✗ empty/placeholder link:", a);
    errors++;
    continue;
  }
  if (href.startsWith("#")) {
    if (!ids.has(href.slice(1))) {
      console.error("✗ broken anchor:", href);
      errors++;
    }
    continue;
  }
  if (href.includes("whop.com")) {
    whop++;
    if (href !== WHOP_URL) (console.error("✗ wrong Whop URL:", href), errors++);
    if (attr(a, "target") !== "_blank") (console.error("✗ Whop link not opening in new tab:", a), errors++);
    if (!(attr(a, "rel") || "").includes("noopener")) (console.error("✗ missing rel=noopener:", a), errors++);
    continue;
  }
  console.error("✗ unexpected external link:", href);
  errors++;
}

console.log(`Checked ${anchors.length} links — ${whop} Whop purchase links.`);
if (errors) {
  console.error(`${errors} problem(s) found.`);
  process.exit(1);
}
console.log("✓ All links valid.");
