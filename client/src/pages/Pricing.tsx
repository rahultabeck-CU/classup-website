import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEO } from "@/components/SEO";
import { FaqList, faqSchema } from "@/components/practice/PracticeTestParts";
import { tidy } from "@/lib/tidyText";

// /pricing: the free holiday program first, then the ClassUp Coach Plan ($59 a month) and the
// Practice Test Pass ($29 once). Design and product names approved by Rahul, 24 Dec 2026.
// Wording matches the app: lib/billing/offer-copy.ts, lib/mock/pass-copy.ts and the knowledge base.

const PRICING_FAQ = [
  {
    q: "Which one is right for us?",
    a: "If you want to know where your child stands, the Practice Test Pass gives you tests and results. If you want help with what the results show, the ClassUp Coach Plan adds daily practice and a coach, and the tests are included.",
  },
  {
    q: "Is the coach a real person?",
    a: "No. Luna and Leo are AI coaches. Your child picks one. The coach gives hints during practice, never the answer before your child submits, and there is no coach during a practice test.",
  },
  {
    q: "What happens after 28 January?",
    a: "The free program ends and nothing is charged. We never ask for a card during it. If you want to keep going, you choose the ClassUp Coach Plan and it starts straight away at $59 a month, or $49 for each extra child.",
  },
  {
    q: "Who gets the 7-day free trial?",
    a: "Families who are new to ClassUp from 29 January 2027. Holiday program families have already had their free time, so they move straight to the ClassUp Coach Plan if they choose to stay.",
  },
  {
    q: "Do I need the pass if I have the ClassUp Coach Plan?",
    a: "No. It already includes up to 4 practice tests a week in each subject.",
  },
  {
    q: "Can I start with the pass and change later?",
    a: "Yes. Move to the ClassUp Coach Plan at any time and the $29 comes off your first month.",
  },
  {
    q: "Can I get my money back?",
    a: "The ClassUp Coach Plan has a 30-day satisfaction guarantee: if ClassUp is not working for your family in your first 30 days of paying, ask us and we will refund that month. The pass can be refunded if you ask within 30 days of buying it, and before NAPLAN starts on 10 March 2027.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Visa, Mastercard, and American Express. All payments are processed securely through Stripe. We do not store your card details.",
  },
  {
    q: "Is my child's data safe?",
    a: "Yes. Your child's records are stored in Australia. AI coaching and the voice coach are processed by Anthropic and Microsoft in the United States, and your child's name is removed before anything goes to the AI. We never sell data or use it for advertising. Our Privacy Policy lists every provider.",
  },
  {
    q: "Can we cancel any time?",
    a: "Yes. There is no lock-in contract. Cancel in one click from your dashboard, and you keep access until the end of the month you paid for.",
  },
  {
    q: "Will you charge extra for new features?",
    a: "No. Every feature we add to daily practice and coaching, such as writing support, will be part of the ClassUp Coach Plan at no extra charge.",
  },
];

const COMPARISON = [
  {
    feature: "Free diagnostic",
    classup: true,
    tutoring: false,
    generic: false,
  },
  {
    feature: "Adaptive question selection",
    classup: true,
    tutoring: "Sometimes",
    generic: false,
  },
  {
    feature: "Specific mistake explanations",
    classup: true,
    tutoring: "Sometimes",
    generic: false,
  },
  {
    feature: "Australian NAPLAN content",
    classup: true,
    tutoring: true,
    generic: "Often overseas",
  },
  {
    feature: "ACARA code mapping",
    classup: true,
    tutoring: false,
    generic: false,
  },
  {
    feature: "Weekly parent report",
    classup: true,
    tutoring: "Sometimes",
    generic: false,
  },
  {
    feature: "Timed NAPLAN-style practice tests",
    classup: true,
    tutoring: "Sometimes",
    generic: "Sometimes",
  },
  { feature: "Available 24/7", classup: true, tutoring: false, generic: true },
  {
    feature: "No lock-in contract",
    classup: true,
    tutoring: false,
    generic: true,
  },
  {
    feature: "Monthly cost",
    classup: "$59",
    tutoring: "$80 to $150 an hour",
    generic: "$20 to $40",
  },
];

function PricingFaq() {
  return <FaqList items={PRICING_FAQ} />;
}

