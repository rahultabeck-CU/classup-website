import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEO } from "@/components/SEO";
import {
  FREE_TEST_URL,
  FaqItem,
  FaqList,
  SampleResult,
  WaysToGetTests,
  faqSchema,
} from "@/components/practice/PracticeTestParts";
import { TryQuestion } from "@/components/practice/TryQuestion";
import { tidy } from "@/lib/tidyText";

// /naplan-year-5-practice-tests and /naplan-year-7-practice-tests: ClassUp's tests for one year first,
// then the free official options. Test shapes match lib/mock/blueprint.ts in the app and
// /naplan-practice-tests. Facts about NAPLAN are from nap.edu.au and ACARA, checked 12 December 2026.

const DEMO_URL = "https://www.nap.edu.au/naplan/public-demonstration-site";
const PAST_PAPERS_URL = "https://www.acara.edu.au/assessment/naplan/naplan-2012-2016-test-papers";
const DATES_URL = "https://nap.edu.au/naplan/key-dates";

const WRAP: React.CSSProperties = { maxWidth: "1140px", margin: "0 auto" };
const PAD: React.CSSProperties = { padding: "clamp(40px, 6cqi, 84px) clamp(20px, 5cqi, 70px)" };
const LEAD: React.CSSProperties = { margin: "0 0 34px", fontSize: "18px", color: "#444444", maxWidth: "38em" };
const LINK: React.CSSProperties = { color: "#534AB7", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 };

type Test = { name: string; img: string; alt: string; full: string; short: string; note: string };

type Cfg = {
  year: 5 | 7;
  path: string;
  title: string;
  description: string;
  tests: Test[];
  calculator: FaqItem;
  resultNote: string;
  other: 5 | 7;
};

const conventions: Test = {
  name: "Language Conventions",
  img: "/images/practice-tests/spelling-phone.webp",
  alt: "A ClassUp spelling question: play the word, then type it",
  full: "52 questions, 45 minutes",
  short: "26 questions, 23 minutes",
  note: "Starts with 16 words your child hears and types. Then spelling mistakes, grammar and punctuation.",
};

const CONFIGS: Record<5 | 7, Cfg> = {
  5: {
    year: 5,
    path: "/naplan-year-5-practice-tests",
    title: "Year 5 NAPLAN Practice Tests: First Full Test Free | ClassUp",
    description:
      "Timed Year 5 NAPLAN-style practice tests online in numeracy, reading and language conventions. First full test free, with every mistake explained. Then $29 once.",
    tests: [
      {
        name: "Numeracy",
        img: "/images/practice-tests/numeracy-phone.webp",
        alt: "A ClassUp Year 5 numeracy question with a clock and four answers",
        full: "42 questions, 50 minutes",
        short: "21 questions, 25 minutes",
        note: "Multiple choice and typed answers. No calculator, the same as NAPLAN in Year 5.",
      },
      {
        name: "Reading",
        img: "/images/practice-tests/reading-phone-top.webp",
        alt: "A ClassUp reading test with a story to read and a clock",
        full: "Up to 39 questions, 50 minutes",
        short: "Up to 20 questions, 25 minutes",
        note: "Stories, articles, poems and arguments, with the text beside the questions on a laptop or iPad.",
      },
      conventions,
    ],
    calculator: {
      q: "Is a calculator allowed in Year 5 NAPLAN numeracy?",
      a: "No. Year 5 numeracy has no calculator, and neither do our Year 5 tests.",
    },
    resultNote: "Sample result from a Year 5 reading test.",
    other: 7,
  },
  7: {
    year: 7,
    path: "/naplan-year-7-practice-tests",
    title: "Year 7 NAPLAN Practice Tests: First Full Test Free | ClassUp",
    description:
      "Timed Year 7 NAPLAN-style practice tests online in numeracy, reading and language conventions. First full test free, with every mistake explained. Then $29 once.",
    tests: [
      {
        name: "Numeracy",
        img: "/images/practice-tests/calculator-phone.webp",
        alt: "A ClassUp Year 7 numeracy question with the on-screen calculator open",
        full: "48 questions, 65 minutes",
        short: "24 questions, 33 minutes",
        note: "The first 8 questions are done without a calculator. Then one appears on screen.",
      },
      {
        name: "Reading",
        img: "/images/practice-tests/reading-phone-top.webp",
        alt: "A ClassUp reading test with a story to read and a clock",
        full: "Up to 48 questions, 65 minutes",
        short: "Up to 24 questions, 33 minutes",
        note: "Stories, articles, poems and arguments, with the text beside the questions on a laptop or iPad.",
      },
      conventions,
    ],
    calculator: {
      q: "Is a calculator allowed in Year 7 NAPLAN numeracy?",
      a: "Partly. Year 7 numeracy starts with a section done without a calculator. An online calculator is available after that. Our Year 7 tests work the same way.",
    },
    resultNote: "Sample result from a Year 5 reading test. Year 7 results look the same.",
    other: 5,
  },
};

