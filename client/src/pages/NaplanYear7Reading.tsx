import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";
import { PracticeTestBox } from "@/components/practice/PracticeTestBox";

// ============================================================
// /naplan-year-7-reading — Year 7 NAPLAN Reading domain landing
// Flat route, consistent with /naplan-year-5-reading pattern.
// All CTAs route via DIAGNOSTIC_URL (never hardcoded).
// ============================================================

const PAGE_FAQ = [
  {
    question: "How long is the Year 7 NAPLAN reading test?",
    answer:
      "65 minutes, sat online, 15 minutes longer than Year 5. It's adaptive, so the difficulty adjusts to how your child is answering, and the exact mix of passages differs between students.",
  },
  {
    question: "What kinds of texts are in Year 7 NAPLAN reading?",
    answer:
      "Imaginative texts (stories, poems), informative texts (factual articles and reports), and persuasive texts (opinion pieces and editorials). Year 7 leans more heavily on persuasive and analytical texts than the primary years.",
  },
  {
    question: "What reading skills does Year 7 NAPLAN test?",
    answer:
      "Three: locating directly stated information, interpreting (inference, vocabulary, connecting ideas across a longer text), and evaluating (author's purpose, technique, and fact versus opinion). Evaluating carries much more weight at Year 7 than at Year 5.",
  },
  {
    question: "What are the hardest Year 7 NAPLAN reading questions?",
    answer:
      "Teachers and tutors consistently point to evaluating persuasive texts, inference in long passages, and fact-versus-opinion questions. All three ask the child to analyse rather than just comprehend, and all three respond well to targeted practice.",
  },
  {
    question: "How is Year 7 reading different from Year 5?",
    answer:
      "Longer test (65 minutes), denser and more analytical passages, and a real shift towards evaluating how and why a text is written, not just understanding what it says.",
  },
  {
    question: "Does ClassUp use real passages like the actual test?",
    answer:
      "Yes. The diagnostic and practice use passage-and-question sets in the same structure as NAPLAN, across imaginative, informative and persuasive text types.",
  },
];

const SKILL_ROWS = [
  {
    strand: "Locating",
    detail:
      "Finding directly stated information in longer, denser texts. Still the most straightforward skill, but the texts it hides in are harder to navigate.",
  },
  {
    strand: "Interpreting",
    detail:
      "Reading between the lines: inference, working out meaning from context, and connecting ideas across a longer passage. The bulk of Year 7 marks live here.",
  },
  {
    strand: "Evaluating",
    detail:
      "Analysing the text itself: the author's purpose, their point of view, the techniques they use to persuade, and distinguishing fact from opinion. This is where Year 7 pulls ahead of Year 5.",
  },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
      { "@type": "ListItem", position: 2, name: "NAPLAN", item: "https://www.classup.com.au/naplan" },
      { "@type": "ListItem", position: 3, name: "Year 7 NAPLAN", item: "https://www.classup.com.au/naplan-year-7" },
      {
        "@type": "ListItem",
        position: 4,
        name: "Year 7 NAPLAN Reading",
        item: "https://www.classup.com.au/naplan-year-7-reading",
      },
    ],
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
  fontSize: "clamp(26px, 3.6vw, 40px)",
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

function PrimaryCTA({ label = CTA_LABEL }: { label?: string }) {
  return (
    <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
      {label} &#8594;
    </a>
  );
}

