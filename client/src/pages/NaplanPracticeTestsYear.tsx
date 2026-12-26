import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// /naplan-year-5-practice-tests and /naplan-year-7-practice-tests
// Facts sourced from nap.edu.au (public demonstration site, tailored tests, key dates) and ACARA past papers page,
// checked 12 December 2026. No question counts or timings are stated because they were not verified.

const DEMO_URL = "https://www.nap.edu.au/naplan/public-demonstration-site";
const PAST_PAPERS_URL = "https://www.acara.edu.au/assessment/naplan/naplan-2012-2016-test-papers";
const DATES_URL = "https://nap.edu.au/naplan/key-dates";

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


type Cfg = {
  year: 5 | 7;
  path: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  yearFacts: { what: string; detail: string }[];
  faq: { question: string; answer: string }[];
  otherYear: { label: string; href: string };
  hub: { label: string; href: string };
};

const COMMON_FAQ_Q = (y: number) => ({
  free: {
    question: `Is there free Year ${y} NAPLAN practice?`,
    answer:
      "Yes. The NAP public demonstration site lets your child try the real online test interface for free, and ACARA publishes its 2012 to 2016 past papers with answers. The past papers are paper-based and pre-date the current online, tailored test, so they suit content review more than a test-day simulation.",
  },
  study: {
    question: `Do Year ${y} students need to study for NAPLAN?`,
    answer:
      "ACARA says students are not expected to study for NAPLAN. A calm look at the demonstration site and a check for genuine skill gaps are plenty.",
  },
  when: {
    question: "When is NAPLAN 2027?",
    answer: "The 2027 test window is 10 to 22 March. Your school chooses the exact days within that window and will share its timetable.",
  },
});

const CONFIGS: Record<5 | 7, Cfg> = {
  5: {
    year: 5,
    path: "/naplan-year-5-practice-tests",
    title: "Year 5 NAPLAN Practice Tests: Free Official Options and What to Look For | ClassUp",
    description:
      "Year 5 NAPLAN practice tests: the free official options (demonstration site and ACARA past papers), what each is good for, and how to check any practice test is worth your child's time.",
    h1: "Year 5 NAPLAN practice tests: what's free, what's useful",
    lead:
      "There are two genuinely free official options for Year 5, and a lot of material that looks like practice but isn't much help. Here is what each one is good for, and what to ask of any practice test before your child spends time on it.",
    yearFacts: [
      { what: "Format", detail: "Online and tailored (adaptive): the questions adjust to how your child is answering." },
      { what: "Numeracy tools", detail: "Year 5 numeracy has no calculator." },
      { what: "Test areas", detail: "Reading, writing, conventions of language (spelling, grammar, punctuation) and numeracy." },
      { what: "2027 window", detail: "10 to 22 March. The school chooses the days." },
    ],
    faq: [
      COMMON_FAQ_Q(5).free,
      COMMON_FAQ_Q(5).study,
      {
        question: "Is a calculator allowed in Year 5 NAPLAN numeracy?",
        answer: "No. Year 5 numeracy has no calculator.",
      },
      COMMON_FAQ_Q(5).when,
      {
        question: "Does ClassUp have Year 5 practice tests?",
        answer:
          "Yes. ClassUp has its own timed Year 5 practice tests in numeracy, reading and language conventions. They are not official NAPLAN tests and they don't adjust as your child answers. Families in the free holiday program get 1 a week in each subject, and every other child's first full test is free. There is no writing test yet.",
      },
    ],
    otherYear: { label: "Year 7 NAPLAN practice tests", href: "/naplan-year-7-practice-tests" },
    hub: { label: "Year 5 NAPLAN guide", href: "/naplan-year-5" },
  },
  7: {
    year: 7,
    path: "/naplan-year-7-practice-tests",
    title: "Year 7 NAPLAN Practice Tests: Free Official Options and What to Look For | ClassUp",
    description:
      "Year 7 NAPLAN practice tests: the free official options (demonstration site and ACARA past papers), the non-calculator then calculator numeracy sections, and how to judge any practice test.",
    h1: "Year 7 NAPLAN practice tests: what's free, what's useful",
    lead:
      "Year 7 families often start in a new school and feel the pressure a little more. The free official options are the same as for other years, and there is one Year 7 detail worth knowing about the numeracy test. Here is what to use, and how to judge anything else.",
    yearFacts: [
      { what: "Format", detail: "Online and tailored (adaptive): the questions adjust to how your child is answering." },
      {
        what: "Numeracy tools",
        detail: "Year 7 numeracy has two sections: non-calculator first, then an on-screen calculator becomes available.",
      },
      { what: "Test areas", detail: "Reading, writing, conventions of language (spelling, grammar, punctuation) and numeracy." },
      { what: "2027 window", detail: "10 to 22 March. The school chooses the days." },
    ],
    faq: [
      COMMON_FAQ_Q(7).free,
      COMMON_FAQ_Q(7).study,
      {
        question: "Is a calculator allowed in Year 7 NAPLAN numeracy?",
        answer:
          "Partly. Year 7 numeracy has a non-calculator section and a calculator section. The online calculator becomes available after the non-calculator section is finished.",
      },
      COMMON_FAQ_Q(7).when,
      {
        question: "Does ClassUp have Year 7 practice tests?",
        answer:
          "Yes. ClassUp has its own timed Year 7 practice tests in numeracy, reading and language conventions. They are not official NAPLAN tests and they don't adjust as your child answers. Families in the free holiday program get 1 a week in each subject, and every other child's first full test is free. There is no writing test yet.",
      },
    ],
    otherYear: { label: "Year 5 NAPLAN practice tests", href: "/naplan-year-5-practice-tests" },
    hub: { label: "Year 7 NAPLAN guide", href: "/naplan-year-7" },
  },
};

