// Build-time prerender entry. Renders one route to static HTML so crawlers
// that do not run JavaScript (AI search bots included) see the real page.
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(url: string) {
  const helmetContext: { helmet?: any } = {};
  const html = renderToString(<App ssrPath={url} helmetContext={helmetContext} />);
  return { html, helmet: helmetContext.helmet };
}
