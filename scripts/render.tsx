// Server-renders the page to static HTML so scripts/check-links.mjs can audit every link.
// Built via: vite build --ssr scripts/render.tsx --outDir .ssr
import { renderToString } from "react-dom/server";
import { writeFileSync } from "node:fs";
import { LazyMotion, domAnimation } from "framer-motion";
import App from "../src/App";

const html = renderToString(
  <LazyMotion features={domAnimation}>
    <App />
  </LazyMotion>,
);
writeFileSync(".ssr/rendered.html", `<!doctype html><html><body>${html}</body></html>`);
console.log("Wrote .ssr/rendered.html");
