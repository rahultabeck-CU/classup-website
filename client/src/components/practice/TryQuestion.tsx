import React, { useState } from "react";
import "./practice-tests.css";
import { tidy } from "@/lib/tidyText";
import { FREE_TEST_URL } from "@/components/practice/PracticeTestParts";

// One question a parent can answer on the page, set out like the app's test screen and then explained
// the way the parent's result explains a missed question. Written for the website; no sign-up.

export type TryItem = {
  year: 5 | 7;
  subject: string;
  question: string;
  options: { l: string; t: string }[];
  right: string;
  /** What each other answer usually means. */
  slips: Record<string, string>;
  working: string[];
};

export const TRY_ITEMS: Record<5 | 7, TryItem> = {
  5: {
    year: 5,
    subject: "Numeracy",
    question:
      "Movie tickets cost $14 each. A family buys 3 tickets and pays with a $50 note. How much change do they get?",
    options: [
      { l: "A", t: "$8" },
      { l: "B", t: "$36" },
      { l: "C", t: "$42" },
      { l: "D", t: "$92" },
    ],
    right: "A",
    slips: {
      B: "$36 is the change after buying one ticket. The family buys 3.",
      C: "$42 is what the tickets cost, not the change. Many children stop after the first step.",
      D: "$92 adds the tickets to the $50. The change is what is left over.",
    },
    working: ["3 tickets cost 3 × $14 = $42.", "The change is $50 − $42 = $8."],
  },
  7: {
    year: 7,
    subject: "Numeracy",
    question:
      "A jacket costs $80. In a sale, the price is reduced by 25%. What is the sale price?",
    options: [
      { l: "A", t: "$20" },
      { l: "B", t: "$55" },
      { l: "C", t: "$60" },
      { l: "D", t: "$105" },
    ],
    right: "C",
    slips: {
      A: "$20 is how much comes off, not the sale price. Many children stop after the first step.",
      B: "$55 takes away 25 dollars. The sale takes away 25 per cent.",
      D: "$105 adds 25 to the price. A sale makes it less.",
    },
    working: ["25% of $80 is $80 ÷ 4 = $20.", "The sale price is $80 − $20 = $60."],
  },
};

export function TryQuestion({ year }: { year: 5 | 7 }) {
  const item = TRY_ITEMS[year];
  const [picked, setPicked] = useState<string | null>(null);
  const right = picked === item.right;
  const answer = item.options.find(o => o.l === item.right)!;

  return tidy(
    <article className="tq" aria-label={`Sample Year ${year} ${item.subject} question`}>
      <div className="tq-bar">
        <span>
          Year {year} {item.subject}
        </span>
        <span className="tq-tag">Try one now</span>
      </div>
      <div className="tq-body">
        <p className="tq-q">{item.question}</p>
        <div className="tq-opts" role="group" aria-label="Answers">
          {item.options.map(o => {
            const state = !picked
              ? ""
              : o.l === item.right
                ? " is-right"
                : o.l === picked
                  ? " is-picked"
                  : " is-off";
            return (
              <button
                key={o.l}
                type="button"
                className={`tq-opt${state}`}
                aria-pressed={picked === o.l}
                onClick={() => setPicked(o.l)}
              >
                <span className="tq-dot" aria-hidden="true" />
                <span>{o.t}</span>
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          {picked ? (
            <div className="tq-why">
              <h3>{right ? `Yes, ${answer.t}.` : `Not quite. It's ${answer.t}.`}</h3>
              {!right && <p>{item.slips[picked]}</p>}
              <h4>How to work it out</h4>
              <p>
                {item.working.map((w, i) => (
                  <span key={i} className="tq-step">
                    {w}
                  </span>
                ))}
              </p>
              {right && (
                <>
                  <h4>Where children often slip</h4>
                  <p>{item.slips[year === 5 ? "C" : "A"]}</p>
                </>
              )}
              <p className="tq-next">
                You get this for every question your child misses.{" "}
                <a href={FREE_TEST_URL}>Take a free test</a>
              </p>
            </div>
          ) : (
            <p className="tq-hint">Pick an answer to see how we explain it.</p>
          )}
        </div>
      </div>
    </article>
  ) as React.ReactElement;
}
