import React, { useLayoutEffect, useRef } from "react";
import { keepTogether } from "@/lib/keepTogether";
import { FoundersBanner, TopNav } from "./Nav";
import { Footer } from "./Footer";
import { AskLunaButton, StickyCTA } from "./ClassUpUI";

interface PageLayoutProps {
  children: React.ReactNode;
  showStickyCTA?: boolean;
  showAskLuna?: boolean;
  /** One action per page: replaces the diagnostic button in the top bar and menu. */
  cta?: { href: string; label: string };
}

export function PageLayout({
  children,
  showStickyCTA = true,
  showAskLuna = true,
  cta,
}: PageLayoutProps) {
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => (page.current ? keepTogether(page.current) : undefined), []);

  return (
    <div ref={page} style={{ minHeight: "100vh", background: "#F5F2EC" }}>
      <FoundersBanner cta={cta} />
      <TopNav cta={cta} />
      <main>{children}</main>
      <Footer />
      {showStickyCTA && <StickyCTA />}
      {showAskLuna && <AskLunaButton />}
    </div>
  );
}
