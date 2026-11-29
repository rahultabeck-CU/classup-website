import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// ============================================================
// /blog/is-naplan-practice-worth-it
// Answer-first post. Honest claims only: no outcome promises,
// no invented statistics, no em dashes. Australian English.
// ============================================================

const PAGE_FAQ = [
  {
    question: "Is NAPLAN practice worth it?",
    answer:
      "A little, if it is the right kind. Getting to know the online format and finding the one or two topics that are wobbly is worth a few short sessions. Long, repetitive drilling is not, and no amount of practice can promise a particular result.",
  },
  {
    question: "How much NAPLAN practice should a Year 5 or Year 7 child do?",
    answer:
      "Short and regular beats long and rare. Two or three sessions of 15 to 30 minutes a week is plenty for most children, and it should stop feeling like a chore before it stops being useful.",
  },
  {
    question: "Can practice make NAPLAN anxiety worse?",
    answer:
      "It can. Treating NAPLAN as a high-stakes event, timing every session or comparing scores can raise a child's worry. Keep practice low-key, focus on understanding mistakes, and talk about NAPLAN as a snapshot.",
  },
  {
    question: "What is the best way to practise for NAPLAN?",
    answer:
      "Find the gaps first, then practise those. A short diagnostic or a look at recent schoolwork tells you where to spend time, so you are not working through topics your child already knows well.",
  },
  {
    question: "Is free NAPLAN practice good enough?",
    answer:
      "Free official materials are a good way to see the format and question styles. What they cannot tell you is which skills your own child is missing, which is where a diagnostic is more useful than more questions.",
  },
  {
    question: "When are NAPLAN 2027 tests?",
    answer:
      "NAPLAN 2027 runs from 10 to 22 March, a few weeks into Term 1. That makes the summer holidays a quiet, low-pressure window for a little preparation.",
  },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.classup.com.au/blog" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Is NAPLAN practice worth it?",
        item: "https://www.classup.com.au/blog/is-naplan-practice-worth-it",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Is NAPLAN practice worth it? An honest answer for parents",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: { "@type": "Organization", name: "ClassUp" },
    publisher: { "@type": "Organization", name: "ClassUp", url: "https://www.classup.com.au" },
    mainEntityOfPage: "https://www.classup.com.au/blog/is-naplan-practice-worth-it",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PAGE_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

const H2: React.CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontSize: "clamp(24px, 3.4vw, 36px)",
  fontWeight: 800,
  color: "#1A1A1A",
  lineHeight: 1.2,
  marginBottom: 16,
  maxWidth: 760,
};

const P: React.CSSProperties = {
  fontSize: 17,
  color: "#444",
  lineHeight: 1.75,
  maxWidth: 720,
  marginBottom: 18,
};

