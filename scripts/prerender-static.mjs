// Build-time static prerender (no browser needed, runs on Vercel).
// 1. `vite build` writes the client bundle to dist/public.
// 2. `vite build --ssr` writes the server render function to dist/ssr.
// 3. This script renders every route in client/public/sitemap.xml (plus /404)
//    into dist/public/<route>/index.html with the page's own title, meta tags,
//    canonical and JSON-LD, so crawlers that do not run JavaScript see the page.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "dist/public");
const ssrEntry = path.join(root, "dist/ssr/entry-server.js");

const template = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
const { render } = await import(pathToFileURL(ssrEntry).href);

const sitemap = fs.readFileSync(path.join(root, "client/public/sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)?<\/loc>/g)]
  .map((m) => (m[1] || "/").replace(/\/+$/, "") || "/");
routes.push("/404");

let failures = 0;
for (const route of [...new Set(routes)]) {
  try {
    const { html: rendered } = render(route);
    if (!rendered || rendered.length < 500) throw new Error(`render too short (${rendered?.length ?? 0} chars)`);
    // React 19 hoists <title>, <meta> and <link> rendered by the SEO component
    // to the front of the output. Move that leading run into <head>, tagged
    // data-prerender so main.tsx can drop them before React adds its own.
    const lead = rendered.match(/^(?:<title[^>]*>[^<]*<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)+/);
    const headTags = lead ? lead[0] : "";
    const body = rendered.slice(headTags.length);
    if (!/<title[^>]*>[^<]+<\/title>/.test(headTags)) throw new Error("no page <title> from SEO component");
    const tagged = headTags
      .replace(/ data-loc="[^"]*"/g, "")
      .replace(/<(title|meta|link)\b/g, "<$1 data-prerender");
    const page = template
      .replace(/<title>[\s\S]*?<\/title>/, "")
      .replace("</head>", `    ${tagged}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body.replace(/ data-loc="[^"]*"/g, "")}</div>`);
    const out = route === "/" ? path.join(publicDir, "index.html") : path.join(publicDir, route, "index.html");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page);
    console.log(`prerendered ${route}  (${Math.round(page.length / 1024)} KB)`);
  } catch (err) {
    failures++;
    console.error(`FAILED ${route}: ${err.message}`);
  }
}
// Unknown URLs must answer 404, not 200 (soft 404s waste crawl budget and block indexing).
// Vercel serves dist/public/404.html with a real 404 status when no route matches.
const notFound = path.join(publicDir, "404", "index.html");
if (fs.existsSync(notFound)) {
  fs.copyFileSync(notFound, path.join(publicDir, "404.html"));
  console.log("wrote 404.html");
} else {
  console.error("FAILED: /404 was not prerendered, cannot write 404.html");
  failures++;
}
if (failures) {
  console.error(`${failures} route(s) failed to prerender`);
  process.exit(1);
}