const faqFor = (c: Cfg): FaqItem[] => [
  {
    q: `Is there a free Year ${c.year} NAPLAN practice test?`,
    a: `Yes. Your child's first full ClassUp test is free, in the subject they choose, with no card. The official free options are the public demonstration site at nap.edu.au and ACARA's 2012 to 2016 past papers.`,
  },
  {
    q: "What does the $29 Practice Test Pass include?",
    a: "Up to 12 practice tests a week, 4 in each subject, for one child until 22 March 2027. You get a result after each test, with every mistake explained. It is paid once and does not renew. It is opening soon: email rahul@classup.com.au if you want it now.",
  },
  {
    q: "Can we get a refund?",
    a: "Yes. Ask within 30 days of buying the pass, and before NAPLAN starts on 10 March 2027, and we refund the $29.",
  },
  c.calculator,
  {
    q: `Do Year ${c.year} students need to study for NAPLAN?`,
    a: "ACARA says students are not expected to study for NAPLAN. A practice test makes the clock and the screen familiar, and shows you what to work on. One calm test at a time is plenty.",
  },
  {
    q: "When is NAPLAN 2027?",
    a: "From 10 to 22 March 2027. Your school chooses the days and will share its timetable.",
  },
];

const checksFor = (c: Cfg): [string, string][] => [
  [
    "Does it explain every mistake?",
    "Yes. You see your child's answer, the right one, how to work it out and where children often slip.",
  ],
  [
    "Does it show which skills need work, not only a score?",
    "Yes. Each result names up to three skills to work on next.",
  ],
  [`Is it made for Year ${c.year}?`, `Yes. The questions are matched to Year ${c.year} in the Australian Curriculum.`],
  [
    "What does it ask for before you can start?",
    "Your email, and your child's first name or nickname and year. No card for the free test.",
  ],
  ["Does it promise a better NAPLAN result?", "No, and we would be wary of anyone who does."],
  [
    "Is it just like the real test?",
    "Not fully. Ours are timed and set out for the screen, but the questions don't adjust to your child's answers, there are no pictures or diagrams, and there is no writing test yet.",
  ],
];

function schemaFor(c: Cfg) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "NAPLAN practice tests",
          item: "https://www.classup.com.au/naplan-practice-tests",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `Year ${c.year} NAPLAN practice tests`,
          item: `https://www.classup.com.au${c.path}`,
        },
      ],
    },
    faqSchema(faqFor(c)),
  ];
}

