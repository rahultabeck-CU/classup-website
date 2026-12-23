import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import {
  CTA_LABEL,
  DIAGNOSTIC_URL,
  HOLIDAY_PROGRAM_END,
  PASS_END,
  PASS_PRICE,
  PASS_REFUND_BY,
  TESTS_PER_WEEK,
} from "@/lib/classup";
import { SEO } from "@/components/SEO";

// /naplan-practice-tests: ClassUp's own practice tests and the Practice Test Pass.
// Test shapes match apps/web/lib/mock/blueprint.ts in the app. Offer wording matches
// apps/web/lib/mock/pass-copy.ts and the app knowledge base: change them together.

const PATH = "/naplan-practice-tests";
const TITLE = "NAPLAN Practice Tests Online for Years 5 and 7 | ClassUp";
const DESCRIPTION = `Timed NAPLAN-style practice tests for Years 5 and 7 in numeracy, reading and language conventions. First full test free, then $${PASS_PRICE} once until ${PASS_END}.`;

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
const TH: React.CSSProperties = { textAlign: "left", padding: "14px 18px", color: "#534AB7", borderBottom: "2px solid #7F77DD" };
const TD: React.CSSProperties = { padding: "14px 18px", color: "#444", borderBottom: "1px solid #E8E4D8", verticalAlign: "top" };

const SHAPES = [
  { subject: "Numeracy", y5: "42 questions, 50 minutes", y7: "48 questions, 65 minutes. The first 8 are done without a calculator." },
  { subject: "Reading", y5: "Up to 39 questions, 50 minutes", y7: "Up to 48 questions, 65 minutes" },
  {
    subject: "Language Conventions",
    y5: "52 questions, 45 minutes. Starts with spelling words your child hears and types.",
    y7: "52 questions, 45 minutes. Starts with spelling words your child hears and types.",
  },
];

const RESULT = [
  { title: "A level with a range", text: "One test is a snapshot. A full test gives a score out of 100 and the range it could reasonably sit in, on four ClassUp levels from Needs support to Ahead." },
  { title: "Where the marks went", text: "You see each area of the subject, the strongest one, and the one with the most room to grow." },
  { title: "How they used the time", text: "Did the clock run out? Were questions left blank? Did a few take over three minutes? You will know." },
  { title: "No level for your child to worry about", text: "Your child sees what they got right in each area and what to practise next. The level is for you." },
];

const WAYS = [
  { name: "Try one", price: "Free", detail: "Every child's first full test, in the subject you choose." },
  {
    name: "Practice Test Pass",
    price: `$${PASS_PRICE} once`,
    detail: `Up to ${TESTS_PER_WEEK} tests a week in each subject for one child, until ${PASS_END}. It does not renew.`,
  },
  {
    name: "ClassUp plan",
    price: "$59 a month",
    detail: `Up to ${TESTS_PER_WEEK} tests a week in each subject, plus daily practice, Luna or Leo, and weekly parent updates. Each extra child is $49.`,
  },
];

const FAQ = [
  {
    question: "Are these official NAPLAN tests?",
    answer:
      "No. They are ClassUp's own tests, set out like the online NAPLAN test. ClassUp is not affiliated with ACARA. The official free option is the public demonstration site at nap.edu.au, and it is a good place to see the real screen.",
  },
  {
    question: "How are they different from the real test?",
    answer:
      "The real test adjusts to your child's answers as they go. Ours does not. Our questions are text only, while NAPLAN also uses pictures and diagrams. There is no writing test yet.",
  },
  {
    question: "Is the first practice test free?",
    answer: "Yes. Every child's first full test is free, in Numeracy, Reading or Language Conventions.",
  },
  {
    question: `What do I get for $${PASS_PRICE}?`,
    answer: `Up to ${TESTS_PER_WEEK} practice tests a week in each subject for one child, full or short, until ${PASS_END}. You pay once. It does not renew. Daily practice and the coach are not part of the pass.`,
  },
  {
    question: "Are practice tests part of the holiday program?",
    answer: `Yes. Families in the free holiday program get 1 practice test a week in each subject until ${HOLIDAY_PROGRAM_END}.`,
  },
  {
    question: "Can we move from the pass to the full plan?",
    answer: `Yes, at any time. The $${PASS_PRICE} comes off your first month.`,
  },
  {
    question: "What if the pass isn't right for us?",
    answer: `Ask us within 30 days of buying it, and before NAPLAN starts on ${PASS_REFUND_BY}, and we will refund the $${PASS_PRICE}.`,
  },
  {
    question: "Does my child have to finish in one go?",
    answer:
      "No. The clock only runs while the test is on screen, so a test can be paused and finished later. There is also a short test of about half the questions in half the time. Either one counts as one of the week's tests.",
  },
  {
    question: "Will practice tests raise my child's NAPLAN result?",
    answer:
      "We don't promise that. They make the timing and the format familiar, and they show you what to work on. ACARA says students are not expected to study for NAPLAN, so one calm test at a time is plenty.",
  },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
      { "@type": "ListItem", position: 2, name: "NAPLAN practice tests", item: `https://www.classup.com.au${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "ClassUp Practice Test Pass",
    description: `Up to ${TESTS_PER_WEEK} NAPLAN-style practice tests a week in each subject for one Year 5 or Year 7 child, until ${PASS_END}.`,
    brand: { "@type": "Brand", name: "ClassUp" },
    offers: {
      "@type": "Offer",
      price: String(PASS_PRICE),
      priceCurrency: "AUD",
      url: `https://www.classup.com.au${PATH}`,
      availability: "https://schema.org/InStock",
      priceValidUntil: "2027-03-22",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  },
];

