import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// /naplan-practice-test-demonstration-site
// Facts sourced from the official National Assessment Program page
// https://www.nap.edu.au/naplan/public-demonstration-site (checked 8 December 2026).

const OFFICIAL_URL = "https://www.nap.edu.au/naplan/public-demonstration-site";

const PAGE_FAQ = [
  {
    question: "What is the NAPLAN public demonstration site?",
    answer:
      "It is the official public site from the National Assessment Program. It shows the types of questions students will answer and the functions available in NAPLAN online tests. Students, parents, carers and schools can use it.",
  },
  {
    question: "Is the NAPLAN demonstration site free?",
    answer:
      "Yes. It is a public site, so you can open it from the National Assessment Program website without an account. Check the technical requirements on the site first.",
  },
  {
    question: "Is the NAPLAN demonstration site adaptive?",
    answer:
      "No. The demonstration tests are not tailored tests, although example branching messages are included. The real NAPLAN online tests are adaptive for most domains, so a child's actual test will differ from the demonstration.",
  },
  {
    question: "Does the demonstration site give answers?",
    answer:
      "No. Answers are not provided, and writing responses can't be retrieved. Once a child selects finish, or time runs out, the responses are submitted and can't be viewed. That is why it shows the format well but doesn't show a child where they went wrong.",
  },
  {
    question: "Which year levels are on the demonstration site?",
    answer:
      "Years 3, 5, 7 and 9, with reading, numeracy and conventions of language. Writing has a narrative and a persuasive task, but there is no Year 3 writing demonstration because Year 3 students sit the writing test on paper.",
  },
  {
    question: "Is a calculator available on the demonstration site?",
    answer:
      "The calculator, protractor and ruler appear at the top right of the screen only when they are allowed for that test. Year 3 numeracy has no tool questions, so the tools don't appear there.",
  },
  {
    question: "What should we do after trying the demonstration site?",
    answer:
      "Use it to get your child comfortable with the screen, the tools and the question types. Then find out which skills need work, rather than repeating the same demonstration. ClassUp's free diagnostic is built for that second step.",
  },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
      { "@type": "ListItem", position: 2, name: "NAPLAN", item: "https://www.classup.com.au/naplan" },
      {
        "@type": "ListItem",
        position: 3,
        name: "NAPLAN demonstration site guide",
        item: "https://www.classup.com.au/naplan-practice-test-demonstration-site",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PAGE_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

const H2: React.CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: "clamp(26px, 3.6vw, 40px)",
  fontWeight: 800,
  color: "#1A1A1A",
  lineHeight: 1.2,
  marginBottom: 16,
  maxWidth: 760,
};
const P: React.CSSProperties = { fontSize: 17, color: "#444", lineHeight: 1.75, maxWidth: 720, marginBottom: 18 };
const LINK: React.CSSProperties = { color: "#534AB7", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 2 };

const FACTS: { label: string; detail: string }[] = [
  { label: "Who it is for", detail: "Students, parents and carers, and schools." },
  { label: "Year levels", detail: "Years 3, 5, 7 and 9." },
  { label: "Tests", detail: "Reading, numeracy and conventions of language. Writing has a narrative and a persuasive task (no Year 3 writing demonstration, because Year 3 writes on paper)." },
  { label: "Adaptive?", detail: "No. The demonstration tests are not tailored tests. Example branching messages are included." },
  { label: "Tools", detail: "Calculator, protractor and ruler show at the top right only when allowed. Year 3 numeracy has no tool questions." },
  { label: "Audio", detail: "Audio items use different narrator voices. Conventions of language includes audio dictation questions." },
  { label: "Accessible versions", detail: "Visual alternatives, audio alternatives and colour-theme tests for all domains." },
  { label: "Limits", detail: "Answers aren't provided. Responses are submitted at finish or when time runs out, and can't be viewed afterwards." },
];

export default function NaplanDemonstrationSite() {
  return (
    <PageLayout>
      <SEO
        title="NAPLAN Demonstration Site: A Parent's Guide to the Official Practice Tests | ClassUp"
        description="What the official NAPLAN public demonstration site is, what it includes for Years 3, 5, 7 and 9, what it can't tell you, and what to do after your child has tried it."
        canonicalPath="/naplan-practice-test-demonstration-site"
        schemaMarkup={SCHEMA}
      />

      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 56px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="cu-eyebrow mb-4">NAPLAN PRACTICE</div>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(34px, 5vw, 54px)",
              fontWeight: 800,
              color: "#1A1A1A",
              lineHeight: 1.1,
              marginBottom: 20,
              maxWidth: 840,
            }}
          >
            The official NAPLAN demonstration site: what it is, and what it <em style={{ fontStyle: "italic", color: "#534AB7" }}>can't tell you</em>
          </h1>
          <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, maxWidth: 700, marginBottom: 12 }}>
            <strong>Short answer:</strong> the NAPLAN public demonstration site is the free, official site that shows the types of
            questions students will answer and the tools they will use in NAPLAN online. It's the best way to make the format
            familiar. It doesn't mark answers, so it can't show you where your child needs help.
          </p>
          <p style={{ fontSize: 14, color: "#6B675C", marginBottom: 24 }}>
            Details checked against the <a href={OFFICIAL_URL} style={LINK} rel="noopener">National Assessment Program page</a> on 8 December 2026.
          </p>
          <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            {CTA_LABEL} &#8594;
          </a>
        </div>
      </section>

      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>What the demonstration site includes</h2>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ textAlign: "left", padding: "14px 18px", color: "#534AB7", borderBottom: "2px solid #7F77DD", width: "24%" }}>Feature</th>
                  <th scope="col" style={{ textAlign: "left", padding: "14px 18px", color: "#534AB7", borderBottom: "2px solid #7F77DD" }}>What the official site says</th>
                </tr>
              </thead>
              <tbody>
                {FACTS.map((row, i) => (
                  <tr key={row.label} style={{ background: i % 2 === 0 ? "#FFF" : "#FAFAF8" }}>
                    <td style={{ padding: "14px 18px", fontWeight: 700, color: "#1A1A1A", borderBottom: "1px solid #E8E4D8", verticalAlign: "top" }}>{row.label}</td>
                    <td style={{ padding: "14px 18px", color: "#444", borderBottom: "1px solid #E8E4D8", verticalAlign: "top" }}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            To start, check the technical requirements on the site, choose a year level, pick a domain such as reading, then choose
            a standard or accessible alternative test.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>How to use it well with your child</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Sit beside them for the first go. The aim is familiarity with the screen, the tools and the way questions are asked, not a score.",
              "Try one domain at a time. A calm 20 minutes teaches more about the format than a rushed hour.",
              "Try the audio version of conventions of language if spelling by audio is new to your child.",
              "Don't repeat the same demonstration to \"improve\". It won't change. Move on to finding what your child actually finds hard.",
            ].map((item) => (
              <li key={item.slice(0, 24)} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#534AB7", fontWeight: 800, marginTop: 1 }}>•</span>
                <span style={{ fontSize: 16, color: "#444", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ background: "#F5F2EC", border: "1px solid #E8E4D8", borderRadius: 20, padding: "40px 44px", maxWidth: 860 }}>
            <h2 style={{ ...H2, marginBottom: 16 }}>What it can't tell you, and what to do next</h2>
            <p style={{ ...P, marginBottom: 16 }}>
              The demonstration site shows the format. It doesn't give answers, it isn't adaptive, and responses can't be reviewed once
              submitted. So after one go, you know your child can use the screen. You still don't know whether fractions, inference
              questions or punctuation are the real gap.
            </p>
            <p style={{ ...P, marginBottom: 24 }}>
              That is the job of ClassUp's free diagnostic: short, friendly questions across Numeracy, Reading and Language Conventions,
              then a plain-English report of strengths and gaps. Read <Link href="/how-it-works" style={LINK}>how it works</Link>, or see the
              year guides for <Link href="/naplan-year-5" style={LINK}>Year 5</Link> and <Link href="/naplan-year-7" style={LINK}>Year 7</Link>.
            </p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              {CTA_LABEL} &#8594;
            </a>
          </div>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={H2}>Frequently asked questions</h2>
          <div style={{ marginTop: 24 }}>
            <FAQAccordion items={PAGE_FAQ} defaultOpenIndexes={[0, 2]} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
