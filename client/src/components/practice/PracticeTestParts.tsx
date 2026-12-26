import { APP_URL } from "@/lib/classup";

import React from "react";
import "./practice-tests.css";
import { tidy } from "@/lib/tidyText";

// Shared pieces of the practice tests page, the pricing page and the home page section.
// Prices, limits and dates match the app (lib/mock/pass-copy.ts, lib/billing/offer-copy.ts and the
// knowledge base): change them together. The screenshots are ClassUp's own test screens with sample
// questions that are not in the question bank.

/** Sign-up page about practice tests; after sign-up the parent lands on the tests, not the diagnostic. */
export const FREE_TEST_URL =
  `${APP_URL}/auth/sign-up?goal=tests&utm_source=website&utm_medium=cta&utm_campaign=practice-tests`;

const MISTAKE_OPTIONS = [
  {
    l: "A",
    t: "$8",
    tag: "Right answer",
    bg: "#F0FDF4",
    line: "#22C55E",
    ink: "#166534",
  },
  { l: "B", t: "$36", tag: "", bg: "#FFFFFF", line: "#E3DFD2", ink: "" },
  {
    l: "C",
    t: "$42",
    tag: "Ruby's answer",
    bg: "#FFFBEB",
    line: "#F59E0B",
    ink: "#92400E",
  },
  { l: "D", t: "$92", tag: "", bg: "#FFFFFF", line: "#E3DFD2", ink: "" },
];

/** One explained question, laid out like the app's page. A sample question that is not in the bank. */
export function SampleMistake() {
  const label = { margin: "18px 0 4px", fontSize: "15px", fontWeight: "800" };
  return tidy(
    <article
      style={{
        background: "#FFFFFF",
        color: "#1A1A1A",
        borderRadius: "24px",
        border: "1px solid #DDD8CA",
        boxShadow: "0 22px 54px rgba(60, 50, 130, 0.14)",
        overflow: "hidden",
        fontSize: "16px",
        lineHeight: "1.5",
      }}
    >
      <div
        style={{
          background: "#1A1A1A",
          color: "#FFFFFF",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          fontSize: "14px",
          fontWeight: "600",
        }}
      >
        <span>Question 17, Numeracy</span>
        <span style={{ color: "#C9C4FF" }}>Sample question</span>
      </div>
      <div style={{ padding: "clamp(20px, 5cqi, 30px)" }}>
        <p style={{ margin: "0 0 16px", fontSize: "19px" }}>
          Movie tickets cost $14 each. A family buys 3 tickets and pays with a
          $50 note. How much change do they get?
        </p>
        <ul
          style={{
            margin: "0",
            padding: "0",
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
          }}
        >
          {MISTAKE_OPTIONS.map(o => (
            <li
              key={o.l}
              style={{
                background: o.bg,
                border: `1.5px solid ${o.line}`,
                borderRadius: "12px",
                padding: "11px 14px",
              }}
            >
              <strong>{o.l}</strong>&nbsp; {o.t}
              {o.tag && (
                <span
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: "700",
                    color: o.ink,
                  }}
                >
                  {o.tag}
                </span>
              )}
            </li>
          ))}
        </ul>
        <h3 style={label}>How to work it out</h3>
        <p style={{ margin: "0" }}>
          3 tickets cost 3 × $14 = $42.
          <br />
          The change is $50 − $42 = $8.
        </p>
        <h3 style={label}>Where children often slip</h3>
        <p style={{ margin: "0" }}>
          They stop after the first step. $42 is what the tickets cost, not the
          change. Go back and read what the question asked for.
        </p>
      </div>
    </article>
  ) as React.ReactElement;
}