const LINK: React.CSSProperties = {
  color: "#534AB7",
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: 2,
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
      {items.map((item) => (
        <li key={item.slice(0, 24)} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ color: "#7F77DD", fontWeight: 800, marginTop: 1 }}>&bull;</span>
          <span style={{ fontSize: 16, color: "#444", lineHeight: 1.7 }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BlogPostIsNaplanPracticeWorthIt() {
  return (
    <PageLayout>
      <SEO
        title="Is NAPLAN Practice Worth It? An Honest Answer for Parents | ClassUp"
        description="Is NAPLAN practice worth it? A short, honest answer: a little, if it is targeted. What helps, what does not, and how much to do before NAPLAN 2027."
        canonicalPath="/blog/is-naplan-practice-worth-it"
        schemaMarkup={SCHEMA}
      />

      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 48px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 20 }}>
            <Link href="/blog" style={{ fontSize: 13, color: "#7F77DD", textDecoration: "none", fontWeight: 600 }}>
              &larr; All posts
            </Link>
          </nav>
          <div className="cu-eyebrow mb-4">NAPLAN</div>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px, 4.6vw, 52px)",
              fontWeight: 800,
              color: "#1A1A1A",
              lineHeight: 1.12,
              marginBottom: 20,
              maxWidth: 820,
            }}
          >
            Is NAPLAN practice <em style={{ fontStyle: "italic", color: "#7F77DD" }}>worth it?</em>
          </h1>
          <p style={{ fontSize: 19, color: "#1A1A1A", lineHeight: 1.65, maxWidth: 720, marginBottom: 16, fontWeight: 600 }}>
            A little, if it is the right kind. A few short sessions to learn the online format and find the one or two topics
            that are wobbly are worth it. Hours of repetitive drilling are not.
          </p>
          <p style={{ fontSize: 13, color: "#888" }}>November 2026 &middot; 5 min read</p>
        </div>
      </section>

      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>The short answer</h2>
          <p style={P}>
            NAPLAN is a snapshot of what your child can do on a particular day in March. It is not a pass or fail test, and
            no amount of practice can promise a particular result. Practice is worth your time when it does two things: it makes
            the test format familiar, and it shows you where your child is genuinely stuck. Beyond that, extra questions give
            you less and less.
          </p>
          <p style={P}>
            NAPLAN 2027 runs from 10 to 22 March, a few weeks into Term 1. If your child is in Year 4 or Year 6 right now,
            that means they will sit it as a Year 5 or Year 7 student, so the summer holidays are a calm window to do a little
            and enjoy the rest. See our{" "}
            <Link href="/blog/naplan-2027-dates" style={LINK}>NAPLAN 2027 dates guide</Link> for the detail.
          </p>

          <h2 style={H2}>When practice helps</h2>
          <Bullets
            items={[
              "The format is new. Sitting a test on a screen, with multiple choice and typed answers, is different from paper. A short session or two removes the surprise.",
              "You know where the gap is. Fixing one real weakness, such as fractions or multi-step word problems, is worth far more than repeating topics your child already knows.",
              "Your child understands their mistakes. Looking at why an answer was wrong, and what the tempting wrong option was built from, is where learning happens.",
              "It is short and regular. Two or three sessions of 15 to 30 minutes a week is plenty for most children.",
            ]}
          />

          <h2 style={H2}>When it does not help</h2>
          <Bullets
            items={[
              "Doing more questions without checking which skills are missing. A pile of worksheets tells you a score, not a reason.",
              "Timing everything and comparing scores. This can turn a snapshot into a source of worry.",
              "Long sessions in the holidays that leave a child tired of maths and reading before the school year starts.",
              "Practising topics your child already handles well because they feel good to get right.",
            ]}
          />

          <h2 style={H2}>A sensible amount for the summer holidays</h2>
          <p style={P}>
            Rest first. Then, for Year 5 and Year 7 families, a simple plan is enough: one short check to see where your child
            stands, two or three light sessions a week on the areas that came up, and plenty of reading for fun. If a week gets
            busy, skip it. Our{" "}
            <Link href="/blog/summer-holiday-naplan-practice" style={LINK}>summer holiday plan</Link> sets this out step by step, and{" "}
            <Link href="/blog/free-naplan-practice" style={LINK}>free NAPLAN practice</Link> explains which official resources are worth
            using.
          </p>

          <h2 style={H2}>How to tell what to practise</h2>
          <p style={P}>
            Start with evidence, not guesses. Recent schoolwork, teacher comments and a short diagnostic can all point to the
            same one or two areas. ClassUp's free diagnostic covers{" "}
            <Link href="/naplan-year-5-numeracy" style={LINK}>Year 5 numeracy</Link>,{" "}
            <Link href="/naplan-year-5-reading" style={LINK}>reading</Link> and{" "}
            <Link href="/naplan-year-5-language-conventions" style={LINK}>language conventions</Link>, with{" "}
            <Link href="/naplan-year-7" style={LINK}>Year 7</Link> equivalents. The report tells you plainly where your child is
            doing well and where they are not, including when the news is not great.
          </p>
          <p style={P}>
            This summer, ClassUp is running a free holiday program for Year 5 and Year 7 families. The first 100 families get a
            place, and after that sign-ups join a queue. There is no card needed, and your child's first name is all we ask for.
          </p>

          <div style={{ marginTop: 24 }}>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              {CTA_LABEL} &#8594;
            </a>
          </div>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={H2}>Frequently asked questions</h2>
          <div style={{ marginTop: 24 }}>
            <FAQAccordion items={PAGE_FAQ} defaultOpenIndexes={[0, 1]} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
