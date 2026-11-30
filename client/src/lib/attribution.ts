// First-touch campaign attribution for links from the marketing site to the app.
//
// - Inbound utm_* parameters on the landing URL are kept for the browser session.
// - On click, every link to the app host gets those parameters appended.
// - With no inbound campaign, links are tagged as the website's own CTAs so
//   sign-ups can still be traced back to the page they came from.
//
// Storage access is wrapped in try/catch: it can throw in private windows.

import { APP_URL } from "@/lib/classup";

const KEY = "cu_utm";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const DEFAULT_CAMPAIGN = "holiday-2026";

function readStored(): Record<string, string> {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writeStored(value: Record<string, string>) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable: attribution falls back to the default tag */
  }
}

/** Capture inbound utm_* parameters once per session (first touch wins). */
export function captureInboundUtm() {
  if (Object.keys(readStored()).length > 0) return;
  const found: Record<string, string> = {};
  const search = new URLSearchParams(window.location.search);
  for (const name of PARAMS) {
    const value = search.get(name);
    if (value) found[name] = value.slice(0, 100);
  }
  if (Object.keys(found).length > 0) writeStored(found);
}

/** Return `href` with attribution parameters added, if it points at the app. */
export function withAttribution(href: string, pagePath: string): string {
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return href;
  }
  if (url.origin !== new URL(APP_URL).origin) return href;

  const stored = readStored();
  const tags: Record<string, string> =
    Object.keys(stored).length > 0
      ? stored
      : {
          utm_source: "classup-website",
          utm_medium: "cta",
          utm_campaign: DEFAULT_CAMPAIGN,
          utm_content: pagePath === "/" ? "home" : pagePath.replace(/^\/|\/$/g, "").slice(0, 80),
        };

  for (const [name, value] of Object.entries(tags)) {
    if (!url.searchParams.has(name)) url.searchParams.set(name, value);
  }
  return url.toString();
}

/** Rewrite app links at click time so tagging never affects prerendered HTML or SEO. */
export function initAttribution() {
  captureInboundUtm();
  const rewrite = (event: Event) => {
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    const next = withAttribution(anchor.href, window.location.pathname);
    if (next !== anchor.href) anchor.href = next;
  };
  // pointerdown/focus cover mouse, touch and keyboard before navigation; click is the backstop.
  document.addEventListener("pointerdown", rewrite, true);
  document.addEventListener("focusin", rewrite, true);
  document.addEventListener("click", rewrite, true);
}
