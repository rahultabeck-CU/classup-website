import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { FAQAccordion } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// /how-to-prepare-for-naplan
// Official position sourced from the National Assessment Program parent and carer page
// https://nap.edu.au/naplan/parent-carer-support (checked 12 December 2026).
// Test window from https://nap.edu.au/naplan/key-dates (2027: 10-22 March).

const OFFICIAL_URL = "https://nap.edu.au/naplan/parent-carer-support";
const DATES_URL = "https://nap.edu.au/naplan/key-dates";

const PAGE_FAQ = [
  {
    question: "Do I need to prepare my child for NAPLAN?",
    answer:
      "Not in the way many advertisements suggest. ACARA, which runs NAPLAN, says students are not expected to study for it and does not recommend excessive preparation or the use of coaching providers. What can help is knowing the online format, finding any real skill gaps early, and arriving rested and calm.",
  },
  {
    question: "Should my child study for NAPLAN?",
    answer:
      "No special study is expected. NAPLAN tests skills your child has been building in class over several years. A short, calm look at the official demonstration site helps with the format. Heavy drilling in the weeks before the test is not recommended.",
  },
  {
    question: "Is tutoring recommended for NAPLAN?",
    answer:
      "ACARA does not recommend the use of coaching providers for NAPLAN. Whether your child needs extra help with a particular skill, such as fractions or reading inference, is a separate question worth discussing with their teacher.",
  },
  {
    question: "How much practice is too much?",
    answer:
      "There is no official number, because no practice is required. As a rule of thumb we suggest short sessions of about 15 minutes, two or three times a week, focused on one or two real gaps, and nothing new in the week of the test. If practice is causing tears, it is too much.",
  },
  {
    question: "What if my child finds the questions hard on the day?",
    answer:
      "That is normal. The online tests are tailored, so questions adjust to how a child is answering. ACARA says a child should not be concerned if questions feel challenging, because they may be on a more complex pathway. Tell your child this before the test.",
  },
  {
    question: "What if my child gets anxious about NAPLAN?",
    answer:
      "Keep the message small: it is one part of the school program and all they need to do is their best. Avoid talking about scores. Our guide on helping an anxious child has practical wording you can use.",
  },
  {
    question: "When are the NAPLAN 2027 tests?",
    answer:
      "The 2027 test window is 10 to 22 March. Your school sets the exact days within that window and will tell you its timetable.",
  },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.classup.com.au/" },
      { "@type": "ListItem", position: 2, name: "NAPLAN", item: "https://www.classup.com.au/naplan" },
      {
        "@type": "ListItem",
        position: 3,
        name: "How to prepare for NAPLAN",
        item: "https://www.classup.com.au/how-to-prepare-for-naplan",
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
const P: React.CSSProperties = { fontSize: 17, color: "#444", lineHeight: 1.75, maxWidth: 720, marginBottom: 18 };
const LINK: React.CSSProperties = { color: "#534AB7", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 2 };
const TH: React.CSSProperties = { textAlign: "left", padding: "14px 18px", color: "#534AB7", borderBottom: "2px solid #7F77DD" };
const TD: React.CSSProperties = { padding: "14px 18px", color: "#444", borderBottom: "1px solid #E8E4D8", verticalAlign: "top" };

const HELPS: { item: string; why: string }[] = [
  {
    item: "One calm go on the official demonstration site",
    why: "It is the only practice resource ACARA points parents to. It shows the question types and tools so the screen is familiar on the day.",
  },
  {
    item: "Finding the real gaps early",
    why: "Two children can feel equally unsure and have completely different gaps. Knowing whether it is fractions, inference or punctuation lets you spend a few minutes where it counts.",
  },
  {
    item: "Sleep, breakfast and a normal routine",
    why: "Parenting and education groups, including The Smith Family, say rest, routine and encouragement help most.",
  },
  {
    item: "A small, steady message",
    why: "NAPLAN is one part of the school program. All your child needs to do is try their best.",
  },
];

const DOESNT: { item: string; why: string }[] = [
  {
    item: "Cramming or long drilling blocks",
    why: "ACARA does not recommend excessive preparation. Long sessions tend to raise stress more than skill.",
  },
  {
    item: "Repeating the same practice test to \"improve\"",
    why: "The test doesn't change, so the second attempt measures memory, not skill.",
  },
  {
    item: "Talking about scores or levels beforehand",
    why: "It adds pressure and tells you nothing useful before the test.",
  },
  {
    item: "Starting brand-new content in test week",
    why: "It is too late to learn it, and likely to shake confidence.",
  },
];

const PLAN: { when: string; what: string }[] = [
  {
    when: "Now to mid-January (holidays)",
    what: "One calm go on the demonstration site for each test area. Stop there. Holidays are for rest too.",
  },
  {
    when: "Late January to early February",
    what: "Find out where the real gaps are, once. A diagnostic, your child's last school report or a chat with their teacher all work.",
  },
  {
    when: "February",
    what: "Two or three short sessions a week of about 15 minutes, on the one or two gaps only. Talk through why each answer is right.",
  },
  {
    when: "Test window: 10 to 22 March 2027",
    what: "No new content. Sleep, breakfast, and a reminder that hard questions are normal.",
  },
];

export default function HowToPrepareForNaplan() {
  return (
    <PageLayout>
      <SEO
        title="How to Prepare for NAPLAN (Honestly): What Helps and What Doesn't | ClassUp"
        description="Do you need to prepare for NAPLAN? ACARA says students aren't expected to study. Here's what actually helps, what doesn't, and a light plan before the 10 to 22 March 2027 tests."
        canonicalPath="/how-to-prepare-for-naplan"
        schemaMarkup={SCHEMA}
      />

      <section style={{ background: "linear-gradient(135deg, #F5F2EC 0%, #EEEDFE 100%)", padding: "64px 0 56px" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="cu-eyebrow mb-4">NAPLAN PREPARATION</div>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(34px, 5vw, 54px)",
              fontWeight: 800,
              color: "#1A1A1A",
              lineHeight: 1.1,
              marginBottom: 20,
              maxWidth: 840,
            }}
          >
            How to prepare for NAPLAN, honestly: do you <em style={{ fontStyle: "italic", color: "#534AB7" }}>need</em> to?
          </h1>
          <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, maxWidth: 700, marginBottom: 12 }}>
            <strong>Short answer:</strong> not in the way most advertising suggests. ACARA, which runs NAPLAN, says students are not
            expected to study and does not recommend excessive preparation or the use of coaching providers. What does help is
            knowing the online format, finding any real skill gaps early, and arriving rested and calm.
          </p>
          <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, maxWidth: 700, marginBottom: 12 }}>
            We sell NAPLAN preparation, so don't take our word for it. Read the{" "}
            <a href={OFFICIAL_URL} style={LINK} rel="noopener">official advice for parents and carers</a> yourself.
          </p>
          <p style={{ fontSize: 14, color: "#6B675C", marginBottom: 24 }}>Checked against the official pages on 12 December 2026.</p>
          <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            {CTA_LABEL} &#8594;
          </a>
        </div>
      </section>

      <section className="cu-section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>What helps, and what doesn't</h2>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <caption style={{ textAlign: "left", fontWeight: 700, color: "#1A1A1A", padding: "0 0 10px", fontSize: 16 }}>
                Worth doing
              </caption>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ ...TH, width: "34%" }}>What</th>
                  <th scope="col" style={TH}>Why</th>
                </tr>
              </thead>
              <tbody>
                {HELPS.map((row) => (
                  <tr key={row.item}>
                    <td style={{ ...TD, fontWeight: 700, color: "#1A1A1A" }}>{row.item}</td>
                    <td style={TD}>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <caption style={{ textAlign: "left", fontWeight: 700, color: "#1A1A1A", padding: "0 0 10px", fontSize: 16 }}>
                Not worth doing
              </caption>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ ...TH, width: "34%" }}>What</th>
                  <th scope="col" style={TH}>Why</th>
                </tr>
              </thead>
              <tbody>
                {DOESNT.map((row) => (
                  <tr key={row.item}>
                    <td style={{ ...TD, fontWeight: 700, color: "#1A1A1A" }}>{row.item}</td>
                    <td style={TD}>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            New to the demonstration site? Our <Link href="/naplan-practice-test-demonstration-site" style={LINK}>guide to the official demonstration site</Link>{" "}
            explains what it includes and what it can't tell you.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>Why hard questions on the day are normal</h2>
          <p style={P}>
            The online tests are tailored: the questions change depending on how your child is answering. A child who is answering well
            sees harder questions, so even a confident child can hit questions that feel tough. ACARA tells parents that a child
            should not be concerned if they find questions challenging, because they may be on a more complex pathway. Say this out
            loud before test day. It removes a lot of worry.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>A light plan before the 2027 tests</h2>
          <p style={P}>
            This is our suggestion, not an official one. The 2027 test window is 10 to 22 March (see the{" "}
            <a href={DATES_URL} style={LINK} rel="noopener">official key dates</a>
            ), and your school sets the exact days.
          </p>
          <div style={{ overflowX: "auto", margin: "0 0 24px", maxWidth: 860 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.6, background: "#FFF", border: "1px solid #E8E4D8" }}>
              <thead>
                <tr style={{ background: "#EEEDFE" }}>
                  <th scope="col" style={{ ...TH, width: "34%" }}>When</th>
                  <th scope="col" style={TH}>What</th>
                </tr>
              </thead>
              <tbody>
                {PLAN.map((row) => (
                  <tr key={row.when}>
                    <td style={{ ...TD, fontWeight: 700, color: "#1A1A1A" }}>{row.when}</td>
                    <td style={TD}>{row.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={P}>
            More on dates in our <Link href="/blog/naplan-2027-dates" style={LINK}>NAPLAN 2027 dates guide</Link>. If your child worries
            about tests, read <Link href="/blog/naplan-anxiety-helping-your-child" style={LINK}>how to help an anxious child</Link>.
          </p>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <h2 style={H2}>If you do use a practice service, ask these questions</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Does it show which skills are weak, or only a score out of ten?",
              "Does every question explain the method, and why the wrong options are wrong?",
              "Does it keep sessions short, or push long drilling blocks?",
              "Does it promise a score, level or improvement? An honest provider can't.",
              "How much of your child's information does it collect, and where does it go?",
            ].map((item) => (
              <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#534AB7", fontWeight: 800, marginTop: 1 }}>•</span>
                <span style={{ fontSize: 16, color: "#444", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cu-section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ background: "#F5F2EC", border: "1px solid #E8E4D8", borderRadius: 20, padding: "40px 44px", maxWidth: 860 }}>
            <h2 style={{ ...H2, marginBottom: 16 }}>Where ClassUp fits</h2>
            <p style={{ ...P, marginBottom: 16 }}>
              ClassUp's free diagnostic is built for the "find the real gaps" step, not for cramming. It covers numeracy, reading and
              language conventions for Years 5 and 7, and gives you a plain-English report of strengths and gaps. It is not an
              official NAPLAN practice test, it doesn't copy the real adaptive test, and it doesn't cover writing or Years 3 and 9
              yet. We don't promise scores or levels.
            </p>
            <p style={{ ...P, marginBottom: 24 }}>
              See <Link href="/how-it-works" style={LINK}>how it works</Link>, or the guides for{" "}
              <Link href="/naplan-year-5" style={LINK}>Year 5</Link> and <Link href="/naplan-year-7" style={LINK}>Year 7</Link>.
            </p>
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
            <FAQAccordion items={PAGE_FAQ} defaultOpenIndexes={[0, 4]} />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