export default function Pricing() {
  return tidy(
    <PageLayout showStickyCTA={false}>
      <SEO
        title="ClassUp pricing: Coach Plan $59 a month, Practice Test Pass $29"
        description="Free holiday program until 28 January 2027. Then the ClassUp Coach Plan, $59 a month with Luna or Leo and practice tests included, or the $29 Practice Test Pass."
        canonicalPath="/pricing"
        schemaMarkup={faqSchema(PRICING_FAQ)}
      />
      <div className="pt-page">
        <section
          style={{
            padding:
              "clamp(28px, 4cqi, 52px) clamp(20px, 5cqi, 70px) clamp(52px, 6.4cqi, 92px)",
          }}
        >
          <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
            <h1
              style={{
                margin: "0 0 16px",
                fontSize: "clamp(42px, 5.6cqi, 70px)",
                lineHeight: "1",
                letterSpacing: "-0.035em",
                fontWeight: "800",
                maxWidth: "12em",
              }}
            >
              Free this summer. Then{" "}
              <em style={{ color: "#6A61CF", fontWeight: "700" }}>
                you choose.
              </em>
            </h1>
            <p
              style={{
                margin: "0 0 34px",
                fontSize: "18px",
                color: "#444444",
                maxWidth: "38em",
              }}
            >
              Start with the holiday program. If you stay, pick the coach or
              just the practice tests. No lock-in, and nothing is charged
              automatically when the program ends.
            </p>
            <div
              style={{
                background: "#534AB7",
                color: "#FFFFFF",
                borderRadius: "28px",
                overflow: "hidden",
                display: "flex",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  flex: "1.3 1 340px",
                  minWidth: "0",
                  padding: "clamp(26px, 4cqi, 48px)",
                  boxSizing: "border-box",
                }}
              >
                <h2
                  style={{ margin: "0", fontSize: "22px", fontWeight: "800" }}
                >
                  Holiday program
                </h2>
                <div
                  style={{
                    margin: "12px 0 18px",
                    display: "flex",
                    alignItems: "baseline",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <strong
                    style={{
                      fontSize: "clamp(60px, 7cqi, 84px)",
                      lineHeight: "1",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    Free
                  </strong>
                  <span style={{ fontSize: "18px", color: "#E6E3FF" }}>
                    until 28 January 2027, no card
                  </span>
                </div>
                <ul
                  style={{
                    margin: "0 0 24px",
                    padding: "0",
                    listStyle: "none",
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                    columnGap: "24px",
                  }}
                >
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#D2CEFA"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Diagnostic and report
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#D2CEFA"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Daily practice on their gaps
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#D2CEFA"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Luna or Leo as a coach
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#D2CEFA"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    1 practice test a week in each subject
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#D2CEFA"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Weekly emails for you
                  </li>
                </ul>
                <a
                  href="/holiday"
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
                  Claim your free place
                </a>
                <p
                  style={{
                    margin: "14px 0 0",
                    fontSize: "15px",
                    color: "#E6E3FF",
                  }}
                >
                  First 100 families, then a waiting list.
                </p>
              </div>
              <div
                aria-hidden="true"
                style={{
                  flex: "1 1 320px",
                  minWidth: "0",
                  minHeight: "250px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                }}
              >
                <img
                  src="/images/practice-tests/luna.webp"
                  width={734}
                  height={400}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "250px",
                    objectFit: "cover",
                    objectPosition: "52% 50%",
                    display: "block",
                  }}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/images/practice-tests/leo.webp"
                  width={426}
                  height={400}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "250px",
                    objectFit: "cover",
                    display: "block",
                  }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "20px",
                marginTop: "20px",
              }}
            >
              <article
                style={{
                  boxSizing: "border-box",
                  background: "#FFFFFF",
                  border: "2px solid #7F77DD",
                  borderRadius: "24px",
                  padding: "clamp(24px, 3cqi, 32px)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    minHeight: "32px",
                  }}
                >
                  <h3
                    style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}
                  >
                    ClassUp Coach Plan
                  </h3>
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "700",
                      borderRadius: "99px",
                      padding: "5px 11px",
                      background: "#EEEDFE",
                      color: "#534AB7",
                    }}
                  >
                    From 29 January 2027
                  </span>
                </div>
                <div
                  style={{
                    marginTop: "14px",
                    display: "flex",
                    alignItems: "baseline",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <strong
                    style={{
                      fontSize: "54px",
                      lineHeight: "1",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    $59
                  </strong>
                  <span style={{ color: "#4F4F4F" }}>
                    a month, then $49 for each extra child
                  </span>
                </div>
                <div
                  style={{
                    marginTop: "18px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    background: "#EEEDFE",
                    borderRadius: "18px",
                    padding: "12px 16px",
                  }}
                >
                  <div style={{ display: "flex", flex: "none" }}>
                    <img
                      src="/images/practice-tests/luna.webp"
                      width={734}
                      height={400}
                      alt="Luna"
                      style={{
                        width: "84px",
                        height: "84px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                        border: "3px solid #FFFFFF",
                        boxSizing: "border-box",
                      }}
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      src="/images/practice-tests/leo.webp"
                      width={426}
                      height={400}
                      alt="Leo"
                      style={{
                        width: "84px",
                        height: "84px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                        border: "3px solid #FFFFFF",
                        boxSizing: "border-box",
                        marginLeft: "-18px",
                      }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p
                    style={{
                      margin: "0",
                      fontSize: "17px",
                      fontWeight: "700",
                      lineHeight: "1.35",
                    }}
                  >
                    With Luna or Leo, your child's own AI coach
                  </p>
                </div>
                <p
                  style={{
                    margin: "20px 0 8px",
                    fontSize: "21px",
                    fontWeight: "800",
                    lineHeight: "1.25",
                  }}
                >
                  Helps your child improve
                </p>
                <ul
                  style={{
                    margin: "0 0 24px",
                    padding: "0",
                    listStyle: "none",
                    color: "#333333",
                  }}
                >
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Coaching through daily practice, on the skills they need
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Two emails a week to you from the coach
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Practice tests included, up to 4 a week in each subject
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Diagnostic and report
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    7-day free trial for new families
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    30-day satisfaction guarantee
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Cancel any time
                  </li>
                </ul>
                <p
                  style={{
                    margin: "auto 0 0",
                    background: "#F5F2EC",
                    borderRadius: "14px",
                    padding: "14px 16px",
                    fontSize: "15px",
                  }}
                >
                  Start in the holiday program now. On 29 January, stay if it is
                  working for you.
                </p>
              </article>
              <article
                id="pass"
                style={{
                  boxSizing: "border-box",
                  height: "100%",
                  background: "#FFFFFF",
                  border: "1.5px solid #DDD8CA",
                  borderRadius: "24px",
                  padding: "clamp(24px, 6cqi, 32px)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    minHeight: "32px",
                  }}
                >
                  <h3
                    style={{ margin: "0", fontSize: "20px", fontWeight: "800" }}
                  >
                    Practice Test Pass
                  </h3>
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "700",
                      borderRadius: "99px",
                      padding: "5px 11px",
                      background: "#FAEEDA",
                      color: "#7A4705",
                    }}
                  >
                    Coming soon
                  </span>
                </div>
                <div
                  style={{
                    marginTop: "14px",
                    display: "flex",
                    alignItems: "baseline",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <strong
                    style={{
                      fontSize: "54px",
                      lineHeight: "1",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    $29
                  </strong>
                  <span style={{ color: "#4F4F4F" }}>
                    paid once, for one child, until 22 March 2027
                  </span>
                </div>
                <p
                  style={{
                    margin: "20px 0 8px",
                    fontSize: "21px",
                    fontWeight: "800",
                    lineHeight: "1.25",
                  }}
                >
                  Shows you where your child stands
                </p>
                <ul
                  style={{
                    margin: "0 0 16px",
                    padding: "0",
                    listStyle: "none",
                    color: "#333333",
                  }}
                >
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Up to 12 practice tests a week, 4 in each subject
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Full or short, your choice
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    A result after each one, with every mistake explained
                  </li>
                  <li
                    style={{ padding: "4px 0 4px 26px", position: "relative" }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "10px",
                        width: "15px",
                        height: "15px",
                      }}
                      fill="none"
                      stroke="#534AB7"
                      strokeWidth="2.6"
                    >
                      <path d="M2 8.5l4 4 8-9" />
                    </svg>
                    Paid once, does not renew
                  </li>
                </ul>
                <p style={{ margin: "0 0 12px", color: "#444444" }}>
                  <strong>Tests only, with no coach.</strong> Move to the
                  ClassUp Coach Plan at any time and the $29 comes off your
                  first month.
                </p>
                <p style={{ margin: "0 0 24px", color: "#444444" }}>
                  Not working for you? Ask within 30 days of buying it, and
                  before NAPLAN starts on 10 March 2027, and we will refund it.
                </p>
                <div style={{ marginTop: "auto" }}>
                  <p
                    style={{
                      margin: "0",
                      background: "#F5F2EC",
                      borderRadius: "14px",
                      padding: "14px 16px",
                      fontSize: "15px",
                    }}
                  >
                    <strong>Want it now?</strong> Email{" "}
                    <strong>rahul@classup.com.au</strong> and we will set it up.
                  </p>
                </div>
              </article>
            </div>
            <p
              style={{
                margin: "20px 0 0",
                fontSize: "17px",
                background: "#FFFFFF",
                border: "1px solid #DDD8CA",
                borderRadius: "18px",
                padding: "18px 22px",
              }}
            >
              <strong>Not in the program, and no pass or Coach Plan?</strong>{" "}
              Every child's first full practice test is free, in the subject
              they choose. The diagnostic is always free too.
            </p>
          </div>
        </section>
        <section
          style={{
            background: "#FFFFFF",
            padding: "clamp(52px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 14px",
                fontSize: "clamp(30px, 3.6cqi, 46px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                fontWeight: "800",
                marginBottom: "28px",
              }}
            >
              Side by side
            </h2>
            <div
              tabIndex={0}
              role="region"
              aria-label="Compare the options"
              style={{
                overflowX: "auto",
                borderRadius: "20px",
                border: "1px solid #DDD8CA",
              }}
            >
              <table
                className="cmp"
                style={{ width: "100%", minWidth: "780px" }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "800",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        lineHeight: "1.4",
                        width: "18%",
                        fontSize: "16px",
                      }}
                    >
                      <br />
                    </th>
                    <th
                      scope="col"
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "800",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        lineHeight: "1.4",
                        width: "22%",
                        fontSize: "16px",
                      }}
                    >
                      Holiday program
                    </th>
                    <th
                      scope="col"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "800",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        lineHeight: "1.4",
                        width: "20%",
                        fontSize: "16px",
                      }}
                    >
                      Practice Test Pass
                    </th>
                    <th
                      scope="col"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "800",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        lineHeight: "1.4",
                        width: "21%",
                        fontSize: "16px",
                      }}
                    >
                      ClassUp Coach Plan
                    </th>
                    <th
                      scope="col"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "800",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        lineHeight: "1.4",
                        width: "19%",
                        fontSize: "16px",
                      }}
                    >
                      First test free
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      What it does
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Coaching over summer
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Shows where your child stands
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Helps your child improve
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      See how a test feels
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Price
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Free, no card
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      $29, paid once, one child
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      $59 a month, $49 each extra child
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Free
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Practice tests
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      1 a week in each subject
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Up to 4 a week in each subject
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Up to 4 a week in each subject
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      1 full test, in the subject they choose
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Full or short
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Your choice
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Your choice
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Your choice
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Full
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Every mistake explained
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Diagnostic and report
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Daily practice
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Luna or Leo, their AI coach
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Yes
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Emails to you from the coach
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Two a week
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Two a week
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#6B675C",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      No
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Runs until
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      28 January 2027
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      22 March 2027, does not renew
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      You cancel, any time
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Used once
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      When
                    </th>
                    <td
                      style={{
                        background: "#EEEDFE",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Now, first 100 families, then a waiting list
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Coming soon
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      From 29 January 2027
                    </td>
                    <td
                      style={{
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "500",
                        padding: "15px 16px",
                        borderBottom: "1px solid #E3DFD2",
                        textAlign: "left",
                        verticalAlign: "top",
                        fontSize: "15px",
                        lineHeight: "1.4",
                      }}
                    >
                      Now
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pt-narrow">
              <p
                style={{
                  margin: "10px 0 0",
                  fontSize: "15px",
                  fontWeight: "700",
                  color: "#534AB7",
                }}
              >
                Swipe the table to compare all four
              </p>
            </div>
            <p style={{ margin: "18px 0 0", color: "#444444" }}>
              Prices include GST. A full or short test counts as one. The week
              runs Monday to Sunday, Melbourne time, and unused tests do not
              carry over.
            </p>
          </div>
        </section>
      </div>
      <section className="cu-section" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ maxWidth: 1140 }}>
          {/* Roadmap teaser */}
          <div
            className="cu-card-large"
            style={{
              padding: "32px 40px",
              marginBottom: 48,
              borderLeft: "4px solid #7F77DD",
            }}
          >
            <div className="cu-eyebrow mb-3">
              THE COACH PLAN INCLUDES EVERYTHING WE BUILD NEXT
            </div>
            <h2 className="cu-h2-card mb-4">It grows with ClassUp.</h2>
            <p
              style={{
                fontSize: 15,
                color: "#444",
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              Voice coaching is here now. Writing support, Years 3 and 9 and
              more are on the roadmap. Every one of those features will be part
              of the ClassUp Coach Plan at no extra charge.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
              }}
              className="roadmap-grid"
            >
              {[
                {
                  label: "Here now",
                  items: [
                    "Free skill diagnostic",
                    "Adaptive practice",
                    "Voice coaching",
                    "Parents can talk to the coach too",
                    "Start your way",
                    "Audio-dictation spelling",
                    "Honest parent reports",
                  ],
                  color: "#EAF3DE",
                  textColor: "#4A7515",
                },
                {
                  label: "Building next",
                  items: ["Writing support", "Be the Teacher"],
                  color: "#FAEEDA",
                  textColor: "#8A4B00",
                },
                {
                  label: "On the horizon",
                  items: [
                    "Years 3 and 9",
                    "Deeper personalisation",
                    "Progress across the years",
                  ],
                  color: "#EEEDFE",
                  textColor: "#534AB7",
                },
              ].map(col => (
                <div
                  key={col.label}
                  style={{
                    background: col.color,
                    borderRadius: 16,
                    padding: "20px 24px",
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: col.textColor,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      marginBottom: 12,
                    }}
                  >
                    {col.label}
                  </div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 8 }}
                  >
                    {col.items.map(item => (
                      <div
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: 11, color: col.textColor }}>
                          &#8250;
                        </span>
                        <span style={{ fontSize: 13, color: "#333" }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "#6B675C", marginTop: 16 }}>
              Want to see the full roadmap?{" "}
              <Link
                href="/roadmap"
                style={{ color: "#534AB7", fontWeight: 600 }}
              >
                View the ClassUp roadmap &#8594;
              </Link>
            </p>
          </div>

          {/* Comparison */}
          <div
            className="cu-card-large"
            style={{ padding: "40px", marginBottom: 48 }}
          >
            <div className="cu-eyebrow mb-4">HONEST COMPARISON</div>
            <h2 className="cu-h2-card mb-6">
              ClassUp vs tutoring vs generic prep apps.
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "10px 16px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#6B675C",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        borderBottom: "1px solid #E8E4D8",
                      }}
                    >
                      Feature
                    </th>
                    <th
                      style={{
                        textAlign: "center",
                        padding: "10px 16px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#534AB7",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        borderBottom: "1px solid #E8E4D8",
                        background: "#EEEDFE",
                      }}
                    >
                      ClassUp
                    </th>
                    <th
                      style={{
                        textAlign: "center",
                        padding: "10px 16px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#6B675C",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        borderBottom: "1px solid #E8E4D8",
                      }}
                    >
                      Tutoring
                    </th>
                    <th
                      style={{
                        textAlign: "center",
                        padding: "10px 16px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#6B675C",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        borderBottom: "1px solid #E8E4D8",
                      }}
                    >
                      Generic apps
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr
                      key={row.feature}
                      style={{ background: i % 2 === 0 ? "#FAFAF8" : "#FFF" }}
                    >
                      <td
                        style={{
                          padding: "12px 16px",
                          fontSize: 14,
                          color: "#333",
                          fontWeight: 500,
                        }}
                      >
                        {row.feature}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          background: "#EEEDFE",
                        }}
                      >
                        {typeof row.classup === "boolean" ? (
                          <span
                            style={{
                              fontSize: 16,
                              color: row.classup ? "#4A7515" : "#CC3333",
                            }}
                          >
                            {row.classup ? "✓" : "✗"}
                          </span>
                        ) : (
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              color: "#534AB7",
                            }}
                          >
                            {row.classup}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        {typeof row.tutoring === "boolean" ? (
                          <span
                            style={{
                              fontSize: 16,
                              color: row.tutoring ? "#4A7515" : "#CC3333",
                            }}
                          >
                            {row.tutoring ? "✓" : "✗"}
                          </span>
                        ) : (
                          <span style={{ fontSize: 13, color: "#6B675C" }}>
                            {row.tutoring}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        {typeof row.generic === "boolean" ? (
                          <span
                            style={{
                              fontSize: 16,
                              color: row.generic ? "#4A7515" : "#CC3333",
                            }}
                          >
                            {row.generic ? "✓" : "✗"}
                          </span>
                        ) : (
                          <span style={{ fontSize: 13, color: "#6B675C" }}>
                            {row.generic}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <div className="pt-page">
        <section
          style={{
            padding: "clamp(52px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
          }}
        >
          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 14px",
                fontSize: "clamp(30px, 3.6cqi, 46px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                fontWeight: "800",
                marginBottom: "26px",
              }}
            >
              Pricing questions
            </h2>
            <PricingFaq />
          </div>
        </section>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .roadmap-grid { grid-template-columns: 1fr !important; }
          .pricing-cards { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageLayout>
  ) as React.ReactElement;
}