/** An example of the parent's result. Ruby is not a real child. */
export function SampleResult() {
  return tidy(
    <article
      style={{
        containerType: "inline-size",
        background: "#FFFFFF",
        color: "#1A1A1A",
        borderRadius: "24px",
        border: "1px solid #DDD8CA",
        boxShadow: "0 22px 54px rgba(60, 50, 130, 0.14)",
        overflow: "hidden",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontSize: "16px",
        lineHeight: "1.5",
        textAlign: "left",
      }}
    >
      <div
        style={{
          background: "#1A1A1A",
          color: "#FFFFFF",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          fontSize: "14px",
          fontWeight: "600",
        }}
      >
        <span>Ruby's practice tests</span>
        <span style={{ color: "#C9C4FF" }}>Sample result</span>
      </div>
      <div style={{ padding: "clamp(20px, 5cqi, 30px)" }}>
        <p style={{ margin: "0 0 4px", fontSize: "15px", color: "#555555" }}>
          Reading practice test, full
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "8px 20px",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontSize: "clamp(32px, 8cqi, 42px)",
              lineHeight: "1.05",
              letterSpacing: "-0.03em",
              fontWeight: "800",
              color: "#534AB7",
            }}
          >
            On track
          </h3>
          <p style={{ margin: "0", fontSize: "16px" }}>
            <strong style={{ fontSize: "24px" }}>74</strong> out of 100, likely
            range 67 to 81
          </p>
        </div>
        <div
          style={{
            margin: "22px 0 6px",
            position: "relative",
            padding: "8px 0",
          }}
          role="img"
          aria-label="Score 74, likely range 67 to 81, in the On track level"
        >
          <div
            style={{
              display: "flex",
              height: "18px",
              borderRadius: "999px",
              overflow: "hidden",
              gap: "3px",
            }}
          >
            <div style={{ width: "40%", background: "#E8E4D8" }}></div>
            <div style={{ width: "25%", background: "#E8E4D8" }}></div>
            <div style={{ width: "20%", background: "#D2CEFA" }}></div>
            <div style={{ width: "15%", background: "#E8E4D8" }}></div>
          </div>
          <div
            style={{
              position: "absolute",
              left: "67%",
              width: "14%",
              top: "8px",
              height: "18px",
              borderRadius: "999px",
              background: "#9C94EA",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              left: "74%",
              top: "2px",
              width: "5px",
              height: "30px",
              marginLeft: "-2px",
              borderRadius: "4px",
              background: "#26215C",
            }}
          ></div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "13px",
            color: "#555555",
            textAlign: "center",
            lineHeight: "1.25",
          }}
        >
          <span style={{ width: "40%" }}>Needs support</span>
          <span style={{ width: "25%" }}>Getting there</span>
          <strong style={{ width: "20%", color: "#26215C" }}>On track</strong>
          <span style={{ width: "15%" }}>Ahead</span>
        </div>
        <p style={{ margin: "22px 0 20px" }}>
          <strong>29 of 39 correct.</strong> Strongest in Finding information.
          Most room to grow in Analysing and evaluating.
        </p>
        <div style={{ display: "grid", gap: "14px" }}>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                fontSize: "15px",
              }}
            >
              <span>Finding information</span>
              <span>
                <strong>79</strong> (11 of 14)
              </span>
            </div>
            <div
              style={{
                height: "10px",
                borderRadius: "99px",
                background: "#EDEAE0",
                marginTop: "6px",
              }}
            >
              <div
                style={{
                  width: "79%",
                  height: "100%",
                  borderRadius: "99px",
                  background: "#6A61CF",
                }}
              ></div>
            </div>
          </div>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                fontSize: "15px",
              }}
            >
              <span>Connecting and interpreting ideas</span>
              <span style={{ whiteSpace: "nowrap" }}>
                <strong>77</strong> (13 of 17)
              </span>
            </div>
            <div
              style={{
                height: "10px",
                borderRadius: "99px",
                background: "#EDEAE0",
                marginTop: "6px",
              }}
            >
              <div
                style={{
                  width: "77%",
                  height: "100%",
                  borderRadius: "99px",
                  background: "#6A61CF",
                }}
              ></div>
            </div>
          </div>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                fontSize: "15px",
              }}
            >
              <span>Analysing and evaluating</span>
              <span style={{ whiteSpace: "nowrap" }}>
                <strong>66</strong> (5 of 8)
              </span>
            </div>
            <div
              style={{
                height: "10px",
                borderRadius: "99px",
                background: "#EDEAE0",
                marginTop: "6px",
              }}
            >
              <div
                style={{
                  width: "66%",
                  height: "100%",
                  borderRadius: "99px",
                  background: "#EF9F27",
                }}
              ></div>
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: "24px",
            background: "#FAEEDA",
            borderRadius: "16px",
            padding: "18px 20px",
          }}
        >
          <h4
            style={{ margin: "0 0 6px", fontSize: "16px", fontWeight: "800" }}
          >
            Skills to work on next
          </h4>
          <ul
            style={{
              margin: "0",
              paddingLeft: "20px",
              fontSize: "15px",
              listStyle: "disc",
            }}
          >
            <li>Analysing the purpose of an ending</li>
            <li>Finding directly stated information in a text</li>
            <li>Inferring a character's hidden plan</li>
          </ul>
        </div>
        <p style={{ margin: "18px 0 0", fontSize: "15px" }}>
          Ruby used 44 of the 50 minutes.
        </p>
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5B5B5B" }}>
          A ClassUp practice guide, not a NAPLAN result or a prediction of one.
        </p>
      </div>
    </article>
  ) as React.ReactElement;
}