export default function NaplanPracticeTests() {
  return (
    <PageLayout>
      <SEO title={TITLE} description={DESCRIPTION} canonicalPath={PATH} schemaMarkup={SCHEMA} />

      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 56px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="cu-eyebrow mb-4">YEAR 5 AND YEAR 7 PRACTICE TESTS</div>
          <h1 className="cu-h1 mb-4" style={{ maxWidth: 840 }}>
            Sit the test at the kitchen table first.
          </h1>
          <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, maxWidth: 700, marginBottom: 24 }}>
            Timed NAPLAN-style practice tests in numeracy, reading, and spelling, grammar and punctuation. Your child gets used to
            the clock and the screen. You get an honest result the moment they hand it in.
          </p>
          <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            Try a full test free &#8594;
          </a>
          <p style={{ fontSize: 14, color: "#5B5B5B", marginTop: 14 }}>
            Create an account, add your child, then choose Practice tests. No card needed.
          </p>
        </div>
      </section>

      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Set out like the online test</h2>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 900 }}>
            <table className="pt-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={TH}>Full test</th>
                  <th scope="col" style={TH}>Year 5</th>
                  <th scope="col" style={TH}>Year 7</th>
                </tr>
              </thead>
              <tbody>
                {SHAPES.map((s) => (
                  <tr key={s.subject}>
                    <th scope="row" style={{ ...TD, textAlign: "left", fontWeight: 700, color: "#1A1A1A" }}>{s.subject}</th>
                    <td style={TD}>{s.y5}</td>
                    <td style={TD}>{s.y7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            Short on time? A short test has about half the questions in half the time. Either way, the clock stops when the test is
            off screen.
          </p>
          <p style={P}>
            These are ClassUp's own tests, not official NAPLAN papers. The real test adjusts to your child's answers and uses
            pictures and diagrams. Ours has the same questions from start to finish, in text only.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>What you see afterwards</h2>
          <div className="pt-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 24 }}>
            {RESULT.map((r) => (
              <div key={r.title} className="cu-card-large" style={{ padding: "28px 30px" }}>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: "#1A1A1A", marginBottom: 8 }}>{r.title}</h3>
                <p style={{ fontSize: 16, color: "#444", lineHeight: 1.7, margin: 0 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Three ways to get practice tests</h2>
          <div className="pt-ways" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, margin: "24px 0" }}>
            {WAYS.map((w, i) => (
              <div key={w.name} className="cu-card-large" style={{ padding: "28px 26px", border: i === 1 ? "2px solid #7F77DD" : "1px solid #E8E4D8" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#534AB7", marginBottom: 8 }}>{w.name}</h3>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#1A1A1A", marginBottom: 10 }}>{w.price}</div>
                <p style={{ fontSize: 15, color: "#444", lineHeight: 1.7, margin: 0 }}>{w.detail}</p>
              </div>
            ))}
          </div>
          <p style={P}>
            In the free holiday program? You already get 1 test a week in each subject until {HOLIDAY_PROGRAM_END}. See{" "}
            <Link href="/pricing" style={LINK}>pricing</Link> for everything in the plan.
          </p>
          <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            {CTA_LABEL} &#8594;
          </a>
          <p style={{ fontSize: 14, color: "#5B5B5B", marginTop: 14 }}>
            Not sure where the gaps are? The free diagnostic finds them. A practice test shows how your child goes against the clock.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={H2}>Questions parents ask</h2>
          <div style={{ marginTop: 24 }}>
            <FAQAccordion items={FAQ} defaultOpenIndexes={[0, 1]} />
          </div>
          <p style={{ ...P, marginTop: 24 }}>
            Looking for the free official options? See our{" "}
            <Link href="/naplan-year-5-practice-tests" style={LINK}>Year 5 guide</Link> and{" "}
            <Link href="/naplan-year-7-practice-tests" style={LINK}>Year 7 guide</Link>.
          </p>
        </div>
      </section>
      <style>{`
        @media (max-width: 767px) {
          .pt-grid, .pt-ways { grid-template-columns: 1fr !important; }
          .pt-table { font-size: 13px !important; }
          .pt-table th, .pt-table td { padding: 10px 8px !important; }
        }
      `}</style>
    </PageLayout>
  );
}
