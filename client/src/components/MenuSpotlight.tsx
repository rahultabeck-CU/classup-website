// The two things we want a parent to do, made to be noticed: talk to a coach, take a free test.
// Faces and a running clock do the work; the plain links beside them stay quiet.
import React from "react";
import { Link, useLocation } from "wouter";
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

/** Laptop menu: plain links with a small picture and a soft tint. Nothing opens on hover. */
export function SpotlightLinks() {
  const [location] = useLocation();
  return (
    <span className="ms-links">
      <Link
        href={COACH}
        className="ms-pill ms-coach"
        aria-current={location === COACH ? "page" : undefined}
      >
        <Faces />
        Try the coach
      </Link>
      <Link
        href={TESTS}
        className="ms-pill ms-tests"
        aria-current={location === TESTS ? "page" : undefined}
      >
        <Clock />
        Practice tests
      </Link>
    </span>
  );
}

/** Phones and iPads: the same two, side by side under the bar, because the menu itself is hidden there. */
export function SpotlightCards() {
  const [location] = useLocation();
  if (location === COACH || location === TESTS) return null;
  return (
    <div className="ms-cards">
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
