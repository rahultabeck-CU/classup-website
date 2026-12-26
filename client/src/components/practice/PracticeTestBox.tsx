import React from "react";
import { Link } from "wouter";
import "./practice-tests.css";
import { tidy } from "@/lib/tidyText";
import { FREE_TEST_URL } from "@/components/practice/PracticeTestParts";

type Subject = "numeracy" | "reading" | "conventions" | "any";

const SHOTS: Record<Subject, { src: string; w: number; h: number; alt: string }> = {
  numeracy: {
    src: "/images/practice-tests/numeracy-phone.webp",
    w: 560,
    h: 919,
    alt: "ClassUp numeracy practice test with a clock and four answers to choose from",
  },
  any: {
    src: "/images/practice-tests/numeracy-phone.webp",
    w: 560,
    h: 919,
    alt: "ClassUp numeracy practice test with a clock and four answers to choose from",
  },
  reading: {
    src: "/images/practice-tests/reading-phone-top.webp",
    w: 560,
    h: 919,
    alt: "ClassUp reading practice test with a clock and a story to read",
  },
  conventions: {
    src: "/images/practice-tests/spelling-phone.webp",
    w: 560,
    h: 919,
    alt: "ClassUp spelling practice test where a child plays a word and types it",
  },
};

const NAMES: Record<Subject, string> = {
  numeracy: "numeracy",
  reading: "reading",
  conventions: "language conventions",
  any: "",
};

/** Practice test offer inside a guide or blog post. */
export function PracticeTestBox({
  subject = "any",
  year,
}: {
  subject?: Subject;
  year?: 5 | 7;
}) {
  const shot = SHOTS[subject];
  const name = NAMES[subject];
  const to = year ? `/naplan-year-${year}-practice-tests` : "/naplan-practice-tests";
  return tidy(
    <aside className="ptb" aria-label="ClassUp practice tests">
      <Link href={to} className="ptb-shot" aria-label="See ClassUp practice tests">
        <img src={shot.src} width={shot.w} height={shot.h} loading="lazy" decoding="async" alt={shot.alt} />
      </Link>
      <div className="ptb-text">
        <p className="ptb-h">Try a timed {name ? `${name} ` : ""}test at home</p>
        <p className="ptb-p">
          See the result as soon as they finish, with every mistake explained.
          Your child's first full test is free. No card.
        </p>
        <div className="ptb-acts">
          <a href={FREE_TEST_URL} className="ptb-btn">
            Take a free test
          </a>
          <Link href={to} className="ptb-link">
            {year ? `Year ${year} practice tests` : "How the tests work"}
          </Link>
        </div>
      </div>
    </aside>
  ) as React.ReactElement;
}