const OPTIONS: { name: string; link: string; good: string; limit: string }[] = [
  {
    name: "NAP public demonstration site",
    link: DEMO_URL,
    good: "The real online interface and question types, free, no login. Best for familiarity with the screen and the tools.",
    limit: "It doesn't mark your child or tell you where the gaps are. It is a walk-through, not an assessment.",
  },
  {
    name: "ACARA 2012 to 2016 past papers",
    link: PAST_PAPERS_URL,
    good: "Full tests with answers, free to download. Useful for reviewing content and spotting weak areas.",
    limit: "Paper-based and older than the current tailored online test. ACARA doesn't release later tests.",
  },
];

const CHECKS = [
  "Does every question explain the method, and why the wrong options are wrong?",
  "Does it show which skills are weak, rather than only a score?",
  "Is it pitched at your child's year level?",
  "What does it ask for in return: an email, or a card number?",
  "Does it promise a score or level? An honest provider can't.",
];

function makeSchema(c: Cfg) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
        { "@type": "ListItem", position: 2, name: "NAPLAN", item: "https://www.classup.com.au/naplan" },
        { "@type": "ListItem", position: 3, name: c.h1, item: `https://www.classup.com.au${c.path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    },
  ];
}

function PracticeTestsPage({ c }: { c: Cfg }) {
  return (
    <PageLayout>
      <SEO title={c.title} description={c.description} canonicalPath={c.path} schemaMarkup={makeSchema(c)} />

      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 56px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="cu-eyebrow mb-4">YEAR {c.year} NAPLAN</div>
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
            {c.h1}
          </h1>
          <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, maxWidth: 700, marginBottom: 12 }}>{c.lead}</p>
          <p style={{ fontSize: 14, color: "#6B675C", marginBottom: 24 }}>Checked against the official pages on 12 December 2026.</p>
          <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            {CTA_LABEL} &#8594;
          </a>
        </div>
      </section>

      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Year {c.year} NAPLAN at a glance</h2>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ ...TH, width: "30%" }}>Topic</th>
                  <th scope="col" style={TH}>Year {c.year}</th>
                </tr>
              </thead>
              <tbody>
                {c.yearFacts.map((row) => (
                  <tr key={row.what}>
                    <td style={{ ...TD, fontWeight: 700, color: "#1A1A1A" }}>{row.what}</td>
                    <td style={TD}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            For how the tailored test works, see our guide to{" "}
            <Link href="/blog/how-naplan-online-adaptive-testing-works" style={LINK}>NAPLAN online adaptive testing</Link>.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>The two free official options</h2>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ ...TH, width: "26%" }}>Resource</th>
                  <th scope="col" style={TH}>Good for</th>
                  <th scope="col" style={TH}>Limit</th>
                </tr>
              </thead>
              <tbody>
                {OPTIONS.map((o) => (
                  <tr key={o.name}>
                    <td style={{ ...TD, fontWeight: 700, color: "#1A1A1A" }}>
                      <a href={o.link} style={LINK} target="_blank" rel="noopener noreferrer">{o.name}</a>
                    </td>
                    <td style={TD}>{o.good}</td>
                    <td style={TD}>{o.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            ACARA says students are not expected to study for NAPLAN, so treat practice as familiarity and gap-finding, not cramming.
            More in our guide to{" "}
            <Link href="/how-to-prepare-for-naplan" style={LINK}>how to prepare for NAPLAN, honestly</Link> and our{" "}
            <Link href="/blog/free-naplan-practice" style={LINK}>free NAPLAN practice guide</Link>.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Five checks for any other practice test</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {CHECKS.map((item) => (
              <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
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
            <h2 style={{ ...H2, marginBottom: 16 }}>Where ClassUp fits</h2>
            <p style={{ ...P, marginBottom: 16 }}>
              ClassUp's free diagnostic is for the "find the real gaps" step. It covers Year {c.year} numeracy, reading and language
              conventions and gives you a plain-English report of strengths and gaps. It is not an official NAPLAN test and
              doesn't copy the real tailored test. It doesn't cover writing yet, and we don't promise scores or levels.
            </p>
            <p style={{ ...P, marginBottom: 24 }}>
              See the <Link href={c.hub.href} style={LINK}>{c.hub.label}</Link>, the{" "}
              <Link href={c.otherYear.href} style={LINK}>{c.otherYear.label}</Link>, or the{" "}
              <a href={DATES_URL} style={LINK} rel="noopener">official key dates</a>.
            </p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              {CTA_LABEL} &#8594;
            </a>
            <Link href="/naplan-practice-tests" style={{ display: "block", margin: "28px 0 0", maxWidth: 620 }}>
              <img
                src="/images/practice-tests/reading-laptop.webp"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                alt="ClassUp Reading practice test screen with a clock, a story and a question beside it"
                style={{ display: "block", width: "100%", height: "auto", borderRadius: 14, border: "1px solid #D9D4C5" }}
              />
            </Link>
            <p style={{ ...P, margin: "16px 0 0" }}>
              Want your child to try the clock? See{" "}
              <Link href="/naplan-practice-tests" style={LINK}>what a ClassUp practice test looks like</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={H2}>Frequently asked questions</h2>
          <div style={{ marginTop: 24 }}>
            <FAQAccordion items={c.faq} defaultOpenIndexes={[0]} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export function NaplanYear5PracticeTests() {
  return <PracticeTestsPage c={CONFIGS[5]} />;
}

export function NaplanYear7PracticeTests() {
  return <PracticeTestsPage c={CONFIGS[7]} />;
}
