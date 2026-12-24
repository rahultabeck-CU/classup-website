#!/usr/bin/env node
// Generates 1200x630 Open Graph images into client/public/og/ (and client/public/og-image.png).
// Run: node scripts/generate-og.cjs   (uses Playwright's Chromium)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const PUBLIC = path.join(__dirname, "../client/public");
const FONTS = path.join(__dirname, "og-fonts");
const f = (n) => fs.readFileSync(path.join(FONTS, n)).toString("base64");
const F600 = f("plus-jakarta-sans-latin-600-normal.woff2");
const F800 = f("plus-jakarta-sans-latin-800-normal.woff2");

// slug -> [kicker, headline]
const PAGES = {
  default: ["NAPLAN prep for Years 5 and 7", "NAPLAN prep that tells you the truth"],
  home: ["NAPLAN prep for Years 5 and 7", "NAPLAN prep that tells you the truth"],
  "naplan-year-5": ["Year 5 NAPLAN", "Practice and preparation, found by diagnosis first"],
  "naplan-year-7": ["Year 7 NAPLAN", "Practice and preparation, found by diagnosis first"],
  "naplan-year-9": ["Year 9 NAPLAN", "NAPLAN Year 9 preparation"],
  "naplan-year-5-numeracy": ["Year 5 NAPLAN Numeracy", "What's tested, and how to prepare honestly"],
  "naplan-year-7-numeracy": ["Year 7 NAPLAN Numeracy", "What's tested, and how to prepare honestly"],
  "naplan-year-5-reading": ["Year 5 NAPLAN Reading", "What's tested, and how to prepare honestly"],
  "naplan-year-7-reading": ["Year 7 NAPLAN Reading", "What's tested, and how to prepare honestly"],
  "naplan-year-5-language-conventions": ["Year 5 NAPLAN", "Spelling, grammar and punctuation"],
  "naplan-year-7-language-conventions": ["Year 7 NAPLAN", "Spelling, grammar and punctuation"],
  naplan: ["NAPLAN explained", "What NAPLAN actually tests"],
  "naplan-numeracy": ["NAPLAN Numeracy", "What is tested and how to improve"],
  "naplan-reading": ["NAPLAN Reading", "What is tested and how to improve"],
  "naplan-writing": ["NAPLAN Writing", "What markers look for"],
  "naplan-proficiency-levels": ["NAPLAN guide", "Proficiency levels explained"],
  "how-it-works": ["How ClassUp works", "Free diagnostic, adaptive coaching, weekly report"],
  methodology: ["Methodology", "Spaced retrieval, error analysis, adaptive practice"],
  about: ["About ClassUp", "Built by a parent, for our own kids"],
  pricing: ["Pricing", "Free this summer. Then you choose."],
  "naplan-practice-tests": ["Practice tests for Years 5 and 7", "Sit the test at the kitchen table first"],
  roadmap: ["Our commitment", "ClassUp keeps getting better"],
  "try-the-coach": ["Voice coach", "Talk to Luna or Leo"],
  "coach-luna": ["Meet Luna", "ClassUp's Year 5 NAPLAN coach"],
  "coach-leo": ["Meet Leo", "ClassUp's Year 7 NAPLAN coach"],
  blog: ["ClassUp Blog", "NAPLAN guides for Australian parents"],
  "blog-post": ["ClassUp Blog", "NAPLAN guidance for Australian parents"],
  contact: ["Contact", "Get in touch with ClassUp"],
};

const html = (kicker, headline) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:PJS;font-weight:600;src:url(data:font/woff2;base64,${F600}) format("woff2")}
@font-face{font-family:PJS;font-weight:800;src:url(data:font/woff2;base64,${F800}) format("woff2")}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#F5F2EC;font-family:PJS,sans-serif;color:#1A1A1A;position:relative;overflow:hidden}
.band{position:absolute;right:0;top:0;bottom:0;width:48px;background:#7F77DD}
.wrap{position:absolute;left:80px;right:128px;top:72px;bottom:72px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font-weight:800;font-size:36px;letter-spacing:-.5px}
.dot{width:44px;height:44px;border-radius:50%;background:#7F77DD;color:#fff;display:grid;place-items:center;font-size:26px}
.kicker{font-weight:600;font-size:30px;color:#534AB7;margin-bottom:20px}
h1{font-weight:800;font-size:${headline.length > 48 ? 64 : 76}px;line-height:1.08;letter-spacing:-1.5px;max-width:960px}
.foot{font-weight:600;font-size:26px;color:#534AB7}
</style></head><body><div class="band"></div><div class="wrap">
<div class="brand"><div class="dot">C</div>ClassUp</div>
<div><div class="kicker">${kicker}</div><h1>${headline}</h1></div>
<div class="foot">classup.com.au · Free diagnostic for Years 5 and 7</div>
</div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [slug, [k, h]] of Object.entries(PAGES)) {
    await page.setContent(html(k, h));
    await page.evaluate(() => document.fonts.ready);
    const out = slug === "default" ? path.join(PUBLIC, "og-image.png") : path.join(PUBLIC, "og", `${slug}.png`);
    await page.screenshot({ path: out });
    console.log("wrote", path.relative(PUBLIC, out));
  }
  await browser.close();
})();
