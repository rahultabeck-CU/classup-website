import React from "react";
import { PageLayout } from "@/components/PageLayout";
import { SEO } from "@/components/SEO";
import {
  FREE_TEST_URL,
  FaqList,
  SampleMistake,
  SampleResult,
  WaysToGetTests,
  faqSchema,
} from "@/components/practice/PracticeTestParts";
import { tidy } from "@/lib/tidyText";

// /naplan-practice-tests: ClassUp's practice tests, shown with the app's real test screens.
// Design approved by Rahul, 24 Dec 2026. Test shapes match apps/web/lib/mock/blueprint.ts in the app.

const PATH = "/naplan-practice-tests";
const TITLE = "NAPLAN Practice Tests Online for Years 5 and 7 | ClassUp";
const DESCRIPTION =
  "Timed NAPLAN-style practice tests for Years 5 and 7 in numeracy, reading and language conventions. First full test free, with every mistake explained.";

const SUBJECTS = [
  {
    name: "Numeracy",
    t5: "50 min",
    q5: "42 questions",
    t7: "65 min",
    q7: "48 questions",
    note: "Multiple choice and typed answers. In Year 7, the first 8 questions are done without a calculator, then one appears on screen. Year 5 has no calculator.",
    m5: "25 min",
    s5: "21 questions",
    m7: "33 min",
    s7: "24 questions",
  },
  {
    name: "Reading",
    t5: "50 min",
    q5: "Up to 39 questions",
    t7: "65 min",
    q7: "Up to 48 questions",
    note: "Stories, articles, poems and arguments, with the text beside the questions on a laptop or iPad.",
    m5: "25 min",
    s5: "Up to 20 questions",
    m7: "33 min",
    s7: "Up to 24 questions",
  },
  {
    name: "Language Conventions",
    t5: "45 min",
    q5: "52 questions",
    t7: "45 min",
    q7: "52 questions",
    note: "Starts with 16 words your child hears and types. Then spelling mistakes, grammar and punctuation.",
    m5: "23 min",
    s5: "26 questions",
    m7: "23 min",
    s7: "26 questions",
  },
];

const MAKERS = [
  {
    h: "Every question is checked",
    d: "For the right year level in the Australian Curriculum, one correct answer and clear wording. The answer is worked out again separately before the question goes into a test.",
  },
  {
    h: "No score promises",
    d: "We tell you what your child can do and what to work on. We won't tell you what NAPLAN will say.",
  },
  {
    h: "A first name is enough",
    d: "For your child, we ask for a first name or nickname and a year. Their test records are stored in Sydney.",
  },
  {
    h: "You can reach us",
    d: "ClassUp is run by DIVTAB Holdings Pty Ltd, ABN 12 695 810 934, in Melbourne. Write to rahul@classup.com.au.",
  },
];

const FAQ = (
  [
    [
      "How do we start?",
      "Tap Take a free test, create your account and add your child with a first name or nickname and their year. You land on the practice tests, ready to choose a subject.",
    ],
    [
      "Are these official NAPLAN tests?",
      "No. They are ClassUp’s own, and ClassUp is not affiliated with ACARA. The official free practice site is at nap.edu.au, and it is worth a visit. Four things differ from the real test. Ours do not adjust to your child’s answers as they go. Our questions are text only, while NAPLAN also uses pictures and diagrams. There is no writing test yet. And the result is a practice guide: it shows what to work on, and does not predict a NAPLAN result.",
    ],
    [
      "Do we see the right answers?",
      "Yes, once the test is handed in. You can open every question your child missed, with the answer they gave, the right answer, how to work it out and the mistake children often make. For a spelling word they heard, you see the right spelling and a common slip.",
    ],
    [
      "How many tests can my child take?",
      "In the free holiday program, 1 a week in each subject. With the Practice Test Pass or the ClassUp Coach Plan, up to 4 a week in each subject, which is up to 12 a week. A full or a short test counts as one, and the week runs Monday to Sunday, Melbourne time. Unused tests do not carry over.",
    ],
    [
      "Do the questions repeat?",
      "Each test is put together for your child, with questions they have not met in a test coming first. A child taking every test gets all-new questions for about six weeks, then mostly new ones for a while. Some may also appear in daily practice.",
    ],
    [
      "What is the difference between a full and a short test?",
      "A short test has about half the questions and half the time. A full test gives a score, a likely range and a level. A short test shows how many were right in each area, because it has too few questions for a level.",
    ],
    [
      "Will this raise their NAPLAN result?",
      "We don’t promise that. They make the clock and the format familiar, and they show you what to work on. One calm test at a time is plenty.",
    ],
    [
      "What if the pass isn’t for us?",
      "Ask us within 30 days of buying it, and before NAPLAN starts on 10 March 2027, and we will refund the $29. If you move to the ClassUp Coach Plan, the $29 comes off your first month.",
    ],
  ] as [string, string][]
).map(([q, a]) => ({ q, a }));

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.classup.com.au/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "NAPLAN practice tests",
        item: `https://www.classup.com.au${PATH}`,
      },
    ],
  },
  faqSchema(FAQ),
];