const WHITE = {
  bg: "#FFFFFF",
  ink: "#1A1A1A",
  line: "#DDD8CA",
  soft: "#4F4F4F",
  rule: "#E8E4D8",
  isLink: false,
  isText: true,
};

const WAYS = [
  {
    name: "Holiday program",
    tag: "Start here",
    price: "Free",
    per: "until 28 January 2027, no card",
    tests: "1 test a week in each subject",
    more: "Plus the diagnostic, daily practice, Luna or Leo as a coach, and weekly parent emails. First 100 families, then a waiting list.",
    foot: "Take a free test",
    isLink: true,
    isText: false,
    bg: "#534AB7",
    ink: "#FFFFFF",
    line: "#534AB7",
    soft: "#E6E3FF",
    rule: "#7C74D4",
    tagBg: "#FFFFFF",
    tagInk: "#534AB7",
  },
  {
    ...WHITE,
    name: "Practice Test Pass",
    tag: "Coming soon",
    tagBg: "#FAEEDA",
    tagInk: "#7A4705",
    price: "$29",
    per: "paid once, for one child",
    tests: "Shows where your child stands",
    more: "Up to 12 tests a week, 4 in each subject, until 22 March 2027. Tests only, no coach. Does not renew. Not for you? Ask within 30 days of buying, and before 10 March 2027, and we refund the $29. Move to the Coach Plan and it comes off your first month.",
    foot: "Want it now? Email rahul@classup.com.au and we will set it up.",
  },
  {
    ...WHITE,
    name: "ClassUp Coach Plan",
    tag: "From 29 Jan",
    tagBg: "#EEEDFE",
    tagInk: "#534AB7",
    price: "$59",
    per: "a month, cancel any time",
    tests: "Helps your child improve",
    more: "Luna or Leo, their own AI coach, takes them through daily practice and writes to you twice a week. Up to 4 tests a week in each subject included. Each extra child $49 a month.",
    foot: "New families start with a 7-day free trial.",
  },
];

