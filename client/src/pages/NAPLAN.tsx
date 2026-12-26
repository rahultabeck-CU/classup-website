import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion, EmailCapture } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// ============================================================
// /naplan -- Full depth at eval bar
// Expanded key facts. What NAPLAN is not. Common misconceptions.
// ============================================================

const NAPLAN_DOMAINS = [
  {
    title: "Numeracy",
    href: "/naplan-year-5-numeracy",
    desc: "Number, algebra, measurement, space, statistics, and probability. No calculator at Year 5; Years 7 and 9 open with a short non-calculator section before an on-screen calculator unlocks.",
    color: "#EEEDFE",
    textColor: "#534AB7",
    pill: "#5D54C2",
  },
  {
    title: "Reading",
    href: "/naplan-year-5-reading",
    desc: "Locating, integrating, and analysing information across narrative and informational texts. Includes persuasive texts from Year 5.",
    color: "#EAF3DE",
    textColor: "#4A7515",
    pill: "#4A7515",
  },
  {
    title: "Language Conventions",
    href: "/naplan-year-5-language-conventions",
    desc: "Spelling, grammar, and punctuation. Includes audio dictation in the online test. Spelling is the most commonly underestimated section.",
    color: "#FAEEDA",
    textColor: "#8A4B00",
    pill: "#9A5700",
  },
  {
    title: "Writing",
    href: "/naplan/writing",
    desc: "One extended writing piece, persuasive or narrative. The type is revealed on the day. 42 minutes. No word limit. Marked on 10 criteria.",
    color: "#FFFFFF",
    textColor: "#444",
    pill: "#6B675C",
  },
];

const NAPLAN_FAQ = [
  {
    question: "When is NAPLAN held?",
    answer: "NAPLAN is held in March each year, typically the second or third week. The exact dates are set by ACARA and published on the NAPLAN website. Schools notify families at least 4 weeks in advance.",
  },
  {
    question: "Is NAPLAN pass or fail?",
    answer: "No. NAPLAN is not pass or fail. Since 2023, results are reported as one of four proficiency levels: Exceeding, Strong, Developing, or Needs additional support. These describe where a child sits against the expected level for their year, not a pass mark. Most children sit in the Strong or Developing levels.",
  },
  {
    question: "Does NAPLAN affect my child's school record?",
    answer: "NAPLAN results are reported to parents, schools, and ACARA. They are not part of your child's formal school record in the same way as report cards. However, some schools use NAPLAN results to inform support programs, extension classes, or subject selection. Check with your school.",
  },
  {
    question: "Can my child be exempt from NAPLAN?",
    answer: "Yes. A student with significant disability, or from a language background other than English who has been in Australia for less than a year, may be exempt. Students with disability may also be eligible for adjustments (extra time, assistive technology). Contact your school for details.",
  },
  {
    question: "What is the adaptive online format?",
    answer: "NAPLAN is sat online, and the reading, numeracy and conventions of language tests are adaptive: the questions get harder or easier based on your child's responses. Writing is one set task. Two children in the same class may see very different questions. The adaptive format is more accurate than a fixed paper test: it can measure a wider range of ability levels.",
  },
  {
    question: "What are the proficiency levels?",
    answer: "Since 2023, ACARA reports NAPLAN results as one of four proficiency levels: Exceeding, Strong, Developing, or Needs additional support. This replaced the old ten-band scale and the old minimum-standard benchmark, which have both been retired. 'Strong' and 'Exceeding' indicate a child is meeting or exceeding the expected level for their year; 'Developing' and 'Needs additional support' indicate where extra help may be useful.",
  },
];


