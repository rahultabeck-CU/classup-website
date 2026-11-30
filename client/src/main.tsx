import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initBotId } from "botid/client/core";
import { initAttribution } from "@/lib/attribution";

// Pages are prerendered at build time for crawlers. Drop the prerendered head
// tags so React's own <title>/<meta> are the only ones once the app runs
// (otherwise the first page's title would stick after client navigation).
document.querySelectorAll("head [data-prerender]").forEach((el) => el.remove());

// Vercel BotID: attaches a bot-detection signal to Ask Luna requests, checked on the server.
initBotId({ protect: [{ path: "/api/ask-luna", method: "POST" }] });

// Tag links to the app with campaign parameters so sign-ups can be attributed.
initAttribution();

createRoot(document.getElementById("root")!).render(<App />);