export function WaysToGetTests() {
  return tidy(
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        color: "#1A1A1A",
        fontSize: "16px",
        lineHeight: "1.5",
        textAlign: "left",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "20px",
        }}
      >
        {WAYS.map((w, i) => (
          <React.Fragment key={i}>
            <article
              style={{
                background: w.bg,
                color: w.ink,
                border: `1.5px solid ${w.line}`,
                borderRadius: "24px",
                padding: "28px",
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
                  minHeight: "30px",
                }}
              >
                <h3
                  style={{ margin: "0", fontSize: "18px", fontWeight: "800" }}
                >
                  {w.name}
                </h3>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: "700",
                    borderRadius: "99px",
                    padding: "5px 11px",
                    background: w.tagBg,
                    color: w.tagInk,
                  }}
                >
                  {w.tag}
                </span>
              </div>
              <div
                style={{
                  marginTop: "14px",
                  display: "flex",
                  alignItems: "baseline",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <strong
                  style={{
                    fontSize: "46px",
                    lineHeight: "1",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {w.price}
                </strong>
                <span style={{ fontSize: "15px", color: w.soft }}>{w.per}</span>
              </div>
              <p
                style={{
                  margin: "20px 0 0",
                  paddingTop: "18px",
                  borderTop: `1px solid ${w.rule}`,
                  fontSize: "21px",
                  fontWeight: "800",
                  lineHeight: "1.25",
                }}
              >
                {w.tests}
              </p>
              <p style={{ margin: "10px 0 22px", color: w.soft }}>{w.more}</p>
              <div style={{ marginTop: "auto" }}>
                {w.isLink && (
                  <>
                    <a
                      href={FREE_TEST_URL}
                      style={{
                        display: "block",
                        textAlign: "center",
                        background: "#FFFFFF",
                        color: "#1A1A1A",
                        fontWeight: "700",
                        borderRadius: "999px",
                        padding: "15px 20px",
                        textDecoration: "none",
                      }}
                    >
                      {w.foot}
                    </a>
                  </>
                )}
                {w.isText && (
                  <>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        fontWeight: "600",
                        color: w.ink,
                      }}
                    >
                      {w.foot}
                    </p>
                  </>
                )}
              </div>
            </article>
          </React.Fragment>
        ))}
      </div>
      <p style={{ margin: "22px 0 0", fontSize: "16px", color: "#444444" }}>
        <strong style={{ color: "#1A1A1A" }}>
          Not in the program, and no pass or plan?
        </strong>{" "}
        Every child's first full test is still free, in the subject they choose.
        A full or short test counts as one, and the week starts on Monday.
        Prices include GST.
      </p>
    </div>
  ) as React.ReactElement;
}

