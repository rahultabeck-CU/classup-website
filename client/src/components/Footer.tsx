import React from "react";
import { Link } from "wouter";
import { DIAGNOSTIC_URL, CLASSUP_VERSION } from "@/lib/classup";

export function Footer() {
  return (
    <footer
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E8E4D8",
        padding: "48px 0 32px",
        marginTop: 0,
      }}
    >
      <div className="container" style={{ maxWidth: 1100 }}>
        {/* Footer grid — 5 cols desktop, 2 cols mobile */}
        <div className="footer-grid" style={{ marginBottom: 40 }}>
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: "#1A1A1A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 800, color: "#7F77DD" }}>C</span>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 800, color: "#1A1A1A" }}>ClassUp</span>
            </div>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, marginBottom: 8 }}>
              NAPLAN prep that tells you the truth.
            </p>
            <p style={{ fontSize: 12, color: "#888", margin: 0 }}>
              Built in Melbourne by Australian parents.
            </p>
            <span
              style={{
                display: "inline-block",
                marginTop: 12,
                background: "#EEEDFE",
                color: "#534AB7",
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 999,
                padding: "5px 14px",
              }}
            >
              ClassUp {CLASSUP_VERSION}
            </span>
          </div>

          {/* NAPLAN */}
          <div>
            <div className="cu-eyebrow mb-3">NAPLAN</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link href="/naplan" style={linkStyle}>NAPLAN Overview</Link>
              <Link href="/naplan-year-5" style={linkStyle}>Year 5</Link>
              <Link href="/naplan-year-7" style={linkStyle}>Year 7</Link>
              <Link href="/naplan-year-5-numeracy" style={linkStyle}>Numeracy</Link>
              <Link href="/naplan-year-5-reading" style={linkStyle}>Reading</Link>
              <Link href="/naplan-year-5-language-conventions" style={linkStyle}>Language Conventions</Link>
              <Link href="/naplan/proficiency-levels-explained" style={linkStyle}>Proficiency Levels</Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <div className="cu-eyebrow mb-3">PRODUCT</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link href="/coaches" style={linkStyle}>Meet the Coaches</Link>
              <Link href="/try-the-coach" style={linkStyle}>Try the voice coach</Link>
              <Link href="/how-it-works" style={linkStyle}>How It Works</Link>
              <Link href="/methodology" style={linkStyle}>Methodology</Link>
              <Link href="/pricing" style={linkStyle}>Pricing</Link>
              <a href={DIAGNOSTIC_URL} style={linkStyle}>Free Diagnostic</a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <div className="cu-eyebrow mb-3">RESOURCES</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link href="/naplan-year-5" style={linkStyle}>Year 5 NAPLAN Hub</Link>
              <Link href="/naplan-year-7" style={linkStyle}>Year 7 NAPLAN Hub</Link>
              <Link href="/naplan-year-5" style={linkStyle}>Year 5 Test Guide</Link>
              <Link href="/naplan-year-7" style={linkStyle}>Year 7 Test Guide</Link>
              <Link href="/naplan/proficiency-levels-explained" style={linkStyle}>Proficiency Levels</Link>
              <Link href="/resources" style={linkStyle}>All Resources</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <div className="cu-eyebrow mb-3">COMPANY</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link href="/about" style={linkStyle}>About</Link>
              <Link href="/blog" style={linkStyle}>Blog</Link>
              <Link href="/roadmap" style={linkStyle}>Roadmap</Link>
              <Link href="/resources" style={linkStyle}>Resources</Link>
              <Link href="/contact" style={linkStyle}>Contact</Link>
              <Link href="/privacy" style={linkStyle}>Privacy Policy</Link>
              <Link href="/holiday-terms" style={linkStyle}>Holiday Program Terms</Link>
              <Link href="/terms" style={linkStyle}>Terms of Service</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p style={{ fontSize: 12, color: "#888", margin: 0 }}>
            © {new Date().getFullYear()} DIVTAB Holdings Pty Ltd · Melbourne, Victoria, Australia
          </p>
          <div style={{ display: "flex", gap: 16, flexShrink: 0 }}>
            <Link href="/privacy" style={{ fontSize: 12, color: "#888", textDecoration: "none" }}>Privacy</Link>
            <Link href="/holiday-terms" style={{ fontSize: 12, color: "#888", textDecoration: "none" }}>Holiday Terms</Link>
            <Link href="/terms" style={{ fontSize: 12, color: "#888", textDecoration: "none" }}>Terms</Link>
            <Link href="/contact" style={{ fontSize: 12, color: "#888", textDecoration: "none" }}>Contact</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr 1fr;
          gap: 32px;
        }
        .footer-bottom {
          border-top: 1px solid #E8E4D8;
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }
        @media (max-width: 767px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px 20px;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
        }
      `}</style>
    </footer>
  );
}

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: "#444",
  textDecoration: "none",
  fontWeight: 500,
  lineHeight: 1.6,
  display: "block",
};