export default function NaplanPracticeTests() {
  return tidy(
    <PageLayout
      showStickyCTA={false}
      cta={{ href: FREE_TEST_URL, label: "Take a free test" }}
    >
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        canonicalPath={PATH}
        schemaMarkup={SCHEMA}
      />
      <div className="pt-page">
        <section
          style={{
            padding: "clamp(24px, 3cqi, 40px) 0 0",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "0 20px" }}>
            <p
              style={{
                margin: "0 0 14px",
                fontWeight: "700",
                color: "#534AB7",
                fontSize: "15px",
              }}
            >
              Timed like the real test. Explained afterwards.
            </p>
            <h1 className="pt-h1">
              <span>NAPLAN practice tests</span> <span>for Years 5 and 7.</span>{" "}
              <em>First full test free.</em>
            </h1>
            <p
              style={{
                margin: "20px auto 24px",
                fontSize: "18px",
                color: "#444444",
                maxWidth: "35em",
              }}
            >
              Your child gets used to the clock, the screen and the questions at
              home. You get an honest result, with every mistake explained.
            </p>
            <a
              href={FREE_TEST_URL}
              style={{
                display: "inline-block",
                background: "#1A1A1A",
                color: "#FFFFFF",
                fontWeight: "700",
                fontSize: "17px",
                borderRadius: "999px",
                padding: "17px 30px",
                textDecoration: "none",
              }}
            >
              Take a free test
            </a>
            <p
              style={{
                margin: "14px 0 36px",
                fontSize: "15px",
                color: "#555555",
              }}
            >
              No card. After that, the $29 pass (opening soon) gives up to 12
              tests a week until 22 March 2027.
              <br />
              Refund if you ask within 30 days and before 10 March.
            </p>
          </div>
          <div className="pt-wide">
            <div style={{ position: "relative", padding: "0 0 74px" }}>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  height: "128px",
                  background: "#DDBB8A",
                  borderTop: "5px solid #EBCFA5",
                }}
              ></div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  height: "18px",
                  background: "#B98F57",
                }}
              ></div>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 150"
                style={{
                  position: "absolute",
                  left: "max(1%, calc(50% - 640px))",
                  bottom: "92px",
                  width: "176px",
                }}
              >
                <ellipse cx="110" cy="142" rx="84" ry="7" fill="#B98F57" />
                <circle cx="72" cy="56" r="31" fill="#F0A23A" />
                <circle cx="146" cy="58" r="30" fill="#E8922A" />
                <circle cx="109" cy="40" r="32" fill="#F6B04C" />
                <path d="M100 14q10-14 24-10q-6 14-24 10z" fill="#639922" />
                <circle cx="99" cy="30" r="6" fill="#FAC877" />
                <path
                  d="M14 62h192c0 46-38 78-96 78S14 108 14 62z"
                  fill="#7F77DD"
                />
                <path
                  d="M206 62c0 46-38 78-96 78c42-8 66-38 68-78z"
                  fill="#6A61CF"
                />
              </svg>
              <div
                style={{
                  position: "relative",
                  width: "min(66%, 880px)",
                  margin: "0 auto",
                }}
              >
                <div
                  style={{
                    background: "#1D1D20",
                    borderRadius: "18px 18px 0 0",
                    padding: "1.7% 1.5% 1.5%",
                    boxShadow: "0 -1px 0 1px #3A3A40",
                  }}
                >
                  <div style={{ borderRadius: "6px", overflow: "hidden" }}>
                    <img
                      src="/images/practice-tests/reading-laptop.webp"
                      fetchPriority="high"
                      width={1600}
                      height={900}
                      alt="Reading practice test screen: a story called The Last Ferry beside a question with four answers, 34 minutes 24 seconds left, question 14 of 39"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                      }}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    position: "relative",
                    margin: "0 -5.5%",
                    height: "20px",
                    borderRadius: "3px 3px 18px 18px",
                    background: "linear-gradient(#DADAE0, #A9A9B2)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "43%",
                      width: "14%",
                      height: "8px",
                      borderRadius: "0 0 9px 9px",
                      background: "#8F8F99",
                    }}
                  ></div>
                </div>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 130 120"
                style={{
                  position: "absolute",
                  right: "max(3%, calc(50% - 600px))",
                  bottom: "76px",
                  width: "104px",
                }}
              >
                <ellipse cx="56" cy="113" rx="50" ry="6" fill="#B98F57" />
                <path
                  d="M92 40h12a19 19 0 0 1 0 44H92"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="11"
                />
                <path
                  d="M12 22h84v66a22 22 0 0 1-22 22H34a22 22 0 0 1-22-22z"
                  fill="#FFFFFF"
                />
                <path
                  d="M78 22h18v66a22 22 0 0 1-22 22h-8c8-4 12-12 12-22z"
                  fill="#E4E1EE"
                />
                <ellipse cx="54" cy="22" rx="42" ry="8" fill="#8A5A34" />
                <ellipse
                  cx="54"
                  cy="22"
                  rx="42"
                  ry="8"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 26"
                style={{
                  position: "absolute",
                  left: "max(4%, calc(50% - 590px))",
                  bottom: "44px",
                  width: "190px",
                  transform: "rotate(-3deg)",
                }}
              >
                <rect
                  x="4"
                  y="19"
                  width="200"
                  height="5"
                  rx="2.5"
                  fill="#B98F57"
                />
                <path d="M186 5l30 8-30 8z" fill="#F0D6AE" />
                <path d="M206 10.300l10 2.700-10 2.700z" fill="#2B2B2B" />
                <rect x="26" y="5" width="160" height="16" fill="#F2B632" />
                <rect x="26" y="15" width="160" height="6" fill="#D99A1C" />
                <rect x="14" y="5" width="12" height="16" fill="#C9C9CF" />
                <rect
                  x="4"
                  y="5"
                  width="11"
                  height="16"
                  rx="4"
                  fill="#E58C9A"
                />
              </svg>
            </div>
          </div>
          <div className="pt-narrow">
            <div style={{ position: "relative", paddingBottom: "26px" }}>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  height: "92px",
                  background: "#DDBB8A",
                  borderTop: "4px solid #EBCFA5",
                }}
              ></div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  height: "12px",
                  background: "#B98F57",
                }}
              ></div>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 150"
                style={{
                  position: "absolute",
                  left: "-34px",
                  bottom: "58px",
                  width: "104px",
                }}
              >
                <ellipse cx="110" cy="142" rx="84" ry="7" fill="#B98F57" />
                <circle cx="72" cy="56" r="31" fill="#F0A23A" />
                <circle cx="146" cy="58" r="30" fill="#E8922A" />
                <circle cx="109" cy="40" r="32" fill="#F6B04C" />
                <path d="M100 14q10-14 24-10q-6 14-24 10z" fill="#639922" />
                <circle cx="99" cy="30" r="6" fill="#FAC877" />
                <path
                  d="M14 62h192c0 46-38 78-96 78S14 108 14 62z"
                  fill="#7F77DD"
                />
                <path
                  d="M206 62c0 46-38 78-96 78c42-8 66-38 68-78z"
                  fill="#6A61CF"
                />
              </svg>
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: "250px",
                    margin: "0 auto",
                    background: "#1D1D20",
                    borderRadius: "34px",
                    padding: "11px",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ borderRadius: "24px", overflow: "hidden" }}>
                    <img
                      src="/images/practice-tests/numeracy-phone.webp"
                      width={560}
                      height={919}
                      alt="Numeracy practice test screen: a subtraction question with four answers, 31 minutes 8 seconds left, question 17 of 42"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                      }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 130 120"
                style={{
                  position: "absolute",
                  right: "-4px",
                  bottom: "34px",
                  width: "66px",
                }}
              >
                <ellipse cx="56" cy="113" rx="50" ry="6" fill="#B98F57" />
                <path
                  d="M92 40h12a19 19 0 0 1 0 44H92"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="11"
                />
                <path
                  d="M12 22h84v66a22 22 0 0 1-22 22H34a22 22 0 0 1-22-22z"
                  fill="#FFFFFF"
                />
                <path
                  d="M78 22h18v66a22 22 0 0 1-22 22h-8c8-4 12-12 12-22z"
                  fill="#E4E1EE"
                />
                <ellipse cx="54" cy="22" rx="42" ry="8" fill="#8A5A34" />
                <ellipse
                  cx="54"
                  cy="22"
                  rx="42"
                  ry="8"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
              </svg>
            </div>
          </div>
        </section>
        <section
          id="look"
          style={{
            background: "#1A1A1A",
            color: "#FFFFFF",
            padding: "clamp(40px, 6.4cqi, 92px) 0",
          }}
        >
          <div
            style={{
              maxWidth: "calc(1140px + 2 * clamp(20px, 5cqi, 70px))",
              margin: "0 auto",
              padding: "0 clamp(20px, 5cqi, 70px)",
            }}
          >
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "clamp(30px, 4cqi, 52px)",
                lineHeight: "1.06",
                letterSpacing: "-0.03em",
                fontWeight: "800",
              }}
            >
              <span className="ln">This is what</span>{" "}
              <span className="ln">your child will see.</span>
            </h2>
            <p
              style={{
                margin: "0 0 30px",
                fontSize: "18px",
                color: "#D6D3C9",
                maxWidth: "36em",
              }}
            >
              Our real test screens for Years 5 and 7. No cartoons, no coach and
              no hints during the test.
            </p>
          </div>
          <div className="pt-wide">
            <div
              style={{
                maxWidth: "calc(1140px + 2 * clamp(20px, 5cqi, 70px))",
                margin: "0 auto",
                padding: "0 clamp(20px, 5cqi, 70px)",
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "34px 28px",
              }}
            >
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/numeracy.webp"
                    width={1100}
                    height={619}
                    alt="Numeracy practice test screen: a subtraction question with four answers, 31 minutes 8 seconds left, question 17 of 42"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Numeracy
                  </strong>
                  <br />
                  Many questions give four answers to choose from.
                </figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/typed-answer.webp"
                    width={1100}
                    height={619}
                    alt="Numeracy screen with a box to type the answer"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Typed answers
                  </strong>
                  <br />
                  Others have a box to type the number, with no options to pick
                  from.
                </figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/calculator.webp"
                    width={1100}
                    height={619}
                    alt="Year 7 Numeracy screen with the on-screen calculator open"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Calculator, Year 7
                  </strong>
                  <br />
                  It appears after the first 8 questions, which are done without
                  one. Year 5 has no calculator.
                </figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/spelling.webp"
                    width={1100}
                    height={619}
                    alt="Spelling screen with a Play the word button and a box to type the word"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Spelling they hear
                  </strong>
                  <br />
                  Play the word up to 3 times, then type it. Headphones help.
                </figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/grammar.webp"
                    width={1100}
                    height={619}
                    alt="Grammar screen asking which sentence uses commas correctly"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Grammar and punctuation
                  </strong>
                  <br />
                  Straight after spelling, in the same test.
                </figcaption>
              </figure>
              <figure style={{ margin: "0" }}>
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/all-questions.webp"
                    width={1100}
                    height={619}
                    alt="All questions panel: a grid of 42 numbered squares, 16 answered and 2 flagged"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption style={{ marginTop: "12px", color: "#D6D3C9" }}>
                  <strong style={{ color: "#FFFFFF", fontSize: "19px" }}>
                    Every question at a glance
                  </strong>
                  <br />
                  Filled squares are answered. A flag marks one to check again.
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="pt-narrow">
            <div
              tabIndex={0}
              role="region"
              aria-label="Test screens, swipe to see more"
              style={{
                display: "flex",
                gap: "14px",
                overflowX: "auto",
                scrollbarWidth: "none",
                scrollSnapType: "x mandatory",
                padding: "0 20px 12px",
                scrollPadding: "20px",
              }}
            >
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/numeracy-phone.webp"
                    width={560}
                    height={919}
                    alt="Numeracy practice test screen: a subtraction question with four answers, 31 minutes 8 seconds left, question 17 of 42"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Numeracy
                  </strong>
                  <br />
                  Many questions give four answers to choose from.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/reading-phone.webp"
                    width={560}
                    height={919}
                    alt="Reading practice test screen: a story called The Last Ferry beside a question with four answers, 34 minutes 24 seconds left, question 14 of 39"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Reading
                  </strong>
                  <br />
                  The text stays above the questions, and scrolls when it is
                  long.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/typed-answer-phone.webp"
                    width={560}
                    height={919}
                    alt="Numeracy screen with a box to type the answer"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Typed answers
                  </strong>
                  <br />
                  Others have a box to type the number, with no options to pick
                  from.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/calculator-phone.webp"
                    width={560}
                    height={919}
                    alt="Year 7 Numeracy screen with the on-screen calculator open"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Calculator, Year 7
                  </strong>
                  <br />
                  It appears after the first 8 questions, which are done without
                  one. Year 5 has no calculator.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/spelling-phone.webp"
                    width={560}
                    height={919}
                    alt="Spelling screen with a Play the word button and a box to type the word"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Spelling they hear
                  </strong>
                  <br />
                  Play the word up to 3 times, then type it. Headphones help.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/grammar-phone.webp"
                    width={560}
                    height={919}
                    alt="Grammar screen asking which sentence uses commas correctly"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Grammar and punctuation
                  </strong>
                  <br />
                  Straight after spelling, in the same test.
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: "0",
                  flex: "0 0 262px",
                  scrollSnapAlign: "start",
                }}
              >
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #4A4A4A",
                  }}
                >
                  <img
                    src="/images/practice-tests/all-questions-phone.webp"
                    width={560}
                    height={919}
                    alt="All questions panel: a grid of 42 numbered squares, 16 answered and 2 flagged"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    color: "#D6D3C9",
                    fontSize: "15px",
                  }}
                >
                  <strong style={{ color: "#FFFFFF", fontSize: "17px" }}>
                    Every question at a glance
                  </strong>
                  <br />
                  Filled squares are answered. A flag marks one to check again.
                </figcaption>
              </figure>
            </div>
          </div>
          <div
            style={{
              maxWidth: "calc(1140px + 2 * clamp(20px, 5cqi, 70px))",
              margin: "0 auto",
              padding: "0 clamp(20px, 5cqi, 70px)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                gap: "18px 24px",
                marginTop: "34px",
                paddingTop: "24px",
                borderTop: "1px solid #4A4A4A",
              }}
            >
              <div>
                <strong style={{ fontSize: "17px" }}>Real clock</strong>
                <br />
                <span style={{ fontSize: "15px", color: "#D6D3C9" }}>
                  It only runs while the test is on screen. Pause and finish
                  later.
                </span>
              </div>
              <div>
                <strong style={{ fontSize: "17px" }}>Hide the clock</strong>
                <br />
                <span style={{ fontSize: "15px", color: "#D6D3C9" }}>
                  It comes back for the last 5 minutes.
                </span>
              </div>
              <div>
                <strong style={{ fontSize: "17px" }}>Bigger text</strong>
                <br />
                <span style={{ fontSize: "15px", color: "#D6D3C9" }}>
                  One tap makes the words larger.
                </span>
              </div>
              <div>
                <strong style={{ fontSize: "17px" }}>Nothing lost</strong>
                <br />
                <span style={{ fontSize: "15px", color: "#D6D3C9" }}>
                  Answers save as they go.
                </span>
              </div>
            </div>
            <p
              style={{ margin: "22px 0 0", fontSize: "14px", color: "#BDB9AE" }}
            >
              These are sample questions, so nothing from a real test is given
              away. The screens are ClassUp's own, not the official NAPLAN ones.
              Best on a laptop or iPad.
            </p>
          </div>
        </section>
        <section
          style={{ padding: "clamp(38px, 6cqi, 84px) clamp(20px, 5cqi, 70px)" }}
        >
          <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "clamp(30px, 3.6cqi, 46px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                fontWeight: "800",
                maxWidth: "17em",
              }}
            >
              <span className="ln">Three subjects,</span>{" "}
              <span className="ln">set out like the online test.</span>
            </h2>
            <p
              style={{
                margin: "0 0 36px",
                fontSize: "18px",
                color: "#444444",
                maxWidth: "38em",
              }}
            >
              Pick a full test for the whole experience, or a short one on a
              busy night.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "20px",
              }}
            >
              {SUBJECTS.map((s, i) => (
                <React.Fragment key={i}>
                  <article
                    style={{
                      background: "#FFFFFF",
                      color: "#1A1A1A",
                      borderRadius: "22px",
                      padding: "clamp(20px, 2.2cqi, 28px)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "24px",
                        fontWeight: "800",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {s.name}
                    </h3>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                        gap: "10px",
                      }}
                    >
                      <div
                        style={{
                          background: "#EEEDFE",
                          borderRadius: "14px",
                          padding: "14px 12px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#534AB7",
                          }}
                        >
                          Year 5
                        </div>
                        <div
                          style={{
                            fontSize: "25px",
                            fontWeight: "800",
                            lineHeight: "1.25",
                          }}
                        >
                          {s.t5}
                        </div>
                        <div style={{ fontSize: "14px", color: "#444444" }}>
                          {s.q5}
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: "#444444",
                            marginTop: "8px",
                            paddingTop: "8px",
                            borderTop: "1px solid #CFCAF7",
                          }}
                        >
                          <strong>Short: {s.m5}</strong>
                          <br />
                          {s.s5}
                        </div>
                      </div>
                      <div
                        style={{
                          background: "#EEEDFE",
                          borderRadius: "14px",
                          padding: "14px 12px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#534AB7",
                          }}
                        >
                          Year 7
                        </div>
                        <div
                          style={{
                            fontSize: "25px",
                            fontWeight: "800",
                            lineHeight: "1.25",
                          }}
                        >
                          {s.t7}
                        </div>
                        <div style={{ fontSize: "14px", color: "#444444" }}>
                          {s.q7}
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: "#444444",
                            marginTop: "8px",
                            paddingTop: "8px",
                            borderTop: "1px solid #CFCAF7",
                          }}
                        >
                          <strong>Short: {s.m7}</strong>
                          <br />
                          {s.s7}
                        </div>
                      </div>
                    </div>
                    <div className="pt-wide">
                      <p style={{ margin: "0", color: "#444444" }}>{s.note}</p>
                    </div>
                  </article>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section
          style={{
            background: "#EEEDFE",
            padding: "clamp(34px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div
            style={{
              maxWidth: "1140px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(36px, 5cqi, 72px)",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 330px", minWidth: "0" }}>
              <h2
                style={{
                  margin: "0 0 16px",
                  fontSize: "clamp(30px, 3.6cqi, 46px)",
                  lineHeight: "1.08",
                  letterSpacing: "-0.03em",
                  fontWeight: "800",
                }}
              >
                <span className="ln">Then you get the truth,</span>{" "}
                <span className="ln">in plain English.</span>
              </h2>
              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: "18px",
                  color: "#444444",
                }}
              >
                The result is on your screen as soon as they hand the test in,
                and in your inbox too. Where they were strong, where marks
                slipped away, how they used the time, and what to work on next.
              </p>
              <p style={{ margin: "0", fontSize: "18px", color: "#444444" }}>
                <strong style={{ color: "#1A1A1A" }}>
                  Your child never sees a level.
                </strong>{" "}
                They see what they got right in each area and what to practise
                next. The level is for you.
              </p>
            </div>
            <div style={{ flex: "1.1 1 340px", minWidth: "0" }}>
              <SampleResult />
            </div>
          </div>
        </section>
        <section
          id="mistakes"
          style={{
            padding: "clamp(34px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div
            style={{
              maxWidth: "1140px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(28px, 5cqi, 72px)",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 330px", minWidth: "0" }}>
              <h2
                style={{
                  margin: "0 0 16px",
                  fontSize: "clamp(30px, 3.6cqi, 46px)",
                  lineHeight: "1.08",
                  letterSpacing: "-0.03em",
                  fontWeight: "800",
                }}
              >
                Every mistake, explained.
              </h2>
              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: "18px",
                  color: "#444444",
                }}
              >
                A score tells you how many they missed. This tells you why. Open
                any question your child got wrong and see their answer, the
                right one and how to work it out.
              </p>
              <p style={{ margin: "0 0 22px", fontSize: "18px", color: "#444444" }}>
                Written so you can go through it together, even if it has been a
                while since you did fractions.
              </p>
              <a href="/try-the-coach" className="pt-coach-link">
                <img src="/images/menu/luna-wave.webp" alt="" width={72} height={72} loading="lazy" />
                <span>
                  <strong>Stuck on one of these?</strong>
                  Hear how Luna would coach your child through it.
                </span>
              </a>
            </div>
            <div style={{ flex: "1.1 1 340px", minWidth: "0" }}>
              <SampleMistake />
            </div>
          </div>
        </section>
        <section
          style={{
            background: "#FBF9F4",
            padding: "clamp(34px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "clamp(30px, 3.6cqi, 46px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                fontWeight: "800",
              }}
            >
              <span className="ln">Ways to get</span>{" "}
              <span className="ln">practice tests</span>
            </h2>
            <p
              style={{
                margin: "0 0 32px",
                fontSize: "18px",
                color: "#444444",
                maxWidth: "40em",
              }}
            >
              Every child's first full test is free. This summer, a free account
              also includes the holiday program: a test a week in each subject,
              daily practice and a coach.
            </p>
            <WaysToGetTests />
          </div>
        </section>
        <section
          id="who"
          style={{
            background: "#FFFFFF",
            padding: "clamp(34px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div
            style={{
              maxWidth: "1140px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(18px, 5cqi, 72px)",
            }}
          >
            <div style={{ flex: "1 1 320px", minWidth: "0" }}>
              <h2
                style={{
                  margin: "0 0 16px",
                  fontSize: "clamp(30px, 3.6cqi, 46px)",
                  lineHeight: "1.08",
                  letterSpacing: "-0.03em",
                  fontWeight: "800",
                }}
              >
                <span className="ln">Made by a Melbourne dad,</span>{" "}
                <span className="ln">for his own daughter first.</span>
              </h2>
              <p style={{ margin: "0", fontSize: "18px", color: "#444444" }}>
                Rahul Tabeck started ClassUp after a NAPLAN practice night with
                Kavya. She told him, “Dad, you explain it like it's obvious.
                It's not obvious to me.”{" "}
                <a
                  href="/about"
                  style={{
                    color: "#3B3391",
                    fontWeight: "700",
                    whiteSpace: "nowrap",
                  }}
                >
                  Read the story
                </a>
              </p>
            </div>
            <div
              style={{
                flex: "1.5 1 340px",
                minWidth: "0",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
                gap: "20px 32px",
              }}
            >
              {MAKERS.map(h => (
                <div key={h.h}>
                  <h3
                    style={{
                      margin: "0 0 6px",
                      fontSize: "18px",
                      fontWeight: "800",
                    }}
                  >
                    {h.h}
                  </h3>
                  <p style={{ margin: "0", color: "#444444" }}>{h.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          style={{
            padding: "clamp(34px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "clamp(30px, 3.6cqi, 46px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                fontWeight: "800",
              }}
            >
              Questions parents ask
            </h2>
            <FaqList items={FAQ} />
          </div>
        </section>
        <section
          style={{
            background: "#1A1A1A",
            color: "#FFFFFF",
            padding: "clamp(44px, 7cqi, 100px) clamp(20px, 5cqi, 70px)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              margin: "0 auto 14px",
              fontSize: "clamp(32px, 4.4cqi, 56px)",
              lineHeight: "1.05",
              letterSpacing: "-0.03em",
              fontWeight: "800",
              maxWidth: "15em",
            }}
          >
            <span className="ln">The first time they</span>{" "}
            <span className="ln">see the clock</span>{" "}
            <span className="ln">shouldn't be in March.</span>
          </h2>
          <p
            style={{
              margin: "0 auto 28px",
              fontSize: "18px",
              color: "#D6D3C9",
              maxWidth: "34em",
            }}
          >
            Create an account, add your child and choose a subject. You could
            have a result tonight.
          </p>
          <a
            href={FREE_TEST_URL}
            style={{
              display: "inline-block",
              background: "#FFFFFF",
              color: "#1A1A1A",
              fontWeight: "700",
              fontSize: "17px",
              borderRadius: "999px",
              padding: "17px 30px",
              textDecoration: "none",
            }}
          >
            Take a free test
          </a>
          <p style={{ margin: "16px 0 0", fontSize: "15px", color: "#BDB9AE" }}>
            First full test free. No card.
          </p>
        </section>
      </div>
    </PageLayout>
  ) as React.ReactElement;
}