const NAPLAN_HUB_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.classup.com.au/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "NAPLAN",
        "item": "https://www.classup.com.au/naplan"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is NAPLAN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NAPLAN is Australia's National Assessment Program for Literacy and Numeracy. It is sat by students in Years 3, 5, 7, and 9 in May each year. It tests four domains: Numeracy, Reading, Language Conventions (spelling, grammar, punctuation), and Writing."
        }
      },
      {
        "@type": "Question",
        "name": "What year levels sit NAPLAN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Students in Years 3, 5, 7, and 9 sit NAPLAN. ClassUp currently covers Year 5 and Year 7 in depth."
        }
      },
      {
        "@type": "Question",
        "name": "What does NAPLAN actually test?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NAPLAN tests four domains: Numeracy (number, algebra, measurement, space, statistics, probability), Reading (comprehension of written texts), Language Conventions (spelling, grammar, punctuation), and Writing (one extended response marked on six criteria)."
        }
      },
      {
        "@type": "Question",
        "name": "How are NAPLAN results reported?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Since 2023, NAPLAN results are reported as one of four proficiency levels: Exceeding, Strong, Developing, or Needs additional support. This replaced the old ten-band scale and the old minimum-standard benchmark. The levels describe where a child sits against the expected level for their year."
        }
      },
      {
        "@type": "Question",
        "name": "Is NAPLAN compulsory?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NAPLAN participation is expected but parents can withdraw their child by submitting a written request to the school before the test window. The test is not compulsory in the legal sense but most schools strongly encourage participation."
        }
      }
    ]
  }
];
export default function NAPLAN() {
  return (
    <PageLayout>
      <SEO
        title="What NAPLAN actually tests | ClassUp"
        description="NAPLAN is Australia's national literacy and numeracy assessment for Years 3, 5, 7, and 9. Here is what it tests, what it does not test, and what the results mean."
        canonicalPath="/naplan"
      
        schemaMarkup={NAPLAN_HUB_SCHEMA}
      />
      <section className="cu-section" style={{ paddingTop: 32 }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <div className="cu-eyebrow mb-4">NAPLAN EXPLAINED</div>
          <h1 className="cu-h1 mb-4">
            What NAPLAN actually{" "}
            <em className="cu-italic-accent">tests.</em>
          </h1>
          <p className="cu-body-large mb-6" style={{ maxWidth: 680 }}>
            NAPLAN is Australia's national literacy and numeracy assessment. It's sat by students in Years 3,
            5, 7, and 9. ClassUp covers Year 5 and Year 7 in depth. Here is what you need to know, including what NAPLAN is not.
          </p>

          {/* What NAPLAN is not */}
          <div className="cu-card-large" style={{ padding: "32px 40px", marginBottom: 40 }}>
            <div className="cu-eyebrow mb-4">WHAT NAPLAN IS NOT</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }} className="not-grid">
              {[
                { title: "Not an IQ test", body: "NAPLAN tests specific literacy and numeracy skills. It does not measure intelligence, creativity, or potential. A child can score below the national average in NAPLAN and be exceptionally capable in other ways.", color: "#FAEEDA", textColor: "#8A4B00" },
                { title: "Not a school report", body: "NAPLAN is a national standardised test. It measures your child's skills against the expected level for their year, not relative to their class. A child in a high-performing school might reach the Strong or Exceeding level and still sit below their class average.", color: "#EEEDFE", textColor: "#534AB7" },
                { title: "Not a verdict", body: "NAPLAN is a snapshot. It measures where your child is on a specific set of skills on a specific day. It does not predict their future academic performance. It does not determine their worth. It is useful data, not a judgement.", color: "#EAF3DE", textColor: "#4A7515" },
              ].map((item) => (
                <div key={item.title} style={{ background: item.color, borderRadius: 14, padding: "18px 20px" }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#1A1A1A", marginBottom: 8 }}>{item.title}</div>
                  <p style={{ fontSize: 13, color: item.textColor, lineHeight: 1.65, margin: 0 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Year links */}
          <div className="cu-eyebrow mb-4">BY YEAR LEVEL</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 48 }} className="year-grid">
            {[
              {
                year: "Year 5",
                href: "/naplan-year-5",
                desc: "The first NAPLAN year most parents pay close attention to. Results help identify where a child needs support before high school. Results are reported as four proficiency levels: Exceeding, Strong, Developing, or Needs additional support.",
                color: "#EEEDFE",
                textColor: "#534AB7",
                detail: "Numeracy, Reading, Language Conventions, Writing",
              },
              {
                year: "Year 7",
                href: "/naplan-year-7",
                desc: "The first NAPLAN of high school, with a real step up in difficulty. Results are reported as four proficiency levels, Exceeding, Strong, Developing, or Needs additional support, and give a snapshot as secondary school begins.",
                color: "#EAF3DE",
                textColor: "#4A7515",
                detail: "Numeracy, Reading, Language Conventions, Writing",
              },
            ].map((item) => (
              <Link key={item.year} href={item.href} style={{ textDecoration: "none", display: "flex" }}>
                <div style={{ background: item.color, borderRadius: 20, padding: "28px 32px", cursor: "pointer", transition: "transform 0.15s ease", height: "100%", width: "100%", display: "flex", flexDirection: "column" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#1A1A1A", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 8 }}>{item.year}</div>
                  <p style={{ fontSize: 14, color: item.textColor, lineHeight: 1.6, marginBottom: 12 }}>{item.desc}</p>
                  <div style={{ fontSize: 12, color: item.textColor, opacity: 0.7, marginBottom: 12, marginTop: "auto" }}>{item.detail}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: item.textColor }}>Full guide →</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Domains */}
          <div className="cu-eyebrow mb-4">THE FOUR DOMAINS</div>
          <p className="cu-body-card mb-6" style={{ maxWidth: 680 }}>
            NAPLAN tests four domains. ClassUp covers three of them in depth: Numeracy, Reading, and Language
            Conventions. Writing is on our roadmap.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 48 }} className="domains-grid">
            {NAPLAN_DOMAINS.map((domain) => (
              <Link key={domain.title} href={domain.href} style={{ textDecoration: "none" }}>
                <div style={{ background: domain.color, borderRadius: 16, padding: "24px 28px", cursor: "pointer", transition: "transform 0.15s ease", height: "100%" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#1A1A1A", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{domain.title}</div>
                    <span style={{ background: domain.pill, color: "#FFF", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 999, textTransform: "uppercase" }}>
                      Domain
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: domain.textColor, lineHeight: 1.6, margin: 0 }} dangerouslySetInnerHTML={{ __html: domain.desc }} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: domain.textColor, marginTop: 12 }}>Explore →</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Key facts */}
          <div className="cu-card-large" style={{ padding: "40px", marginBottom: 48 }}>
            <div className="cu-eyebrow mb-4">KEY FACTS</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="facts-grid">
              {[
                { label: "When is NAPLAN?", value: "March each year", sub: "Typically the second or third week of March. Online for Years 5, 7 and 9." },
                { label: "How long is it?", value: "4 tests", sub: "Writing, Reading, Language Conventions, Numeracy. Each runs 42 to 50 minutes in Year 5, and 42 to 65 in Year 7." },
                { label: "How are results reported?", value: "Four levels", sub: "Since 2023, results come as one of four proficiency levels: Exceeding, Strong, Developing, or Needs additional support." },
                { label: "Is it pass/fail?", value: "No", sub: "NAPLAN is not pass or fail. It reports where your child sits relative to the national average and expected level." },
                { label: "Does it count?", value: "Depends on school", sub: "NAPLAN results can affect support programs and subject selection at some schools. Check with your school." },
                { label: "Can you prepare?", value: "Yes, specifically", sub: "Generic practice helps. Targeted practice on your child's specific gaps helps more. That's what ClassUp does." },
              ].map((fact) => (
                <div key={fact.label} style={{ background: "#F5F2EC", borderRadius: 12, padding: "16px 18px" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6B675C", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{fact.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#1A1A1A", marginBottom: 4 }}>{fact.value}</div>
                  <div style={{ fontSize: 13, color: "#666", lineHeight: 1.5 }}>{fact.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="cu-card-large" style={{ padding: "32px 40px", marginBottom: 48 }}>
            <div className="cu-eyebrow mb-3">NAPLAN QUESTIONS</div>
            <FAQAccordion items={NAPLAN_FAQ} />
          </div>

          {/* Quick links */}
          <div className="cu-eyebrow mb-4">EXPLORE MORE</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
            {[
              { label: "What NAPLAN results mean", href: "/naplan/proficiency-levels-explained" },
              { label: "Year 5 NAPLAN guide", href: "/naplan-year-5" },
              { label: "Year 7 NAPLAN guide", href: "/naplan-year-7" },
              { label: "Numeracy domain", href: "/naplan-year-5-numeracy" },
              { label: "Reading domain", href: "/naplan-year-5-reading" },
              { label: "Language Conventions", href: "/naplan-year-5-language-conventions" },
            ].map((link) => (
              <Link key={link.href} href={link.href} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 18px", background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 12, textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#444" }}>
                {link.label} →
              </Link>
            ))}
          </div>

          {/* Email capture */}
          <div style={{ maxWidth: 700, margin: "0 auto 32px" }}>
            <EmailCapture sourcePage="naplan-hub" />
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", padding: "32px 0 48px" }}>
            <div className="cu-eyebrow mb-4">START FOR FREE</div>
            <h2 className="cu-h2 mb-4">See exactly where your child stands.</h2>
            <p style={{ fontSize: 15, color: "#444", marginBottom: 28 }}>Free diagnostic. No credit card. Honest report.</p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 36px" }}>
              {CTA_LABEL} →
            </a>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 767px) {
          .year-grid, .domains-grid, .facts-grid, .not-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageLayout>
  );
}