export default function NaplanYear7Reading() {
  return (
    <PageLayout>
      <SEO
        title="Year 7 NAPLAN Reading: What's Tested & How to Prepare | ClassUp"
        description="What Year 7 NAPLAN reading actually tests: the three reading skills, the analytical questions that catch students out, and how to prepare honestly."
        canonicalPath="/naplan-year-7-reading"
        schemaMarkup={SCHEMA}
      />

      {/* ── HERO ── */}
      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 56px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 20 }}>
            <ol style={{ display: "flex", gap: 6, alignItems: "center", listStyle: "none", padding: 0, margin: 0, flexWrap: "wrap" }}>
              {[
                { label: "Home", href: "/" },
                { label: "NAPLAN", href: "/naplan" },
                { label: "Year 7", href: "/naplan-year-7" },
                { label: "Reading", href: null as string | null },
              ].map((crumb, i, arr) => (
                <li key={crumb.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {crumb.href ? (
                    <Link href={crumb.href} style={{ fontSize: 13, color: "#534AB7", textDecoration: "none", fontWeight: 600 }}>
                      {crumb.label}
                    </Link>
                  ) : (
                    <span style={{ fontSize: 13, color: "#6B675C" }}>{crumb.label}</span>
                  )}
                  {i < arr.length - 1 && <span style={{ fontSize: 13, color: "#CCC" }}>›</span>}
                </li>
              ))}
            </ol>
          </nav>

          <div className="cu-eyebrow mb-4">YEAR 7 NAPLAN READING</div>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(36px, 5vw, 58px)",
              fontWeight: 800,
              color: "#1A1A1A",
              lineHeight: 1.1,
              marginBottom: 20,
              maxWidth: 820,
            }}
          >
            Year 7 NAPLAN Reading: what's tested, and how to prepare{" "}
            <em style={{ fontStyle: "italic", color: "#534AB7" }}>honestly</em>
          </h1>
          <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, maxWidth: 700, marginBottom: 32 }}>
            Year 7 reading is the first NAPLAN of high school: longer passages, denser texts, and questions that ask your child
            to analyse, not just understand. Here's what the reading test actually measures, where students lose marks, and how to
            find your child's real gaps before March.
          </p>
          <PrimaryCTA />
          <p style={{ fontSize: 13, color: "#6B675C", marginTop: 14 }}>
            First 100 families this summer · Your child's first name is all we ask for · About 15 minutes a subject
          </p>
        </div>
      </section>

      {/* ── WHAT YEAR 7 READING TESTS ── */}
      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>What Year 7 NAPLAN reading actually tests</h2>
          <p style={P}>
            The test is online, adaptive, and runs for 65 minutes, 15 minutes longer than Year 5, because the passages are
            longer and the thinking is deeper. Your child reads a range of texts, imaginative (stories, poems), informative
            (factual articles, reports) and persuasive (opinion pieces, editorials), and answers questions about each.
          </p>
          <p style={P}>Underneath, every question is testing one of three reading skills:</p>

          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 15,
                lineHeight: 1.6,
                background: "#FFF",
                border: "1px solid #E8E4D8",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "14px 18px",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 800,
                      color: "#534AB7",
                      borderBottom: "2px solid #7F77DD",
                      width: "22%",
                    }}
                  >
                    Reading skill
                  </th>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "14px 18px",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 800,
                      color: "#534AB7",
                      borderBottom: "2px solid #7F77DD",
                    }}
                  >
                    What it looks like at Year 7
                  </th>
                </tr>
              </thead>
              <tbody>
                {SKILL_ROWS.map((row, i) => (
                  <tr key={row.strand} style={{ background: i % 2 === 0 ? "#FFF" : "#FAFAF8" }}>
                    <td
                      style={{
                        padding: "14px 18px",
                        fontWeight: 700,
                        color: "#1A1A1A",
                        borderBottom: "1px solid #E8E4D8",
                        verticalAlign: "top",
                      }}
                    >
                      {row.strand}
                    </td>
                    <td style={{ padding: "14px 18px", color: "#444", borderBottom: "1px solid #E8E4D8", verticalAlign: "top" }}>
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={P}>
            The step up from Year 5 is analysis. It's no longer enough to understand what a text says. Year 7 asks your child to
            weigh how it's written and why, especially with persuasive and analytical texts.
          </p>
          <p style={P}>
            Reading is one of four tests in{" "}
            <Link href="/naplan-year-7" style={LINK}>Year 7 NAPLAN</Link>. The others are{" "}
            <Link href="/naplan-year-7-numeracy" style={LINK}>Year 7 numeracy</Link>, Writing, and Language Conventions (
            <Link href="/naplan-year-7-language-conventions" style={LINK}>spelling, grammar and punctuation</Link>). Compare with{" "}
            <Link href="/naplan-year-5-reading" style={LINK}>Year 5 reading</Link> to see how the skills step up.
          </p>
        </div>
      </section>

      {/* ── WHERE STUDENTS LOSE MARKS ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Where Year 7 students actually lose marks</h2>
          <p style={{ ...P, marginBottom: 14 }}>Teachers and tutors see the same patterns every year:</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Evaluating persuasive texts. \"What is the author trying to make you feel?\" and \"which technique is being used?\" are new, and they catch students who read for content but not for craft.",
              "Inference in longer passages. The answer is implied, not stated, and in a denser Year 7 text, the evidence is easy to miss or misread.",
              "Holding a long text together. Questions that need information from the start and the end of a passage. Students answer from the part they remember most recently.",
              "Fact versus opinion. Persuasive texts blur the line deliberately; distinguishing the author's claims from established facts is a genuine Year 7 skill.",
              "Reading stamina. 65 minutes of dense text is tiring. Concentration slips in the back half, and accuracy slips with it.",
            ].map((item) => (
              <li key={item.slice(0, 24)} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#534AB7", fontWeight: 800, marginTop: 1 }}>•</span>
                <span style={{ fontSize: 16, color: "#444", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
          <p style={P}>
            NAPLAN's wrong options are built from exactly these mistakes. A stack of comprehension worksheets says 7 out of 10, but not whether the misses were inference, author's purpose, or simply fatigue. Those need different responses.
          </p>
        </div>
      </section>

      {/* ── HOW CLASSUP APPROACHES ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ background: "#F5F2EC", border: "1px solid #E8E4D8", borderRadius: 20, padding: "40px 44px", maxWidth: 860 }}>
            <h2 style={{ ...H2, marginBottom: 16 }}>How ClassUp approaches Year 7 reading</h2>
            <p style={{ ...P, marginBottom: 16 }}>
              <strong style={{ color: "#1A1A1A" }}>Diagnose first.</strong> The free diagnostic uses real passage-and-question
              sets, the same structure as NAPLAN, across imaginative, informative and persuasive texts, and reads which of the
              three skills are solid and which are wobbly. You get an honest report in plain English.
            </p>
            <p style={{ ...P, marginBottom: 16 }}>
              <strong style={{ color: "#1A1A1A" }}>Then practise what matters.</strong> Practice adapts to your child's actual gaps: more evaluating work if analysing an author's craft is the wall, less of what's already strong. Every question
              comes with a clear explanation of the reasoning and the trap, so a wrong answer becomes a lesson.
            </p>
            <p style={{ ...P, marginBottom: 24 }}>
              <strong style={{ color: "#1A1A1A" }}>And we tell you the truth.</strong> If your child understands texts but
              struggles to analyse them, the report says exactly that, early enough in the year to do something about it. See{" "}
              <Link href="/how-it-works" style={LINK}>how it works</Link> and our{" "}
              <Link href="/methodology" style={LINK}>methodology</Link>.
            </p>
            <PrimaryCTA />
          </div>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <PracticeTestBox subject="reading" year={7} />
        </div>
      </section>

      {/* ── HOW PARENTS CAN HELP ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>How parents can help at home (without drilling)</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Read widely, including non-fiction. Year 7 tests persuasive and informative texts heavily. News articles, opinion pieces and reports build exactly those muscles, not just novels.",
              "Ask \"what is the author trying to do?\" Not just what happened, but why they wrote it this way. That's evaluating, the skill Year 7 leans on hardest.",
              "Build stamina gently. Longer reads in one sitting help with the 65-minute test. Let your child choose material they enjoy so it doesn't feel like a chore.",
              "Keep it calm. A child adjusting to high school doesn't need test pressure on top. NAPLAN is a snapshot, not a verdict.",
            ].map((item) => (
              <li key={item.slice(0, 24)} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#534AB7", fontWeight: 800, marginTop: 1 }}>•</span>
                <span style={{ fontSize: 16, color: "#444", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={H2}>Frequently asked questions</h2>
          <div style={{ marginTop: 24 }}>
            <FAQAccordion items={PAGE_FAQ} defaultOpenIndexes={[0, 2]} />
          </div>
        </div>
      </section>

      {/* ── RELATED GUIDES ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={{ ...H2, fontSize: "clamp(22px, 3vw, 32px)" }}>Related guides and resources</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginTop: 24 }} className="links-grid">
            {[
              {
                href: "/naplan-year-7",
                label: "Year 7 NAPLAN",
                desc: "The full picture of Year 7 NAPLAN, all four tests, preparation, and how ClassUp helps.",
              },
              {
                href: "/naplan-year-5-reading",
                label: "Year 5 reading",
                desc: "What Year 5 NAPLAN reading tests, and how the skills step up by Year 7.",
              },
              {
                href: "/naplan-year-7-numeracy",
                label: "Year 7 numeracy",
                desc: "Algebra, ratio and multi-step reasoning: what Year 7 NAPLAN numeracy actually tests.",
              },
              {
                href: "/naplan-year-7-language-conventions",
                label: "Year 7 language conventions",
                desc: "Spelling, grammar and punctuation at Year 7, harder spelling, complex sentences, and reported speech.",
              },
              {
                href: "/how-it-works",
                label: "How It Works",
                desc: "Diagnostic, honest report, then adaptive practice: the ClassUp loop end to end.",
              },
              {
                href: "/methodology",
                label: "Methodology",
                desc: "Why targeted practice outperforms generic worksheets for NAPLAN preparation.",
              },
              {
                href: "/blog/how-to-read-naplan-results",
                label: "How to read NAPLAN results",
                desc: "What the four proficiency levels mean, and what to do next.",
              },
              {
                href: "/blog/what-naplan-actually-tests",
                label: "What NAPLAN actually tests",
                desc: "A plain-English look at what each NAPLAN domain is really assessing.",
              },
            ].map((link) => (
              <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
                <div
                  className="cu-card-large"
                  style={{ padding: "20px 24px", height: "100%", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", marginBottom: 6, lineHeight: 1.35 }}>{link.label}</div>
                  <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: 0 }}>{link.desc}</p>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#534AB7", marginTop: 12 }}>Read &#8594;</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ background: "#1A1A1A", borderRadius: 24, padding: "48px 56px", textAlign: "center" }} className="cta-block">
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(26px, 4vw, 40px)",
                fontWeight: 800,
                color: "#FFF",
                lineHeight: 1.2,
                marginBottom: 16,
                maxWidth: 640,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Find out where your Year 7 child really stands in reading, free.
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 32, maxWidth: 560, marginLeft: "auto", marginRight: "auto", lineHeight: 1.65 }}>
              An honest diagnostic across all three reading skills, and a report that tells you the truth. About 15 minutes a subject.
            </p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 17, padding: "18px 40px", background: "#6A61CF", color: "#FFF" }}>
              {CTA_LABEL} &#8594;
            </a>
            <div style={{ marginTop: 16 }}>
              <Link href="/try-the-coach" className="cu-btn-coach" style={{ fontSize: 16, padding: "15px 32px" }}>
                Try the coach first &#8594;
              </Link>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 14 }}>
              First 100 families this summer · Your child's first name is all we ask for · About 15 minutes a subject
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .links-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cta-block { padding: 36px 24px !important; }
        }
      `}</style>
    </PageLayout>
  );
}
