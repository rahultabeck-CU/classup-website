import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

export const BLOG_POSTS = [
  {
    slug: "naplan-numeracy-test-what-to-expect",
    title: "The NAPLAN numeracy test: strands, question types and calculators",
    subtitle: "Six strands, three question types and what the calculator rules are",
    date: "December 2026",
    readTime: "3 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Six strands, multiple-choice, text entry and technology-enhanced questions, and calculator rules by year. Here's what numeracy involves.",
  },
  {
    slug: "naplan-reading-test-what-to-expect",
    title: "The NAPLAN reading test: texts, questions and how to help",
    subtitle: "What your child reads, how it is tailored and how long it runs",
    date: "December 2026",
    readTime: "3 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "A range of texts, multiple-choice and technology-enhanced questions, and difficulty that adapts. Here's what the reading test involves.",
  },
  {
    slug: "naplan-year-5-vs-year-7-differences",
    title: "NAPLAN Year 5 vs Year 7: what is different?",
    subtitle: "Test lengths, calculators and writing prompts side by side",
    date: "December 2026",
    readTime: "3 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Same four tests, same window. The differences are test length, the Year 7 calculator section and the writing prompts.",
  },
  {
    slug: "naplan-writing-test-what-to-expect",
    title: "The NAPLAN writing test: what students write and how it is marked",
    subtitle: "Narrative or persuasive, 42 minutes, 10 marking criteria",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "One text, narrative or persuasive, revealed on the day. Here's how the writing prompt works, how long it runs and how responses are marked.",
  },
  {
    slug: "naplan-spelling-test-audio-dictation",
    title: "The NAPLAN spelling test: how audio dictation works",
    subtitle: "What your child will hear, see and be asked to do",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN spelling is partly heard. Here's how the online spelling section works, why it locks, and what to do if your child can't hear the audio.",
  },
  {
    slug: "naplan-test-day-what-to-expect",
    title: "NAPLAN test day: what happens, in what order, and for how long",
    subtitle: "The four tests for Year 5 and Year 7, explained",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Writing, reading, conventions of language and numeracy: the order, the minutes for Year 5 and Year 7, and what helps the days feel calm.",
  },
  {
    slug: "does-naplan-matter",
    title: "Does NAPLAN matter? What the results are used for",
    subtitle: "A calm look at what a NAPLAN result can and can't tell you",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN is a snapshot and a conversation starter. Here's what the results are used for, whether schools ask for them at enrolment, and how much weight to give them.",
  },
  {
    slug: "is-naplan-compulsory",
    title: "Is NAPLAN compulsory? Withdrawals, exemptions and absences",
    subtitle: "What parents can and can't do, in plain English",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "All students in Years 3, 5, 7 and 9 are expected to sit NAPLAN, but parents can withdraw a child and some students are exempt. Here's how each works.",
  },
  {
    slug: "when-do-naplan-results-come-out",
    title: "When do NAPLAN results come out? What parents get, and when",
    subtitle: "How the 2026 timing worked, and what we know about 2027",
    date: "December 2026",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Reports reached families from the start of Term 3 in 2026, and the national results followed on 5 August. Here's how it works and what to check for 2027.",
  },
  {
    slug: "how-naplan-online-adaptive-testing-works",
    title: "How NAPLAN online adaptive testing works: what parents should know",
    subtitle: "Why your child's test may look different from their friend's",
    date: "December 2026",
    readTime: "5 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN is a tailored (adaptive) test: the questions your child sees depend on how they answer. Here's what that means, what it doesn't mean, and what it changes for preparation.",
  },
  {
    slug: "summer-holiday-naplan-practice",
    title: "Summer holidays before NAPLAN: a calm plan for Year 5 and Year 7",
    subtitle: "How to use the break well without turning it into a boot camp",
    date: "November 2026",
    readTime: "6 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN 2027 starts on 10 March, a few weeks into Term 1. Here's how to use the summer holidays well: rest first, a clear picture of where your child stands, and a little practice that actually feels good.",
  },
  {
    slug: "why-we-built-classup",
    title: "Why we built ClassUp",
    subtitle: "The evening Kavya said 'it's not obvious to me'",
    date: "March 2025",
    readTime: "3 min read",
    category: "Founders",
    categoryColor: "#EEEDFE",
    categoryTextColor: "#534AB7",
    excerpt: "My daughter Kavya is sharp, curious, and genuinely good at maths. Until Year 6 NAPLAN prep started. One evening she said something I haven't forgotten. That's why ClassUp exists.",
  },
  {
    slug: "what-naplan-actually-tests",
    title: "What NAPLAN actually tests (and what it doesn't)",
    subtitle: "A plain-English guide for Australian parents",
    date: "March 2025",
    readTime: "4 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN is not an IQ test. It's not a measure of your child's potential. It's a specific set of literacy and numeracy skills. Here's exactly what's tested, and what isn't.",
  },
  {
    slug: "the-problem-with-generic-naplan-prep",
    title: "The problem with generic NAPLAN prep",
    subtitle: "Why 200 random questions help less than 20 targeted ones",
    date: "March 2025",
    readTime: "3–4 min read",
    category: "Methodology",
    categoryColor: "#FAEEDA",
    categoryTextColor: "#8A4B00",
    excerpt: "Most NAPLAN prep products give children more questions. ClassUp gives children the right questions. Here's why that distinction matters more than you might think.",
  },
  {
    slug: "how-to-read-naplan-results",
    title: "How to read your child's NAPLAN results: a parent's honest guide",
    subtitle: "What Exceeding, Strong, Developing and Needs additional support actually mean, and what to do next",
    date: "July 2026",
    readTime: "5 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN reports arrive early Term 3. Here's what the four proficiency levels actually mean, what the report doesn't tell you, and what's genuinely worth doing next.",
  },
  {
    slug: "naplan-2027-dates",
    title: "NAPLAN 2027 dates: when the tests are, and what to expect",
    subtitle: "Wednesday 10 March to Monday 22 March 2027, dates, format, results, and honest prep",
    date: "July 2026",
    readTime: "6 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "NAPLAN 2027 runs 10–22 March. Here are the dates for Years 3, 5, 7 and 9, what's tested, when results arrive, and how to prepare your child honestly.",
  },
  {
    slug: "free-naplan-practice",
    title: "Free NAPLAN practice: what's actually useful (and what isn't)",
    subtitle: "The official resources worth using, what to skip, and why more questions isn't the answer",
    date: "July 2026",
    readTime: "7 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "An honest guide to free NAPLAN practice: the official resources worth using, what to skip, and why more practice questions isn't the answer.",
  },
  {
    slug: "naplan-anxiety-helping-your-child",
    title: "NAPLAN anxiety: how to help your child stay calm",
    subtitle: "The signs to watch for, what genuinely helps, what to avoid, and when to seek support",
    date: "July 2026",
    readTime: "7 min read",
    category: "NAPLAN",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "A calm, evidence-based guide to NAPLAN anxiety: the signs to watch for, what actually helps, what to avoid, and when to seek support.",
  },
  {
    slug: "luna-vs-leo",
    title: "Luna vs Leo: how to choose",
    subtitle: "A guide for parents helping their child pick a coach",
    date: "April 2025",
    readTime: "3 min read",
    category: "Coaches",
    categoryColor: "#EEEDFE",
    categoryTextColor: "#534AB7",
    excerpt: "Luna and Leo are ClassUp's AI coaches. Both cover Numeracy, Reading, and Language Conventions. Here's how to help your child choose after signup.",
  },
  {
    slug: "naplan-anxiety-what-parents-can-do",
    title: "NAPLAN anxiety: what parents can actually do",
    subtitle: "Evidence-based strategies, not platitudes",
    date: "April 2025",
    readTime: "4 min read",
    category: "Wellbeing",
    categoryColor: "#F5F2EC",
    categoryTextColor: "#444",
    excerpt: "NAPLAN anxiety is real. It affects children's performance and their relationship with learning. Here are evidence-based strategies that actually help, and the things that make it worse.",
  },
  {
    slug: "year-5-maths-struggles-term-2",
    title: "Year 5 maths struggles in Term 2: what to look out for",
    subtitle: "Fractions, decimals, and multi-step problems arrive fast",
    date: "April 2026",
    readTime: "3–4 min read",
    category: "Learning",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Term 2 is when Year 5 maths gets harder. Fractions with different denominators, multi-step problems, and early algebra all arrive at once. Here is what to look out for and what to do.",
  },
  {
    slug: "help-child-catch-up-reading",
    title: "How to help your reluctant reader catch up without the battle",
    subtitle: "Comprehension strategies for 10 to 12 year olds",
    date: "April 2026",
    readTime: "4 min read",
    category: "Learning",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "Children who are behind in reading at age 10 to 12 are usually not behind in decoding. The gap is in comprehension. Here are strategies that work at home, without turning reading into a battle.",
  },
  {
    slug: "year-7-high-school-maths-shock",
    title: "The Year 7 transition: high school maths shock",
    subtitle: "Why confident Year 6 students struggle in Year 7",
    date: "April 2026",
    readTime: "3 min read",
    category: "Learning",
    categoryColor: "#EAF3DE",
    categoryTextColor: "#4A7515",
    excerpt: "The jump from primary to secondary maths is real. Algebra, negative numbers, and a faster curriculum pace catch many children off guard. Here is what changes and how parents can help.",
  },
];

