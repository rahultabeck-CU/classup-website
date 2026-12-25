// The two things we want a parent to do, made to be noticed: talk to a coach, take a free test.
// Faces and a running clock do the work; the plain links beside them stay quiet.
import React from "react";
import { Link, useLocation } from "wouter";
import { FREE_TEST_URL } from "@/components/practice/PracticeTestParts";
import "./menu-spotlight.css";

const COACH = "/try-the-coach";
const TESTS = "/naplan-practice-tests";

function Faces() {
  return (
    <span className="ms-faces" aria-hidden="true">
      <img src="/images/menu/luna-face.webp" alt="" width={36} height={36} />
      <img src="/images/menu/leo-face.webp" alt="" width={36} height={36} />
    </span>
  );
}

/** A test clock with the hand part-way round, like the one on the real test screen. */
function Clock() {
  return (
    <svg className="ms-clock" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16.5" className="ms-clock-face" />
      <circle
        cx="20"
        cy="20"
        r="16.5"
        pathLength={100}
        className="ms-clock-left"
      />
      <path d="M20 11v9l5.500 3.500" className="ms-clock-hands" />
    </svg>
  );
}

function CoachPanel() {
  return (
    <div className="ms-panel ms-panel-coach">
      <div className="ms-panel-art">
        <img
          src="/images/menu/luna-wave.webp"
          alt="Luna, waving"
          width={150}
          height={158}
          loading="lazy"
        />
        <img
          src="/images/menu/leo-wink.webp"
          alt="Leo, giving a thumbs up"
          width={150}
          height={158}
          loading="lazy"
        />
      </div>
      <p className="ms-panel-h">Ask them for the answer. See what happens.</p>
      <div className="ms-chat">
        <span className="ms-you">Can you just tell me the answer?</span>
        <span className="ms-luna">
          Let's find it together. What is the question asking for?
        </span>
      </div>
      <p className="ms-panel-p">
        Talk out loud, like your child would. Free, no&nbsp;sign&#8209;up, for&nbsp;adults.
      </p>
      <span className="ms-panel-links">
        <Link href={COACH} className="ms-go">
          Talk to Luna or Leo
        </Link>
        <Link href="/coaches" className="ms-more">
          Meet them first
        </Link>
      </span>
    </div>
  );
}

function TestsPanel() {
  return (
    <div className="ms-panel ms-panel-tests">
      <div className="ms-ticket" aria-hidden="true">
        <span className="ms-ticket-top">
          <span>31:08</span>
          <span>17 of 42</span>
        </span>
        <span className="ms-ticket-q">
          Movie tickets cost $14 each. A family buys 3 and pays with a $50 note.
          How much change?
        </span>
        <span className="ms-ticket-a">
          <i>$8</i>
          <i className="on">$42</i>
        </span>
      </div>
      <p className="ms-panel-h">Would your child stop one step early?</p>
      <p className="ms-panel-p">
        Find out before March. A timed test for Year 5 or Year 7, with every
        mistake explained. The first full test is free, no card.
      </p>
      <span className="ms-panel-links">
        <a href={FREE_TEST_URL} className="ms-go">
          Take a free test
        </a>
        <Link href={TESTS} className="ms-more">
          See inside
        </Link>
      </span>
    </div>
  );
}

/** Laptop menu: two pills that open a preview on hover or keyboard focus. */
export function SpotlightLinks() {
  const [location] = useLocation();
  return (
    <div className="ms-links">
      <div className="ms-item">
        <Link
          href={COACH}
          className="ms-pill ms-coach"
          aria-current={location === COACH ? "page" : undefined}
        >
          <Faces />
          <span className="ms-text">
            <strong>Try the coach</strong>
            <small>Talk to Luna or Leo</small>
          </span>
        </Link>
        <CoachPanel />
      </div>
      <div className="ms-item">
        <Link
          href={TESTS}
          className="ms-pill ms-tests"
          aria-current={location === TESTS ? "page" : undefined}
        >
          <Clock />
          <span className="ms-text">
            <strong>Practice tests</strong>
            <small>First full test free</small>
          </span>
        </Link>
        <TestsPanel />
      </div>
    </div>
  );
}

/** Phones and iPads: the same two, side by side under the bar, because the menu itself is hidden there. */
export function SpotlightCards({ always = false }: { always?: boolean }) {
  const [location] = useLocation();
  if (!always && (location === COACH || location === TESTS)) return null;
  return (
    <div className={always ? "ms-cards ms-cards-menu" : "ms-cards"}>
      <Link href={COACH} className="ms-card ms-coach">
        <Faces />
        <span className="ms-text">
          <strong>Try the coach</strong>
          <small>Talk to Luna or Leo</small>
        </span>
      </Link>
      <Link href={TESTS} className="ms-card ms-tests">
        <Clock />
        <span className="ms-text">
          <strong>Practice tests</strong>
          <small>First full test free</small>
        </span>
      </Link>
    </div>
  );
}