function YearPage({ c }: { c: Cfg }) {
  const guide = `/naplan-year-${c.year}`;
  return tidy(
    <PageLayout showStickyCTA={false} cta={{ href: FREE_TEST_URL, label: "Take a free test" }}>
      <SEO title={c.title} description={c.description} canonicalPath={c.path} schemaMarkup={schemaFor(c)} />
      <div className="pt-page">
        <section style={{ padding: "clamp(28px, 4.4cqi, 64px) clamp(20px, 5cqi, 70px) clamp(44px, 6cqi, 84px)" }}>
          <div className="py-hero">
            <div>
              <h1>
                Year {c.year} NAPLAN practice tests. <em>First full test free.</em>
              </h1>
              <p style={{ margin: "20px 0 26px", fontSize: "19px", color: "#444444", maxWidth: "31em" }}>
                NAPLAN starts on 10 March. Your child sits a timed test at home, and you see where they stand as soon as
                they hand it in.
              </p>
              <a href={FREE_TEST_URL} className="py-btn">
                Take a free test
              </a>
              <p style={{ margin: "16px 0 0", fontSize: "15px", color: "#555555", maxWidth: "34em" }}>
                No card. After that, the $29 pass (opening soon) gives up to 12 tests a week until 22 March 2027. Refund
                if you ask within 30 days and before 10 March.
              </p>
            </div>
            <TryQuestion year={c.year} />
          </div>
        </section>

        <section style={{ ...PAD, background: "#FFFFFF" }}>
          <div style={WRAP}>
            <h2 className="py-h2">What's in a Year {c.year} test</h2>
            <p style={LEAD}>
              Three subjects. Sit a full test for the whole experience, or a short one on a busy night. Pause any time.
            </p>
            <div className="py-tests">
              {c.tests.map(t => (
                <article key={t.name} className="py-test">
                  <img src={t.img} alt={t.alt} width={560} height={919} loading="lazy" decoding="async" />
                  <div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "21px", fontWeight: 800 }}>{t.name}</h3>
                    <p style={{ margin: 0, fontWeight: 700 }}>{t.full}</p>
                    <p style={{ margin: "2px 0 12px", color: "#555555", fontSize: "15px" }}>Short test: {t.short}</p>
                    <p style={{ margin: 0, color: "#333333" }}>{t.note}</p>
                  </div>
                </article>
              ))}
            </div>
            <p style={{ margin: "22px 0 0", fontSize: "15px", color: "#555555" }}>
              ClassUp's own test screens, with sample questions. Best on a laptop or iPad.
            </p>
          </div>
        </section>

        <section style={PAD}>
          <div style={WRAP} className="py-result">
            <div>
              <h2 className="py-h2">Then you see where they stand.</h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", color: "#444444" }}>
                Where they were strong, where marks slipped away, how they used the time, and what to work on next. On
                your screen straight away, and in your inbox.
              </p>
              <p style={{ margin: "0 0 26px", fontSize: "18px", color: "#444444" }}>
                Your child never sees a level. They see what they got right and what to practise. The level is for you.
              </p>
              <a href={FREE_TEST_URL} className="py-btn">
                Take a free test
              </a>
            </div>
            <div>
              <SampleResult />
              <p style={{ margin: "14px 4px 0", fontSize: "14px", color: "#555555" }}>{c.resultNote}</p>
            </div>
          </div>
        </section>

        <section style={{ ...PAD, background: "#ECE8DC" }}>
          <div style={WRAP}>
            <h2 className="py-h2" style={{ marginBottom: "28px" }}>
              Start free. Pay once if you want more.
            </h2>
            <WaysToGetTests />
          </div>
        </section>

        <section style={PAD}>
          <div style={{ ...WRAP, maxWidth: "980px" }}>
            <h2 className="py-h2">Six questions to ask of any practice test</h2>
            <p style={LEAD}>Ask them of ours too. Here are our answers.</p>
            <dl className="py-checks">
              {checksFor(c).map(([q, a]) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section style={{ ...PAD, background: "#FFFFFF" }}>
          <div style={{ ...WRAP, maxWidth: "980px" }}>
            <h2 className="py-h2">The free official options</h2>
            <p style={LEAD}>Both are worth using, and they do different jobs.</p>
            <dl className="py-checks">
              <div>
                <dt>
                  <a href={DEMO_URL} style={LINK} target="_blank" rel="noopener noreferrer">
                    NAPLAN public demonstration site
                  </a>
                </dt>
                <dd>
                  The real online screen and question types, free, with no login. It doesn't mark your child or show you
                  the gaps. See{" "}
                  <Link href="/naplan-practice-test-demonstration-site" style={LINK}>
                    our guide to using it
                  </Link>
                  .
                </dd>
              </div>
              <div>
                <dt>
                  <a href={PAST_PAPERS_URL} style={LINK} target="_blank" rel="noopener noreferrer">
                    ACARA past papers, 2012 to 2016
                  </a>
                </dt>
                <dd>
                  Full tests with answers, free to download. They are on paper and older than today's online test, which
                  adjusts to your child's answers. ACARA hasn't released later tests.
                </dd>
              </div>
            </dl>
            <p style={{ margin: "26px 0 0", color: "#333333" }}>
              More for Year {c.year} families:{" "}
              <Link href={guide} style={LINK}>
                Year {c.year} NAPLAN guide
              </Link>
              ,{" "}
              <Link href="/how-to-prepare-for-naplan" style={LINK}>
                how to prepare
              </Link>
              ,{" "}
              <a href={DATES_URL} style={LINK} rel="noopener">
                official dates
              </a>{" "}
              and{" "}
              <Link href={`/naplan-year-${c.other}-practice-tests`} style={LINK}>
                Year {c.other} practice tests
              </Link>
              .
            </p>
          </div>
        </section>

        <section style={PAD}>
          <div style={{ ...WRAP, maxWidth: "860px" }}>
            <h2 className="py-h2" style={{ marginBottom: "24px" }}>
              Questions parents ask
            </h2>
            <FaqList items={faqFor(c)} />
            <p style={{ margin: "26px 0 0", fontSize: "15px", color: "#555555" }}>
              ClassUp's tests are our own. They are not official NAPLAN tests, and ClassUp is not affiliated with ACARA.
            </p>
          </div>
        </section>
      </div>
    </PageLayout>
  ) as React.ReactElement;
}

export function NaplanYear5PracticeTests() {
  return <YearPage c={CONFIGS[5]} />;
}

export function NaplanYear7PracticeTests() {
  return <YearPage c={CONFIGS[7]} />;
}