export default function Blog() {
  return (
    <PageLayout>
      <SEO
        title="ClassUp Blog: NAPLAN guides for Australian parents"
        description="Practical guides for Australian parents navigating NAPLAN. What the test actually measures, how to read results, and how to help without adding pressure."
        canonicalPath="/blog"
      />
      <section className="cu-section" style={{ paddingTop: 32 }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <div className="cu-eyebrow mb-4">CLASSUP BLOG</div>
          <h1 className="cu-h1 mb-4">
            Honest writing about{" "}
            <em className="cu-italic-accent">NAPLAN prep.</em>
          </h1>
          <p className="cu-body-large mb-8" style={{ maxWidth: 680 }}>
            No sponsored content. No affiliate links. No generic advice. Just honest writing about NAPLAN, learning, and what actually helps Australian children prepare.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className="cu-card-large"
                  style={{ padding: "28px 32px", height: "100%", cursor: "pointer", transition: "transform 0.15s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                    <span style={{ background: post.categoryColor, color: post.categoryTextColor, fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>{post.category}</span>
                    <span style={{ fontSize: 12, color: "#6B675C" }}>{post.date}</span>
                    <span style={{ fontSize: 12, color: "#6B675C" }}>·</span>
                    <span style={{ fontSize: 12, color: "#6B675C" }}>{post.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 800, color: "#1A1A1A", marginBottom: 8, lineHeight: 1.3 }}>{post.title}</h2>
                  <p style={{ fontSize: 13, color: "#6B675C", marginBottom: 12, fontStyle: "italic" }}>{post.subtitle}</p>
                  <p style={{ fontSize: 14, color: "#444", lineHeight: 1.65, margin: 0 }}>{post.excerpt}</p>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#534AB7", marginTop: 16 }}>Read →</div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div className="cu-eyebrow mb-4">START FOR FREE</div>
            <h2 className="cu-h2 mb-4">Ready to see where your child actually stands?</h2>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 36px" }}>
              {CTA_LABEL} →
            </a>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 767px) {
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageLayout>
  );
}