/** Home page section. */
export function PracticeTestsHomeSection() {
  return tidy(
    <div className="pt-page">
      <section
        style={{
          background: "#EEEDFE",
          padding: "clamp(52px, 6.4cqi, 92px) clamp(20px, 5cqi, 70px)",
        }}
      >
        <div
          style={{
            maxWidth: "1036px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(36px, 5cqi, 76px)",
            alignItems: "center",
          }}
        >
          <div style={{ flex: "1 1 340px", minWidth: "0" }}>
            <h2
              style={{
                margin: "0 0 16px",
                fontSize: "clamp(34px, 4.2cqi, 54px)",
                lineHeight: "1.04",
                letterSpacing: "-0.035em",
                fontWeight: "800",
              }}
            >
              Now with practice tests. Clock and all.
            </h2>
            <p
              style={{
                margin: "0 0 22px",
                fontSize: "18px",
                color: "#444444",
                maxWidth: "32em",
              }}
            >
              NAPLAN-style tests in Numeracy, Reading and Language Conventions
              for Years 5 and 7. Your child gets used to the test at home. You
              get an honest result the moment they hand it in.
            </p>
            <ul
              style={{
                margin: "0 0 28px",
                padding: "0",
                listStyle: "none",
                fontSize: "17px",
              }}
            >
              <li style={{ padding: "4px 0 4px 26px", position: "relative" }}>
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
                Full tests from 45 to 65 minutes, or a short one in about half
                the time
              </li>
              <li style={{ padding: "4px 0 4px 26px", position: "relative" }}>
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
                Your child sees what went well. The level is only for you.
              </li>
              <li style={{ padding: "4px 0 4px 26px", position: "relative" }}>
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
                1 a week in each subject in the free holiday program
              </li>
            </ul>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px 24px",
                alignItems: "center",
              }}
            >
              <a
                href="/holiday"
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
                Claim your free place
              </a>
              <a
                href="/naplan-practice-tests"
                style={{
                  color: "#3B3391",
                  fontWeight: "700",
                  fontSize: "17px",
                  padding: "12px 0",
                }}
              >
                See how the tests work
              </a>
            </div>
            <p
              style={{ margin: "14px 0 0", fontSize: "15px", color: "#555555" }}
            >
              Free until 28 January 2027. No card.
            </p>
          </div>
          <div style={{ flex: "1.35 1 340px", minWidth: "0" }}>
            <div className="pt-wide">
              <div>
                <div
                  style={{
                    position: "relative",
                    width: "90%",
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
                        width={1600}
                        height={900}
                        alt="Reading practice test screen: a story called The Last Ferry beside a question with four answers, 34 minutes 24 seconds left, question 14 of 39"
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
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "18px",
                    padding: "16px 20px",
                    boxShadow: "0 18px 44px rgba(60, 50, 130, 0.22)",
                    position: "relative",
                    width: "330px",
                    margin: "-46px 0 0 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                      fontSize: "14px",
                      color: "#555555",
                    }}
                  >
                    <span>Reading, Year 5</span>
                    <strong style={{ color: "#534AB7" }}>Sample result</strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      gap: "2px 14px",
                    }}
                  >
                    <strong
                      style={{
                        fontSize: "30px",
                        letterSpacing: "-0.03em",
                        color: "#534AB7",
                      }}
                    >
                      On track
                    </strong>
                    <span>
                      <strong style={{ fontSize: "20px" }}>74</strong> out of
                      100, likely range 67 to 81
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-narrow">
              <div>
                <div
                  style={{
                    width: "262px",
                    margin: "0 auto",
                    background: "#1D1D20",
                    borderRadius: "34px",
                    padding: "11px",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ borderRadius: "24px", overflow: "hidden" }}>
                    <img
                      src="/images/practice-tests/reading-phone-top.webp"
                      width={560}
                      height={919}
                      alt="Reading practice test on a phone, with 34 minutes 23 seconds left"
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
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "18px",
                    padding: "16px 20px",
                    boxShadow: "0 18px 44px rgba(60, 50, 130, 0.22)",
                    position: "relative",
                    margin: "-56px 0 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                      fontSize: "14px",
                      color: "#555555",
                    }}
                  >
                    <span>Reading, Year 5</span>
                    <strong style={{ color: "#534AB7" }}>Sample result</strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      gap: "2px 14px",
                    }}
                  >
                    <strong
                      style={{
                        fontSize: "30px",
                        letterSpacing: "-0.03em",
                        color: "#534AB7",
                      }}
                    >
                      On track
                    </strong>
                    <span>
                      <strong style={{ fontSize: "20px" }}>74</strong> out of
                      100, likely range 67 to 81
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  ) as React.ReactElement;
}

export type FaqItem = { q: string; a: string };

/** Answers stay in the page when closed, so search engines and find-in-page can read them. */
export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = React.useState<Record<number, boolean>>({ 0: true });
  return tidy(
    <div>
      {items.map((f, i) => (
        <div key={f.q} style={{ borderTop: "1px solid #D9D4C5" }}>
          <h3 style={{ margin: 0 }}>
            <button
              type="button"
              onClick={() => setOpen(o => ({ ...o, [i]: !o[i] }))}
              aria-expanded={!!open[i]}
              aria-controls={`faq-${i}`}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                gap: "20px",
                alignItems: "center",
                background: "none",
                border: 0,
                padding: "15px 0",
                font: "inherit",
                fontSize: "18px",
                fontWeight: 700,
                color: "#1A1A1A",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span>{f.q}</span>
              <span
                aria-hidden="true"
                style={{
                  color: "#534AB7",
                  fontSize: "24px",
                  lineHeight: "1",
                  flex: "none",
                }}
              >
                {open[i] ? "\u2212" : "+"}
              </span>
            </button>
          </h3>
          <p
            id={`faq-${i}`}
            hidden={!open[i]}
            style={{
              margin: "0 0 20px",
              color: "#444444",
              fontSize: "17px",
              maxWidth: "44em",
            }}
          >
            {f.a}
          </p>
        </div>
      ))}
    </div>
  ) as React.ReactElement;
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
