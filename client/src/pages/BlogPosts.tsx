import React from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { InPostCTA, Breadcrumb } from "@/components/ClassUpUI";
import { PracticeTestBox } from "@/components/practice/PracticeTestBox";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { BLOG_POSTS } from "./Blog";
import { SEO } from "@/components/SEO";
import { ORGANIZATION_REF } from "@/lib/schema";

function BlogLayout({ post, children }: { post: typeof BLOG_POSTS[0]; children: React.ReactNode }) {
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <PageLayout>
      <section className="cu-section" style={{ paddingTop: 24 }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 48, alignItems: "start" }} className="blog-post-grid">
            <article>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <span style={{ background: post.categoryColor, color: post.categoryTextColor, fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>{post.category}</span>
                <span style={{ fontSize: 12, color: "#6B675C" }}>{post.date}</span>
                <span style={{ fontSize: 12, color: "#6B675C" }}>·</span>
                <span style={{ fontSize: 12, color: "#6B675C" }}>{post.readTime}</span>
              </div>
              <h1 className="cu-h1 mb-3">{post.title}</h1>
              <p style={{ fontSize: 18, color: "#666", fontStyle: "italic", marginBottom: 32, lineHeight: 1.5 }}>{post.subtitle}</p>
              <div style={{ borderTop: "1px solid #E8E4D8", paddingTop: 32 }}>
                {children}
              </div>
            </article>
            <div style={{ position: "sticky", top: 100 }}>
              <div style={{ background: "#EEEDFE", borderRadius: 20, padding: 24, marginBottom: 20 }}>
                <div className="cu-eyebrow mb-3" style={{ color: "#534AB7" }}>FREE DIAGNOSTIC</div>
                <p style={{ fontSize: 14, color: "#26215C", lineHeight: 1.6, marginBottom: 16 }}>
                  See exactly where your child stands. Free. No credit card.
                </p>
                <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ width: "100%", justifyContent: "center", display: "flex" }}>
                  {CTA_LABEL} →
                </a>
              </div>
              <div className="cu-card-large" style={{ padding: 24 }}>
                <div className="cu-eyebrow mb-3">MORE FROM THE BLOG</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {otherPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} style={{ textDecoration: "none" }}>
                      <div style={{ padding: "10px 14px", background: "#F5F2EC", borderRadius: 10 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A1A", marginBottom: 2, lineHeight: 1.3 }}>{p.title}</div>
                        <div style={{ fontSize: 11, color: "#6B675C" }}>{p.readTime}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 767px) {
          .blog-post-grid { grid-template-columns: minmax(0, 1fr) !important; }
          .blog-body th, .blog-body td { padding: 10px 8px !important; font-size: 13px !important; }
        }
        .blog-body p { font-size: 15px; color: #333; line-height: 1.8; margin-bottom: 20px; }
        .blog-body h2 { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 22px; font-weight: 800; color: #1A1A1A; margin: 36px 0 12px; }
        .blog-body h3 { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 700; color: #1A1A1A; margin: 24px 0 8px; }
        .blog-body blockquote { border-left: 3px solid #7F77DD; padding-left: 16px; margin: 24px 0; font-style: italic; color: #444; }
        .blog-body ul { margin: 0 0 20px 0; padding-left: 24px; }
        .blog-body ul li { font-size: 15px; color: #333; line-height: 1.8; margin-bottom: 8px; }
        .blog-body table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.6; margin: 0 0 20px; background: #FFF; border: 1px solid #E8E4D8; border-radius: 12px; overflow: hidden; }
        .blog-body th { text-align: left; padding: 12px 16px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; color: #534AB7; background: #EEEDFE; border-bottom: 2px solid #7F77DD; }
        .blog-body td { padding: 12px 16px; color: #333; border-bottom: 1px solid #E8E4D8; vertical-align: top; }
        .blog-body tr:last-child td { border-bottom: none; }
      `}</style>
    </PageLayout>
  );
}


// ============================================================
// POST 1: Why we built ClassUp (~700 words)
// ============================================================

const BLOG_WHY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Why we built ClassUp",
  "description": "Rahul Tabeck explains why he built ClassUp after sitting with his daughter Kavya through a NAPLAN practice paper.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/why-we-built-classup",
  "datePublished": "2025-01-15",
  "dateModified": "2026-04-29",
  "wordCount": 700,
  "inLanguage": "en-AU"
};
export function BlogPostWhyWeBuilt() {
  const post = BLOG_POSTS.find((p) => p.slug === "why-we-built-classup")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Why we built ClassUp - ClassUp Blog"
        description="Rahul Tabeck explains why he built ClassUp after sitting with his daughter Kavya through a NAPLAN practice paper and realising the problem was not her ability."
        canonicalPath="/blog/why-we-built-classup"
        schemaMarkup={BLOG_WHY_SCHEMA}
      />
      <div className="blog-body">
        <p>ClassUp exists because of one evening in 2024, a practice paper, and something my daughter said that I couldn't shake. We built it because nothing else on the market told parents what they actually needed to know: not just whether their child got the answer wrong, but exactly why, and exactly what to do next.</p>

        <h2>The evening that started it</h2>
        <p>Kavya is in Year 6. She is sharp, curious, and genuinely good at maths, until NAPLAN prep started. I sat with her one evening working through a practice paper. She got a place value question wrong. I explained it. She nodded. She got the next one wrong too. I explained it again, a different way. She looked at me and said something I have not forgotten:</p>
        <blockquote>"Dad, you explain it like it's obvious. It's not obvious to me."</blockquote>
        <p>She was right. I was explaining it the way it made sense to me, not the way it needed to be explained to her. And I had no idea what that actually looked like for her specific gap.</p>

        <h2>The problem with how most families prepare</h2>
        <p>We were doing what most families do: working through practice papers, checking answers, moving on. The problem is that checking answers does not tell you anything useful. You know your child got it wrong. You do not know why. And "why" is the only thing that matters for fixing it.</p>
        <p>I started looking at what was available. Tutoring centres with fixed curricula that did not adapt to Kavya's specific gaps. Overseas platforms with US or UK content that did not match Australian NAPLAN. Generic edtech subscriptions that gave more questions without any feedback on what was going wrong. Nothing that said: here is exactly what your child got wrong, here is why, here is the next question to fix it.</p>
        <p>The market had plenty of "more practice". It had almost nothing that was genuinely diagnostic.</p>

        <h2>What we built instead</h2>
        <p>ClassUp starts with a free diagnostic (about 15 minutes a subject) that maps your child's performance across three NAPLAN domains: <Link href="/naplan-year-5-numeracy" style={{ color: "#534AB7", fontWeight: 600 }}>Numeracy</Link>, <Link href="/naplan-year-5-reading" style={{ color: "#534AB7", fontWeight: 600 }}>Reading</Link>, and Language Conventions. The diagnostic does not just score them. It identifies the specific sub-skills that are weak, so the coaching that follows is targeted from the first session.</p>
        <p>After the diagnostic, your child is matched with a coach, either Luna or Leo, who works on exactly those gaps. Not a fixed curriculum. Not a worksheet. A coach who gives a different question on the same skill until it is solid, and who explains the specific reasoning error, not just "incorrect".</p>
        <p>Sessions are short and fit around family life. What matters is that the practice is aimed at the right skills, so every session counts.</p>

        <h2>The principle we build by</h2>
        <p>Every product decision at ClassUp goes through one filter: is this good enough for Kavya?</p>
        <p>If a question explanation is vague, it does not ship. If a coach response is generic, it does not ship. If a parent report is full of marketing language instead of honest information, it does not ship. That filter has killed a lot of features that looked good on paper but would not have actually helped a real child sitting at a kitchen table at 7pm.</p>
        <p>The diagnostic is free because we wanted every family to be able to see where their child actually stands, not just the families who can afford a private tutor. The ClassUp Coach Plan is $59 per month because that is what it costs to build and maintain something that actually works at this level of specificity.</p>

        <h3>A note on what ClassUp is not</h3>
        <p>ClassUp is not a replacement for school. It is not a guarantee of a particular NAPLAN result. It is a targeted preparation tool for children in <Link href="/naplan-year-5" style={{ color: "#534AB7", fontWeight: 600 }}>Year 5</Link> and <Link href="/naplan-year-7" style={{ color: "#534AB7", fontWeight: 600 }}>Year 7</Link> who have specific, identifiable gaps in the skills NAPLAN tests. If your child's gaps are different from what NAPLAN covers, ClassUp is not the right tool. But if they are preparing for NAPLAN and you want to know exactly where to focus, this is what we built it for.</p>
        <p>Kavya is our quality standard. She is also our most honest critic.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 2: What NAPLAN actually tests (~720 words)
// ============================================================

const BLOG_WHAT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "What NAPLAN actually tests",
  "description": "NAPLAN tests four domains: Numeracy, Reading, Language Conventions, and Writing. Here is what each domain covers.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/what-naplan-actually-tests",
  "datePublished": "2025-02-01",
  "dateModified": "2026-04-29",
  "wordCount": 720,
  "inLanguage": "en-AU"
};
export function BlogPostWhatNAPLANTests() {
  const post = BLOG_POSTS.find((p) => p.slug === "what-naplan-actually-tests")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="What NAPLAN actually tests - ClassUp Blog"
        description="NAPLAN tests four domains: Numeracy, Reading, Language Conventions, and Writing. Here is what each domain covers and what it does not cover."
        canonicalPath="/blog/what-naplan-actually-tests"
        schemaMarkup={BLOG_WHAT_SCHEMA}
      />
      <div className="blog-body">
        <p>NAPLAN tests four specific domains: Numeracy, Reading, Language Conventions, and Writing. It does not test general intelligence, creativity, or your child's ability to learn new things. Understanding exactly what is and is not assessed is the most useful thing a parent can know before starting any preparation program.</p>

        <p><strong>ClassUp currently covers three of these four domains: Numeracy, Reading, and Language Conventions. We do not provide Writing coaching.</strong></p>

        <h2>The four domains</h2>

        <h3>Numeracy</h3>
        <p>Numeracy covers six strands: number, algebra, measurement, space, statistics and probability. The questions are multiple choice, typed answers and on-screen tasks such as drag-and-drop. The online test is adaptive, which means the difficulty of questions adjusts based on your child's responses. A child who answers correctly will see harder questions; one who struggles will see easier ones. The final score reflects both the number of correct answers and the difficulty of the questions attempted.</p>
        <p>The most common <Link href="/naplan-year-5" style={{ color: "#534AB7", fontWeight: 600 }}>Year 5</Link> Numeracy gaps are place value with four-digit numbers, fractions and decimals, and area and perimeter. The most common <Link href="/naplan-year-7" style={{ color: "#534AB7", fontWeight: 600 }}>Year 7</Link> gaps are algebraic order of operations, negative numbers, and proportional reasoning. Knowing which strand is weak is more useful than knowing the overall Numeracy score.</p>

        <h3>Reading</h3>
        <p>Reading tests comprehension across three text types: narrative, informational, and persuasive. Questions are designed to assess three cognitive processes. The first is locating and retrieving: the answer is in the text and the child needs to find it. The second is integrating and interpreting: the child needs to connect ideas from different parts of the text. The third is reflecting and evaluating: the child needs to think beyond the text, considering the author's purpose or the effect of a particular word choice.</p>
        <p>Many children are strong at locating and retrieving but weaker at the higher-order processes. A child who reads fluently but scores below expectation in <Link href="/naplan-year-5-reading" style={{ color: "#534AB7", fontWeight: 600 }}>Reading</Link> is usually struggling with integrating and evaluating, not with reading itself.</p>

        <h3>Language Conventions</h3>
        <p>Language Conventions covers spelling, grammar, and punctuation. The online test includes an audio component for spelling: your child hears the word read aloud and must type it correctly. This catches children who have learned to recognise correct spelling visually but cannot produce it from memory. If your child has only practised from printed materials, the audio component can be a genuine surprise.</p>
        <p>Grammar and punctuation questions cover sentence structure, verb tense, subject-verb agreement, apostrophes, commas, and capital letters. These are explicitly taught in the Australian Curriculum from Foundation year onwards, so gaps here usually reflect inconsistent practice rather than a fundamental misunderstanding.</p>

        <h3>Writing</h3>
        <p>Writing is the only domain where your child produces an extended response. One piece of writing, 42 minutes, marked against 10 criteria covering audience, text structure, ideas, vocabulary, cohesion, paragraphing, sentence structure, punctuation, spelling, and character and setting (for narrative). The text type is either persuasive or narrative, and it is revealed on the day.</p>

        <h2>What NAPLAN does not test</h2>
        <p>NAPLAN does not test general knowledge, science, history, or any subject-specific content outside literacy and numeracy. It does not test oral communication, visual arts, or physical education. It does not measure effort, curiosity, or the ability to learn new things quickly.</p>
        <p>This matters because parents sometimes interpret a low NAPLAN score as a reflection of their child's overall ability. It is not. NAPLAN is a narrow measure of specific, learnable skills that are explicitly taught in the Australian Curriculum. If your child is below the expected level for their year, it means those specific skills need more targeted practice. It does not mean anything broader than that.</p>

        <h2>How to use this information</h2>
        <p>The most useful thing you can do with this breakdown is identify which domain and which sub-domain is weakest for your child, and then focus preparation time there. A child who is strong in <Link href="/naplan-year-5-reading" style={{ color: "#534AB7", fontWeight: 600 }}>Reading</Link> and <Link href="/naplan-year-5-language-conventions" style={{ color: "#534AB7", fontWeight: 600 }}>Language Conventions</Link> but weak in <Link href="/naplan-year-5-numeracy" style={{ color: "#534AB7", fontWeight: 600 }}>Numeracy</Link> should spend most of their preparation time on Numeracy, specifically on the sub-domain where the gap is largest. Generic practice papers spread time evenly across all domains, which is inefficient if the gaps are concentrated in one area.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 3: The problem with generic NAPLAN prep (~680 words)
// ============================================================

const BLOG_GENERIC_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "The problem with generic NAPLAN prep",
  "description": "Most NAPLAN prep gives children more questions. ClassUp gives them the right questions - the ones that target the exact skill they got wrong.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/the-problem-with-generic-naplan-prep",
  "datePublished": "2025-02-15",
  "dateModified": "2026-04-29",
  "wordCount": 680,
  "inLanguage": "en-AU"
};
export function BlogPostGenericPrep() {
  const post = BLOG_POSTS.find((p) => p.slug === "the-problem-with-generic-naplan-prep")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="The problem with generic NAPLAN prep - ClassUp Blog"
        description="Most NAPLAN prep gives children more questions. ClassUp gives them the right questions - the ones that target the exact skill they got wrong."
        canonicalPath="/blog/the-problem-with-generic-naplan-prep"
        schemaMarkup={BLOG_GENERIC_SCHEMA}
      />
      <div className="blog-body">
        <p>The core problem with most NAPLAN preparation products is not that they are low quality. It is that they are generic. They give every child the same questions in the same order, regardless of what that child already knows and what they do not. That approach wastes most of the time available for preparation.</p>

        <h2>The coverage problem</h2>
        <p>A generic NAPLAN practice paper covers all skills roughly equally across all domains. If your child is solid on 80 per cent of the content and weak on 20 per cent, a generic practice paper spends 80 per cent of the session on things they already know. That is not practice. That is confirmation of existing knowledge, which has limited value.</p>
        <p>Targeted practice identifies the 20 per cent that is weak and works on exactly that. The same amount of time produces substantially more improvement on the skills that actually need work. This is not a new idea: it is the basic principle behind deliberate practice, which has been studied extensively in skill acquisition research. The insight is simple: time spent practising skills you already have is far less valuable than time spent on skills you do not yet have.</p>

        <h2>The feedback problem</h2>
        <p>Generic practice papers show you whether your child got the answer right or wrong. They do not tell you why they got it wrong. And the "why" is the only thing that matters for fixing it.</p>
        <p>Consider a child who gets a place value question wrong. There are several distinct reasons this might happen: reading the digit instead of its positional value, confusing the hundreds and thousands columns, misreading the question stem, or a simple arithmetic slip. Each of these requires a different explanation and a different follow-up question. Generic feedback, "incorrect, the answer is C", does not help with any of them. It tells the parent and child that something went wrong without giving them any information about what to do next.</p>
        <p>Specific feedback names the reasoning error. "You identified the digit in the thousands column correctly, but you gave its face value rather than its place value" is actionable. "Incorrect" is not.</p>

        <h2>The repetition problem</h2>
        <p>Most practice products, when a child gets something wrong, give them the same question again or a very similar one. This does not work as well as it appears to. A child who got a question wrong once will often get it wrong again, not because they do not understand the skill, but because they have partially memorised the wrong reasoning. Repeating the same question reinforces the error pattern.</p>
        <p>Effective practice gives a different question on the same skill. This forces genuine understanding rather than answer memorisation. If your child can get three different questions on place value correct in a row, they understand place value. If they can only get the specific question they practised, they have memorised an answer.</p>

        <h2>The pacing problem</h2>
        <p>Generic practice products also tend to move at a fixed pace. A child who grasps a concept quickly is held back by a curriculum that assumes everyone needs the same number of repetitions. A child who needs more time on a particular skill is pushed forward before they are ready. Neither outcome is good.</p>
        <p>Adaptive practice adjusts the pace to the child. When a skill is solid, the coach moves on. When a skill is still shaky, the coach stays with it, using different questions and different explanations until it is genuinely understood.</p>

        <h2>What ClassUp does differently</h2>
        <p>ClassUp starts with a diagnostic to identify the specific skills that are missing. The coach then works on exactly those skills, with different questions each time and specific feedback on what went wrong. No time is wasted on skills that are already solid. No skills that are still shaky are skipped because the curriculum says it is time to move on.</p>
        <p>The result is that a shorter, targeted session produces more measurable improvement than a longer generic one. That is not a claim unique to ClassUp. It is what the research on deliberate practice consistently shows. We have just built a product around it.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 4: How to read your child's NAPLAN results (~690 words)
// ============================================================

const BLOG_RESULTS_FAQ = [
  {
    question: "When do NAPLAN results come out?",
    answer:
      "In stages. Schools receive preliminary results from late April and full results around June. Individual Student Reports reach parents through schools in early Term 3, around July.",
  },
  {
    question: "What replaced NAPLAN bands?",
    answer:
      "Four proficiency levels, introduced in 2023: Exceeding, Strong, Developing, and Needs additional support. The old ten-band scale and the old \"national minimum standard\" no longer apply.",
  },
  {
    question: "Is \"Developing\" a bad NAPLAN result?",
    answer:
      "It's not failing: it means your child is still working towards year-level expectations. It's best read as an early, useful signal: there are specific skills to build, and there's most of a school year to build them.",
  },
  {
    question: "Do NAPLAN results affect my child's future?",
    answer:
      "NAPLAN is mainly a progress snapshot for you, the school, and the system. Some schools consider results as one input among many, but it isn't a pass-or-fail exam and it doesn't determine your child's path.",
  },
  {
    question: "How do I find out which specific skills my child needs help with?",
    answer:
      "The NAPLAN report won't tell you: it shows levels, not causes. A skill-by-skill diagnostic (like ClassUp's free one) or a conversation with your child's teacher will get you to the specifics.",
  },
];

const BLOG_RESULTS_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How to read your child's NAPLAN results: a parent's honest guide",
    "description": "What the four NAPLAN proficiency levels actually mean, what the report doesn't tell you, and what's genuinely worth doing next.",
    "author": ORGANIZATION_REF,
    "publisher": ORGANIZATION_REF,
    "url": "https://www.classup.com.au/blog/how-to-read-naplan-results",
    "datePublished": "2026-07-03",
    "dateModified": "2026-07-03",
    "inLanguage": "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_RESULTS_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

const BLOG_LINK: React.CSSProperties = { color: "#534AB7", fontWeight: 600 };

export function BlogPostReadResults() {
  const post = BLOG_POSTS.find((p) => p.slug === "how-to-read-naplan-results")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="How to Read Your Child's NAPLAN Results (2026 Guide) | ClassUp"
        description="NAPLAN reports arrive early Term 3. What Exceeding, Strong, Developing and Needs additional support actually mean, and what to do next, honestly."
        canonicalPath="/blog/how-to-read-naplan-results"
        schemaMarkup={BLOG_RESULTS_SCHEMA}
      />
      <div className="blog-body">
        <p>Individual Student Reports arrive through schools in early Term 3, and for many parents they raise more questions than they answer. Here's what the report actually says, what it doesn't, and what's genuinely worth doing next.</p>

        <h2>The four proficiency levels (there are no more "bands")</h2>
        <p>Since 2023, NAPLAN results use four proficiency levels instead of the old ten bands. Each of your child's tests, Numeracy, Reading, Writing, and Conventions of Language, gets one of:</p>
        <ul>
          <li><strong>Exceeding</strong>: your child's result is well above what's expected at their year level.</li>
          <li><strong>Strong</strong>: your child's result meets the challenging-but-reasonable expectations for their year level. This is a good result.</li>
          <li><strong>Developing</strong>: your child is working towards the expectations for their year level. Some skills need building.</li>
          <li><strong>Needs additional support</strong>: your child's result suggests they're not yet meeting year-level expectations and would benefit from targeted help.</li>
        </ul>
        <p>Two things parents often misread. First, "Strong" is not second place: it means your child is where they should be. Second, "Developing" is not failing: it's a signal, arriving early enough in the year to act on. For a full breakdown of each level and how to read the report, see <Link href="/naplan/proficiency-levels-explained" style={BLOG_LINK}>proficiency levels explained</Link>.</p>

        <h2>What the report shows</h2>
        <p>Your child's report shows their result as a marker on a scale for each test area, positioned against the proficiency levels, along with the national average for their year level. Some versions also show the middle range of students. It's a snapshot of one test sat in March: a useful one, but one data point, not a verdict. For a plain-English look at what each test measures, see <Link href="/blog/what-naplan-actually-tests" style={BLOG_LINK}>what NAPLAN actually tests</Link>.</p>

        <h2>What NAPLAN results don't tell you</h2>
        <p>This is the part most prep companies won't say. The report tells you the level, not the cause. "Developing" in numeracy doesn't tell you whether the problem is fractions, multi-step word problems, or reading the questions too quickly. Two children with identical results can have completely different gaps. The report also can't tell you about effort, confidence, a bad night's sleep, or a child who rushes. Treat it as a flag, not a diagnosis.</p>

        <h2>What to do for each level, honestly</h2>
        <ul>
          <li><strong>Exceeding:</strong> celebrate it, then keep them stretched. Boredom is the risk, not gaps.</li>
          <li><strong>Strong:</strong> your child is on track. If you do anything, target the one or two areas where the school report or their teacher says they wobble, not a blanket program.</li>
          <li><strong>Developing:</strong> this is the level where targeted help pays off most. Find the specific gaps and work on those, in short sessions, well before next March. Avoid the panic-buy of generic worksheet packs: practising everything is practising nothing.</li>
          <li><strong>Needs additional support:</strong> talk to your child's teacher first. They see your child daily and the school may already have support in motion. Then build a simple, specific plan around the actual gaps. Progress at this level comes from precision and consistency, not volume.</li>
        </ul>
        <p>Whichever level your child sits at, the year-level hubs walk through preparation in context, <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN</Link> and <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN</Link>.</p>

        <h2>The question the report can't answer, "which gaps?"</h2>
        <p>Whatever the level, the useful next step is the same: find out precisely where your child stands, skill by skill. That's what ClassUp's free diagnostic does: it maps your child's <Link href="/naplan-year-5-numeracy" style={BLOG_LINK}>numeracy</Link>, reading, and language conventions skills and gives you an honest report: what's solid, what's wobbly, and what to work on first. No inflated promises, no green-tick theatre. If your child is struggling with something, we tell you, because that's the whole point.</p>
        <InPostCTA />

        <h2>Frequently asked questions</h2>
        {BLOG_RESULTS_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}

        <h2>See exactly where your child stands, free.</h2>
        <p>An honest, skill-by-skill diagnostic across numeracy, reading and language conventions. About 15 minutes a subject, and the report tells you the truth.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST: NAPLAN 2027 dates (~6 min read)
// ============================================================

const BLOG_NAPLAN_2027_FAQ = [
  {
    question: "When is NAPLAN 2027?",
    answer:
      "NAPLAN 2027 runs from Wednesday 10 March to Monday 22 March 2027. Schools sit the tests on different days within that nine-day window.",
  },
  {
    question: "Are NAPLAN 2027 dates different in each state?",
    answer:
      "The official NAPLAN key dates page lists one national test window, 10 to 22 March 2027, with no state-specific dates. Each school chooses which days within that window its students sit each test, so confirm the timetable with your school.",
  },
  {
    question: "What happens if my child is sick during NAPLAN 2027?",
    answer:
      "Students can't sit NAPLAN at home. If your child is absent on a scheduled test day, the school may arrange a catch-up test if your child returns to school within the test window, 10 to 22 March 2027.",
  },
  {
    question: "What year levels sit NAPLAN in 2027?",
    answer: "Students in Years 3, 5, 7 and 9 at participating schools.",
  },
  {
    question: "What does NAPLAN 2027 test?",
    answer:
      "Four areas, Writing, Reading, Conventions of Language (spelling, grammar and punctuation), and Numeracy.",
  },
  {
    question: "Is NAPLAN 2027 online?",
    answer:
      "Yes, with one exception: Year 3 students do the Writing test on paper. The reading, conventions and numeracy tests are adaptive, adjusting to how your child answers.",
  },
  {
    question: "When will NAPLAN 2027 results come out?",
    answer:
      "Based on the usual pattern, schools receive results from around April to June, parents receive the Individual Student Report in early Term 3 (around July), and national results appear on the My School website around August. Your school confirms the exact timing.",
  },
  {
    question: "Can I withdraw my child from NAPLAN?",
    answer:
      "Yes, parents can withdraw a child for reasons such as religious beliefs or philosophical objections, using a withdrawal form. Speak to your school.",
  },
  {
    question: "How should I help my child prepare for NAPLAN 2027?",
    answer:
      "Keep it low-pressure. Help them get familiar with the online format, and if you want to prepare, find the specific gaps first and practise those, rather than cramming everything. NAPLAN measures skills they're already learning.",
  },
];

const BLOG_NAPLAN_2027_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NAPLAN 2027 dates: when the tests are, and what to expect",
    description:
      "NAPLAN 2027 runs 10–22 March. Here are the dates for Years 3, 5, 7 and 9, what's tested, when results arrive, and how to prepare your child honestly.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-2027-dates",
    datePublished: "2026-07-08",
    dateModified: "2026-12-12",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_NAPLAN_2027_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplan2027Dates() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-2027-dates")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN 2027 Dates: When Tests Are Held & What to Expect | ClassUp"
        description="NAPLAN 2027 runs 10–22 March. Here are the dates for Years 3, 5, 7 and 9, what's tested, when results arrive, and how to prepare your child honestly."
        canonicalPath="/blog/naplan-2027-dates"
        schemaMarkup={BLOG_NAPLAN_2027_SCHEMA}
      />
      <div className="blog-body">
        <p>
          NAPLAN 2027 runs from Wednesday 10 March to Monday 22 March 2027, for students in Years 3, 5, 7 and 9. Here's
          everything in one place: the dates, what's tested, when results arrive, and how to help your child prepare without
          overdoing it.
        </p>

        <h2>When is NAPLAN 2027?</h2>
        <p>
          NAPLAN 2027 is held from Wednesday 10 March to Monday 22 March 2027. It's a nine-day window, and schools choose which
          days within it their students sit each test, so your child won't necessarily sit on the very first day. Your school
          will share its own timetable closer to March, so keep an eye on the newsletter in Term 1. If your child is away on a
          scheduled test day, the NAP website says schools may schedule catch-up tests later in the same window. Students who are
          sick can't sit the tests at home; they can catch up if they return to school within the window.
        </p>

        <h2>Does Eid al-Fitr affect the 2027 dates?</h2>
        <p>
          Yes, it can. Eid al-Fitr falls within the 2027 test window, with the national guidance giving approximate dates of 19 to
          21 March. ACARA's guidance says schools can arrange catch-up sessions, where possible, for students absent on test days,
          including those observing Eid. If this affects your family, ask your school how it is scheduling the tests, and see the
          official{" "}
          <a
            href="https://nap.edu.au/naplan/for-schools/ramadan-and-naplan"
            target="_blank"
            rel="noopener noreferrer"
            style={BLOG_LINK}
          >
            Ramadan, Eid al-Fitr and NAPLAN
          </a>{" "}
          page.
        </p>

        <h2>Are the NAPLAN 2027 dates different in Victoria, Queensland or other states?</h2>
        <p>
          The official NAPLAN key-dates page lists a single national test window, 10 to 22 March 2027, and does not list
          different dates for any state or territory. What differs is the timetable inside that window: your school chooses
          the days its students sit each test, so a school in Melbourne and a school in Brisbane can sit on different days
          within the same nine days. Your school will confirm its own timetable, usually in the Term 1 newsletter. You can
          check the national window yourself on the{" "}
          <a href="https://nap.edu.au/naplan/key-dates" style={BLOG_LINK} rel="noopener noreferrer">official NAPLAN key dates page</a>.
        </p>

        <h2>Which students sit NAPLAN?</h2>
        <p>
          Every student in Years 3, 5, 7 and 9 at a participating school is expected to take part. Parents and carers can
          withdraw a child for reasons such as religious beliefs or philosophical objections. This is done through a withdrawal
          form, so talk to your school if you're considering it. Some students with disability may be eligible for adjustments or
          an exemption; again, your school is the place to start that conversation.
        </p>

        <h2>What NAPLAN 2027 tests</h2>
        <p>NAPLAN covers four areas:</p>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col" style={{ width: "28%" }}>Test</th>
                <th scope="col">What it covers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Writing</strong></td>
                <td>One task, a narrative or a persuasive piece, marked against set criteria</td>
              </tr>
              <tr>
                <td><strong>Reading</strong></td>
                <td>Understanding a range of texts: stories, factual articles and persuasive pieces</td>
              </tr>
              <tr>
                <td><strong>Conventions of Language</strong></td>
                <td>Spelling (partly by audio), grammar and punctuation</td>
              </tr>
              <tr>
                <td><strong>Numeracy</strong></td>
                <td>Number, algebra, measurement, space, statistics and probability</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          NAPLAN has been online since 2022, with one exception: Year 3 students still do the Writing test on paper. Each test
          runs for roughly 40 to 65 minutes, shorter in the younger years, longer for Years 7 and 9.
        </p>

        <h2>How the tests run</h2>
        <p>
          Schools sit the tests in a set order: Writing first, then Reading, then Conventions of Language, then Numeracy. The
          reading, conventions and numeracy tests are adaptive (also called "tailored"): the questions adjust to how your child
          is answering, so a child who's doing well sees harder questions, and a child who's finding it tough sees easier ones.
          It's worth telling your child this in advance: if the questions start feeling difficult, that's normal and not a sign
          they're doing badly.
        </p>
        <p>
          One thing specific to Years 7 and 9 numeracy: the test starts with a short non-calculator section, then an on-screen
          calculator unlocks for the rest, and once it unlocks, they can't go back. The official public demonstration site is a
          good way for your child to get familiar with the online format, the tools, and how the questions work before the day.
        </p>

        <h2>When will NAPLAN 2027 results come out?</h2>
        <p>
          Results are released in stages. Based on the usual pattern, schools receive preliminary results from around April and
          full results around June, and parents and carers receive their child's Individual Student Report through the school in
          early Term 3, around July. National results are usually published on the My School website around August. (Your school
          confirms the exact timing.)
        </p>
        <p>
          Results come as one of four proficiency levels for each test, Exceeding, Strong, Developing, or Needs additional
          support. If you'd like to understand what those mean before they land, we've explained them plainly in our guide to the{" "}
          <Link href="/naplan/proficiency-levels-explained" style={BLOG_LINK}>NAPLAN proficiency levels</Link>, and walked through
          how to read the report in{" "}
          <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>how to read your child's NAPLAN results</Link>.
        </p>

        <h2>How to prepare for NAPLAN 2027 (without overdoing it)</h2>
        <p>
          Here's the honest version, and it's backed by the education authorities themselves: excessive preparation or the use of
          coaching providers is not recommended. NAPLAN assesses skills your child is already learning at school. It isn't a test you cram for. The most useful preparation is calm familiarity with the format, and, if there are genuine gaps, some
          targeted practice on those specific areas rather than drilling everything.
        </p>
        <p>
          If you do want to prepare, the sensible order is: find out where your child actually stands first, then practise the
          specific things that need work. That's exactly what ClassUp's free diagnostic is for: it maps your child's numeracy,
          reading and language conventions skills and gives you an honest picture of what's solid and what's wobbly, well before
          March. For year-level context, see our <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN</Link> and{" "}
          <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN</Link> guides.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_NAPLAN_2027_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}

        <h2>See where your child stands before March, free.</h2>
        <p>
          An honest diagnostic across numeracy, reading and language conventions, and a report that tells you the truth. About 15 minutes a subject.
        </p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST: Free NAPLAN practice (~7 min read)
// ============================================================

const BLOG_FREE_PRACTICE_FAQ = [
  {
    question: "Is there free official NAPLAN practice?",
    answer:
      "Yes. The two official free resources are the NAP public demonstration site (the real online test interface, for format familiarity) and ACARA's 2012–2016 past papers (free to download, with answers).",
  },
  {
    question: "Where can I find free NAPLAN past papers?",
    answer:
      "ACARA publishes the 2012–2016 test papers for Years 3, 5, 7 and 9, free with answer keys. Note they're paper-based and pre-date the current online, adaptive test, so they're best for content review rather than a realistic simulation. Tests after 2016 aren't released.",
  },
  {
    question: "Are NAPLAN past papers still useful?",
    answer:
      "For content and spotting weak areas, yes. For getting used to the actual test-day experience, less so. They don't reflect the current online, adaptive format. Pair them with the NAP demonstration site for the format side.",
  },
  {
    question: "How much NAPLAN practice does my child need?",
    answer:
      "Not a lot. A couple of familiarity sessions on the demo site, some focused practice on genuine weak areas, and understanding over repetition. Authorities advise against excessive drilling, because it tends to raise stress more than results.",
  },
  {
    question: "Is there free NAPLAN practice for Year 5 and Year 7?",
    answer:
      "Yes. The NAP public demonstration site and ACARA's 2012–2016 past papers cover both year levels, and ClassUp's free diagnostic gives a Year 5 or Year 7 child questions pitched at their year level across numeracy, reading and language conventions, with a plain-English report.",
  },
  {
    question: "Is ClassUp's diagnostic really free?",
    answer:
      "Yes. The diagnostic and your first honest report are free. It shows where your child stands across numeracy, reading and language conventions before you decide anything.",
  },
  {
    question: "What's the best free way to prepare for NAPLAN?",
    answer:
      "Use the NAP demonstration site for format familiarity, then find your child's real gaps and practise those specifically, rather than drilling every topic equally.",
  },
];

const BLOG_FREE_PRACTICE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Free NAPLAN practice: what's actually useful (and what isn't)",
    description:
      "An honest guide to free NAPLAN practice: the official resources worth using, what to skip, and why more practice questions isn't the answer.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/free-naplan-practice",
    datePublished: "2026-07-08",
    dateModified: "2026-12-12",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_FREE_PRACTICE_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostFreeNaplanPractice() {
  const post = BLOG_POSTS.find((p) => p.slug === "free-naplan-practice")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Free NAPLAN Practice: What's Actually Useful (and What Isn't) | ClassUp"
        description="An honest guide to free NAPLAN practice: the official resources worth using, what to skip, and why more practice questions isn't the answer."
        canonicalPath="/blog/free-naplan-practice"
        schemaMarkup={BLOG_FREE_PRACTICE_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Search "free NAPLAN practice" and you'll drown in worksheets, past papers and "free" mock tests. A lot of it isn't very
          useful. Here's the honest guide: the genuinely worthwhile free resources, what to skip, and why the number of practice
          questions matters far less than knowing which skills to work on.
        </p>

        <h2>The genuinely useful free resources (both official)</h2>
        <p>There are two free resources actually worth your time, and both come straight from the people who run NAPLAN.</p>
        <p>
          The{" "}
          <a
            href="https://www.nap.edu.au/naplan/public-demonstration-site"
            target="_blank"
            rel="noopener"
            style={BLOG_LINK}
          >
            NAP public demonstration site
          </a>{" "}
          is the closest thing to a dress rehearsal. It's the real online test interface: the same system your child uses on the
          day, with sample questions across all four areas and the on-screen tools students use. No login,
          completely free. Its best use is familiarity: a child who's seen the format is a calmer child on test day. What it won't
          do is mark your child or tell you how they went. It's a walk-through, not an assessment.
        </p>
        <p>
          <a
            href="https://www.acara.edu.au/assessment/naplan/naplan-2012-2016-test-papers"
            target="_blank"
            rel="noopener"
            style={BLOG_LINK}
          >
            ACARA's 2012–2016 past papers
          </a>{" "}
          are the other one, full paper tests for Years 3, 5, 7 and 9, free to download, with answer keys. They're good for
          content familiarity and spotting weak areas. One honest caveat: they're paper-based and pre-date the current online,
          adaptive test and the current curriculum, so treat them as content review rather than a realistic test-day simulation.
          ACARA doesn't release the tests sat after 2016.
        </p>

        <h2>What to be wary of</h2>
        <p>Beyond those two, "free NAPLAN practice" gets murkier. A few things worth a raised eyebrow:</p>
        <ul>
          <li>
            <strong>"Free" mock tests that are really a sign-up funnel.</strong> Plenty of sites offer a free test as a hook into
            a paid product. That's fine if you know that going in. Just don't expect the free part to be the whole picture.
          </li>
          <li>
            <strong>Generic worksheet packs.</strong> Endless questions with no explanation. Your child gets six out of ten, and
            you learn nothing about which four they missed or why.
          </li>
          <li>
            <strong>Anything promising score jumps or "band improvements".</strong> No honest resource can promise a specific
            result, and a promise like that is a reason to be more sceptical, not less.
          </li>
        </ul>

        <h2>Five questions to ask of any free NAPLAN practice test</h2>
        <p>
          Whatever you find, a quick checklist separates useful practice from a time-filler. Before your child spends 45 minutes on
          it, check:
        </p>
        <ol>
          <li>
            <strong>Does every question come with an explanation?</strong> A score alone doesn't tell you what to fix. You want the
            method and the reason the wrong options are wrong.
          </li>
          <li>
            <strong>Does it cover the area you care about?</strong> NAPLAN has four areas: numeracy, reading, writing and
            language conventions (spelling, grammar and punctuation). Many free tests cover only one or two.
          </li>
          <li>
            <strong>Does it match your child's year level?</strong> A Year 7 child on Year 5 questions will feel confident and learn
            little. A Year 5 child on Year 7 questions will feel the opposite.
          </li>
          <li>
            <strong>What does it ask for in return?</strong> An email address is a fair trade. A card number for a "free" trial
            deserves a closer read of the cancellation terms.
          </li>
          <li>
            <strong>Does it tell you what to do next?</strong> The most useful free practice ends with "here's where to focus", not
            just a percentage.
          </li>
        </ol>
        <p>
          Remember too that ACARA says students are not expected to study for NAPLAN. Practice is about familiarity and spotting a
          genuine gap, not cramming.
        </p>

        <h2>Why more questions isn't the answer</h2>
        <p>
          Here's the point most practice resources won't make, because it doesn't sell more worksheets: practising blind is
          inefficient. A pile of questions gives you a score, not a diagnosis. Two children who both score six out of ten can have completely different gaps: one wobbles on fractions, the other on inference. Drilling everything equally
          wastes the very time you're trying to use well.
        </p>
        <p>
          The education authorities make a similar point: excessive coaching and heavy drilling aren't recommended, and tend to
          raise anxiety more than anything else. What actually helps is understanding over repetition: a child who understands why
          an answer is right will outperform one who's memorised hundreds of questions without knowing why.
        </p>

        <h2>A sensible free NAPLAN practice plan</h2>
        <p>You don't need much. A balanced approach beats a marathon:</p>
        <ul>
          <li>A few weeks out: one or two sessions on the NAP demonstration site, just for format familiarity.</li>
          <li>Then: work out where the real gaps are, and focus there, not on everything.</li>
          <li>Throughout: talk through the questions that tripped your child up. The "why" matters far more than the number right.</li>
          <li>The final week: keep it light. Rest does more than another worksheet.</li>
        </ul>
        <p>
          For the dates to plan around, see{" "}
          <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link>. And once results arrive, our guides to{" "}
          <Link href="/naplan/proficiency-levels-explained" style={BLOG_LINK}>NAPLAN proficiency levels</Link> and{" "}
          <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>how to read your child's NAPLAN results</Link> walk
          through what they mean.
        </p>

        <h2>Where ClassUp fits (and we'll be straight about it)</h2>
        <p>
          This is where we come in, so here's the honest version. ClassUp's diagnostic is free, and unlike a worksheet, it
          doesn't just hand you a score. It tells you which specific skills are solid and which are wobbly across numeracy, reading
          and language conventions, in plain English. From there, practice targets the gaps that matter, with a clear explanation
          for every question so a wrong answer becomes a lesson. For year-level context, see our{" "}
          <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN</Link> and{" "}
          <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN</Link> guides.
        </p>
        <p>
          No score promises, no green-tick theatre. If your child is struggling with something, the report says so, which is the
          whole point of it.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_FREE_PRACTICE_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}

        <h2>Find your child's real gaps, free.</h2>
        <p>
          An honest diagnostic across numeracy, reading and language conventions, and a report that tells you the truth, not just
          a score. About 15 minutes a subject.
        </p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST: NAPLAN anxiety: helping your child stay calm (~7 min read)
// ============================================================

const BLOG_NAPLAN_ANXIETY_HELP_FAQ = [
  {
    question: "Is it normal for children to feel anxious about NAPLAN?",
    answer:
      "Yes. Research suggests around half of high-school students worry about NAPLAN, and up to one in five primary students show physical signs of stress. A little nervousness is normal; it's persistent or physical anxiety that's worth gently addressing.",
  },
  {
    question: "How can I help my anxious child before NAPLAN?",
    answer:
      "Acknowledge their feelings, keep your own tone calm (children take their cue from you), reframe the test as a snapshot rather than a judgement, build familiarity with the format rather than cramming, keep normal routines, and praise effort over results.",
  },
  {
    question: "Does practising for NAPLAN reduce or increase anxiety?",
    answer:
      "It depends how. Gentle familiarity with the test format reduces anxiety. Heavy drilling and stacks of practice papers tend to increase it, and experts specifically caution against excessive coaching.",
  },
  {
    question: "Should I let my child skip NAPLAN if they're anxious?",
    answer:
      "Avoiding the test can sometimes reinforce anxiety rather than ease it. If you're worried, talk to your child's school first. They can help you weigh what's best for your child.",
  },
  {
    question: "When should I seek professional help for NAPLAN anxiety?",
    answer:
      "If the anxiety is intense or persistent, with ongoing physical symptoms, real distress, or effects on sleep and daily life, speak to your child's teacher, the school counsellor, or your GP. Headspace supports young people aged 12 to 18.",
  },
  {
    question: "How does ClassUp help reduce NAPLAN stress?",
    answer:
      "ClassUp's free diagnostic gives you an honest, low-pressure picture of where your child stands, so any practice is short, focused and calm, targeting real gaps rather than drilling everything. No score promises, no pressure.",
  },
];

const BLOG_NAPLAN_ANXIETY_HELP_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NAPLAN anxiety: how to help your child stay calm",
    description:
      "A calm, evidence-based guide to NAPLAN anxiety: the signs to watch for, what actually helps, what to avoid, and when to seek support.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-anxiety-helping-your-child",
    datePublished: "2026-07-09",
    dateModified: "2026-07-09",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_NAPLAN_ANXIETY_HELP_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanAnxietyHelpingYourChild() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-anxiety-helping-your-child")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Anxiety: How to Help Your Child Stay Calm | ClassUp"
        description="A calm, evidence-based guide to NAPLAN anxiety: the signs to watch for, what actually helps, what to avoid, and when to seek support."
        canonicalPath="/blog/naplan-anxiety-helping-your-child"
        schemaMarkup={BLOG_NAPLAN_ANXIETY_HELP_SCHEMA}
      />
      <div className="blog-body">
        <p>
          If your child gets anxious about NAPLAN, you're far from alone, and there's a lot you can do. Research suggests around
          half of high-school students worry about how they'll perform, and up to one in five primary-age children show physical
          signs of stress like headaches, trouble sleeping or tummy aches. Here's a calm, practical guide: the signs to watch for,
          what genuinely helps, what to avoid, and when to reach out for support.
        </p>

        <h2>Why NAPLAN causes anxiety</h2>
        <p>
          For many children, NAPLAN is one of the first times they sit a formal, timed, standardised test, and the unfamiliarity
          alone can be unsettling. Add a sense of being compared to classmates, and it's easy to see why nerves build. But here's
          the reassuring part experts consistently make: NAPLAN is a snapshot, not a verdict. It measures literacy and numeracy at
          one moment in time. It isn't a measure of your child's intelligence, worth, or future, and there are no prizes or
          penalties attached to the result.
        </p>

        <h2>Signs your child might be anxious about NAPLAN</h2>
        <p>Anxiety doesn't always show up as "I'm worried." Watch for:</p>
        <ul>
          <li>
            <strong>Physical signs:</strong> headaches, tummy aches, trouble sleeping, or a racing heart around test talk
          </li>
          <li>
            <strong>Avoidance:</strong> not wanting to go to school, or shutting down when NAPLAN comes up
          </li>
          <li>
            <strong>Irritability or tearfulness</strong> that's out of character
          </li>
          <li>
            <strong>Negative self-talk:</strong> "I'm going to fail", "I'm no good at maths"
          </li>
        </ul>
        <p>
          A little nervousness is normal and even helpful. It shows they care and can sharpen focus. It's the persistent or
          physical signs that are worth gently addressing.
        </p>

        <h2>What actually helps (backed by the experts)</h2>
        <p>The strongest evidence points to a handful of simple things:</p>
        <ul>
          <li>
            <strong>Acknowledge the feeling, don't dismiss it.</strong> "It's okay to feel nervous, lots of kids do" works far
            better than "don't worry about it" or "it's not a big deal." Validating the emotion helps it settle.
          </li>
          <li>
            <strong>Manage your own tone.</strong> Children take their cue from you, and this is the single most-cited factor. If
            you're visibly stressed about NAPLAN, they absorb it. Keep the conversation calm and matter-of-fact, like you would
            about sports day.
          </li>
          <li>
            <strong>Reframe what NAPLAN is.</strong> Talk about it as practice for future tests and a snapshot for their teachers,
            not a judgement of them. This reframing is one of the most powerful things you can do.
          </li>
          <li>
            <strong>Build familiarity, not cramming.</strong> A lot of test-day stress is simply fear of the unknown. Letting your
            child explore the official online format ahead of time removes that. Our guide to{" "}
            <Link href="/blog/free-naplan-practice" style={BLOG_LINK}>free NAPLAN practice</Link> walks through the official
            resources worth using. Cramming does the opposite: it raises anxiety.
          </li>
          <li>
            <strong>Keep normal routines.</strong> Enough sleep, regular meals, time to relax after school. Boring, but it genuinely
            reduces stress.
          </li>
          <li>
            <strong>Praise effort, not the result.</strong> "I'm proud of how you kept going" builds resilience; focusing on the
            score builds pressure.
          </li>
        </ul>

        <h2>What to avoid</h2>
        <ul>
          <li>
            Over-talking the test, or assuming your child is anxious when they're not. You can accidentally create the worry.
          </li>
          <li>
            Heavy drilling and stacks of practice papers. Experts specifically caution that excessive coaching tends to raise
            anxiety more than results.
          </li>
          <li>Comparing your child to siblings or classmates.</li>
          <li>
            Letting an anxious child skip the test to avoid it. That can quietly reinforce the anxiety rather than easing it. Talk
            to the school if you're unsure.
          </li>
        </ul>

        <h2>A calmer kind of preparation</h2>
        <p>
          Here's where the anxiety conversation and the preparation conversation meet. The most stressful way to prepare is a pile
          of worksheets that tells your child they got six out of ten and nothing more: it's pressure without direction. The calmer,
          more effective approach is to understand where your child actually stands, then do a little targeted practice on the
          specific things that wobble, in short, low-pressure sessions.
        </p>
        <p>
          That's how ClassUp is built. The free diagnostic gives you an honest picture of your child's numeracy, reading and
          language conventions skills, pitched to feel achievable rather than like an exam, so any practice is focused and calm,
          not a scattergun of stress. No score promises, no pressure. Just clarity about what to work on, well before March. For
          dates to plan around, see our <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link> guide. For
          year-level context, see our <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN</Link> and{" "}
          <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN</Link> hubs. And once results arrive, our guide to{" "}
          <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>how to read your child's NAPLAN results</Link> walks
          through what they mean.
        </p>
        <InPostCTA />

        <h2>When to seek extra support</h2>
        <p>
          If your child's anxiety is intense or persistent, with ongoing physical symptoms, real distress, or effects on sleep and
          daily life, it's worth reaching out. Your child's teacher or school counsellor is a good first port of call, and your GP
          can help too. For young people aged 12 to 18, Headspace (Australia's youth mental health service) offers support. There's
          no need to navigate it alone.
        </p>

        <h2>Frequently asked questions</h2>
        {BLOG_NAPLAN_ANXIETY_HELP_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}

        <h2>A calmer path to NAPLAN: start free.</h2>
        <p>
          An honest diagnostic across numeracy, reading and language conventions, pitched to feel achievable. It tells you what to
          focus on, so preparation stays calm and targeted. About 15 minutes a subject.
        </p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 5: Luna vs Leo (~660 words)
// ============================================================

const BLOG_LUNA_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Luna vs Leo - which ClassUp coach is right for your child?",
  "description": "Luna coaches Year 5. Leo coaches Year 7. Here is how they differ and how to choose.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/luna-vs-leo",
  "datePublished": "2025-03-15",
  "dateModified": "2026-04-29",
  "wordCount": 660,
  "inLanguage": "en-AU"
};
export function BlogPostLunaVsLeo() {
  const post = BLOG_POSTS.find((p) => p.slug === "luna-vs-leo")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Luna vs Leo - which ClassUp coach is right for your child? - ClassUp Blog"
        description="Luna coaches Year 5. Leo coaches Year 7. Here is how they differ, what each one focuses on, and how to choose."
        canonicalPath="/blog/luna-vs-leo"
        schemaMarkup={BLOG_LUNA_SCHEMA}
      />
      <div className="blog-body">
        <p>ClassUp has two coaches: Luna and Leo. They cover the same NAPLAN content, use the same question bank, and are built on the same coaching methodology. The difference is in their style, and for some children, style is the difference between showing up to a session and finding a reason not to.</p>

        <h2>Luna</h2>
        <p>Luna is methodical and warm. She explains every mistake in plain English, not just "wrong", but exactly where the thinking broke down and why a different approach would work. She never rushes. She never repeats the same question. When a child gets something wrong, she moves to a different question on the same skill, using a different context or a different number, until the underlying concept is solid rather than the specific answer memorised.</p>
        <p>Luna is particularly effective for children who get anxious about making mistakes. Her tone does not change based on how many times a child gets something wrong. She treats the fifth incorrect attempt the same way she treats the first: as information about where the gap is, not as a reflection of the child's ability. For children who have started to believe they are "bad at maths" or "bad at writing", this consistency matters more than it might appear.</p>

        <h3>Who tends to do well with Luna</h3>
        <p>Children who prefer to understand the reason behind an answer before moving on. Children who find fast-paced sessions stressful. Children who have had negative experiences with tutors or teachers who showed frustration when they did not understand something quickly. Children who are in <Link href="/naplan-year-5" style={{ color: "#534AB7", fontWeight: 600 }}>Year 5</Link> and still building confidence in the core skills.</p>

        <h2>Leo</h2>
        <p>Leo is direct and energetic. He names mistakes quickly, explains concisely, and moves forward. He celebrates when your child gets something right, specifically rather than generically. He keeps the session moving so it never feels like homework. His explanations are shorter than Luna's, which suits children who find long explanations frustrating or who already have a partial understanding and just need the gap identified.</p>
        <p>Leo is particularly effective for children who get bored easily or who find slower-paced sessions demotivating. He frames each correct answer as a genuine win and each mistake as a puzzle to solve rather than a failure to avoid. For children who are competitive or who respond well to a sense of momentum, Leo's style tends to produce more consistent session attendance.</p>

        <h3>Who tends to do well with Leo</h3>
        <p>Children who prefer to get an answer and move on rather than dwell on explanations. Children who find slower sessions frustrating. Children who are in <Link href="/naplan-year-7" style={{ color: "#534AB7", fontWeight: 600 }}>Year 7</Link> and already have a reasonable foundation but need to sharpen specific skills. Children who are motivated by a sense of progress and forward movement.</p>

        <h2>How to help your child choose</h2>
        <p>Ask your child a simple question: "Do you prefer someone who explains things step by step, or someone who tells you quickly and moves on?" Most children know the answer immediately, and the answer is usually reliable.</p>
        <p>If they are not sure, they can try both. ClassUp lets children switch coaches at any time, with no fee and no limit on the number of switches. The diagnostic results and progress history carry across, so switching coaches does not mean starting again.</p>

        <h2>The honest answer</h2>
        <p>The coach matters less than the consistency of practice. Both Luna and Leo are effective. The research on skill acquisition is clear that the most important variable is not the style of instruction but the frequency and quality of practice.</p>
        <p>The best coach is the one your child will actually want to show up for. Read more about <Link href="/coaches/luna" style={{ color: "#534AB7", fontWeight: 600 }}>Luna</Link> and <Link href="/coaches/leo" style={{ color: "#534AB7", fontWeight: 600 }}>Leo</Link> on their coach pages.</p>
        <p>If your child is indifferent between the two, start with Luna. If they find her too slow after a week, switch to Leo. The goal is to find the environment where your child does their best work, and then to make sure they show up to it consistently.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 6: NAPLAN anxiety - what parents can do (~710 words)
// ============================================================

const BLOG_ANXIETY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "NAPLAN anxiety - what parents can do",
  "description": "NAPLAN anxiety is real. Here is what the research says and what parents can do to help without adding pressure.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/naplan-anxiety-what-parents-can-do",
  "datePublished": "2025-04-01",
  "dateModified": "2026-04-29",
  "wordCount": 710,
  "inLanguage": "en-AU"
};
export function BlogPostNAPLANAnxiety() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-anxiety-what-parents-can-do")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN anxiety - what parents can do - ClassUp Blog"
        description="NAPLAN anxiety is real. Here is what the research says about test anxiety in primary school children, and what parents can do to help without adding pressure."
        canonicalPath="/blog/naplan-anxiety-what-parents-can-do"
        schemaMarkup={BLOG_ANXIETY_SCHEMA}
      />
      <div className="blog-body">
        <p>NAPLAN anxiety is real and it is common. Research on test anxiety in Australian primary school children consistently shows that a significant proportion of students experience elevated stress in the weeks before NAPLAN, and that this stress can affect both their performance on the test and their broader relationship with learning. The good news is that the most effective interventions are practical and available to any parent.</p>

        <h2>What makes NAPLAN anxiety worse</h2>

        <h3>Framing NAPLAN as high-stakes</h3>
        <p>Children are sensitive to parental anxiety. If you are worried about the results, they will be too. Framing NAPLAN as "really important" or "this will affect your future" increases anxiety without improving performance. NAPLAN is a useful diagnostic tool, but it is not a school entrance exam and it does not determine your child's educational pathway. Saying this explicitly, and meaning it, reduces the pressure your child feels.</p>

        <h3>Last-minute cramming</h3>
        <p>Intensive practice in the week before NAPLAN increases anxiety and rarely improves results. The skills tested in NAPLAN are built over months, not days. A child who has been practising consistently for eight weeks will not benefit from three extra practice papers in the final week. A child who has not been practising consistently will not close a meaningful gap in seven days. The week before NAPLAN is better spent on sleep, routine, and reassurance than on extra sessions.</p>

        <h3>Comparison with siblings or peers</h3>
        <p>"Your brother got Exceeding" or "your friend finished the whole paper" are not motivating statements for most children. They are anxiety-inducing ones. NAPLAN results vary significantly between children for reasons that have nothing to do with effort or intelligence, including the specific skills that happen to be tested in a given year and the particular gaps a child has at that point in time. Comparison adds pressure without adding useful information.</p>

        <h2>What actually helps</h2>

        <h3>Preparation, started early</h3>
        <p>The most effective way to reduce NAPLAN anxiety is genuine preparation, started well before the test. Children who feel prepared are less anxious. This is not a circular argument: it reflects the well-established relationship between competence and confidence. A child who has practised <Link href="/naplan-year-5-numeracy" style={{ color: "#534AB7", fontWeight: 600 }}>Numeracy</Link> questions until they feel familiar is less likely to be rattled by one on the day.</p>
        <p>The key word is "early". Preparation that starts in Term 1 for a March test gives your child time for steady, unhurried practice on the specific skills that need it. Preparation that starts in the week before the test is too late to build competence and too late to reduce anxiety.</p>

        <h3>Normalising mistakes during practice</h3>
        <p>Children who are afraid of making mistakes are more anxious and learn less efficiently. If your child's practice sessions at home involve frustration when they get something wrong, that frustration is teaching them that mistakes are bad, which increases anxiety and reduces the willingness to attempt difficult questions.</p>
        <p>Explicitly telling your child that mistakes are how learning happens, and demonstrating that you mean it by staying calm when they get something wrong, reduces anxiety and improves the quality of practice. This is harder than it sounds, particularly if you are anxious about the results yourself.</p>

        <h3>Keeping perspective as a parent</h3>
        <p>NAPLAN is one data point at one moment in time. It does not define your child's intelligence, potential, or future. It measures specific, learnable skills in four domains. A low result means those skills need more practice. It does not mean anything broader than that, and saying so to your child, clearly and sincerely, is one of the most useful things you can do.</p>

        <h3>Prioritising sleep and routine in the final week</h3>
        <p>A well-rested child performs better on any cognitive task than an exhausted one. In the week before NAPLAN, prioritise consistent sleep and a calm morning routine over extra practice sessions. The marginal benefit of one more practice paper is far smaller than the benefit of your child arriving at the test rested and calm.</p>

        <h2>A note on ClassUp and anxiety</h2>
        <p>ClassUp is designed to reduce anxiety through preparation. The diagnostic tells your child exactly where they stand before the test, which removes the uncertainty that drives a lot of pre-NAPLAN anxiety. The coaching works on specific gaps across <Link href="/naplan-year-5" style={{ color: "#534AB7", fontWeight: 600 }}>Year 5</Link> and <Link href="/naplan-year-7" style={{ color: "#534AB7", fontWeight: 600 }}>Year 7</Link>, so your child can see their own improvement over time. Luna's coaching style is specifically designed to normalise mistakes as part of learning rather than as failures to avoid.</p>
        <p>We are not a silver bullet for test anxiety, and we would not claim to be. What we can offer is calm, targeted practice. If your child's worry is strong or doesn't settle, talk to their teacher, the school counsellor or your GP.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 7: Year 5 maths struggles in Term 2 (~700 words)
// ============================================================

const BLOG_Y5_MATHS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Year 5 maths struggles in Term 2: what to look out for",
  "description": "Term 2 is when Year 5 maths gets harder. Here is what the curriculum introduces, which concepts trip children up most, and what parents can do.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/year-5-maths-struggles-term-2",
  "datePublished": "2026-04-29",
  "dateModified": "2026-04-29",
  "wordCount": 700,
  "inLanguage": "en-AU"
};
export function BlogPostYear5MathsTerm2() {
  const post = BLOG_POSTS.find((p) => p.slug === "year-5-maths-struggles-term-2")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Year 5 maths struggles in Term 2: what to look out for - ClassUp Blog"
        description="Term 2 is when Year 5 maths gets harder. Here is what the curriculum introduces, which concepts trip children up most, and what parents can do about it."
        canonicalPath="/blog/year-5-maths-struggles-term-2"
        schemaMarkup={BLOG_Y5_MATHS_SCHEMA}
      />
      <div className="blog-body">
        <p>Term 2 is the point in the school year where Year 5 maths shifts from consolidating what children already know to introducing genuinely new and more demanding concepts. If your child seemed confident in Term 1 but is now coming home frustrated or avoiding maths homework, the curriculum is likely the cause, not their ability.</p>

        <h2>What changes in Term 2</h2>
        <p>The Australian Curriculum for Year 5 Numeracy introduces several concepts in Term 2 that require a solid foundation from earlier years. The most significant are fractions and decimals, multi-step problem solving, and the early stages of algebraic thinking. Each of these builds on skills from Year 3 and Year 4, which means a child who has a small gap from a previous year will often hit a wall when the new content arrives.</p>
        <p>Fractions in particular are a common sticking point. In Year 3 and Year 4, fractions are introduced as parts of a whole using simple denominators. In Year 5, children are expected to compare, order, and add fractions with different denominators, and to connect fractions to decimals and percentages. This is a significant conceptual jump, and it happens quickly.</p>

        <h3>Fractions and decimals</h3>
        <p>The most common mistake at this stage is treating the numerator and denominator as separate whole numbers. A child who adds one-half and one-third by adding 1+1 and 2+3 to get two-fifths has not understood that fractions represent a relationship, not two independent numbers. This error is extremely common and does not resolve itself without targeted explanation.</p>
        <p>Connecting fractions to decimals adds another layer. Children who understand that one-half equals 0.5 often struggle to explain why, or to extend that understanding to less familiar fractions like three-eighths. The connection between the fraction notation and the decimal notation needs to be made explicit, not assumed.</p>

        <h3>Multi-step problem solving</h3>
        <p>Term 2 also introduces problems that require two or three steps to solve, rather than the single-operation questions that dominate earlier years. The challenge here is not always the maths itself. It is knowing which operations to apply and in what order. Children who are strong at arithmetic but weak at reading comprehension often struggle with multi-step problems because they misread what the question is asking.</p>
        <p>If your child gets the arithmetic right but the answer wrong, the problem is usually in how they are reading the question. Reading the problem aloud and identifying what is being asked before attempting any calculation is a simple strategy that helps most children at this stage.</p>

        <h2>Signs your child is struggling</h2>
        <p>The signs are usually behavioural before they are academic. These are not signs of laziness. They are signs of a child who does not yet have the tools to approach the problem confidently.</p>
        <ul>
          <li>Avoiding maths homework or rushing through it without checking</li>
          <li>Becoming frustrated quickly when they cannot get the answer immediately</li>
          <li>Getting arithmetic questions right but word problems wrong</li>
          <li>Being able to do a skill in isolation but not in a mixed exercise</li>
          <li>Being unable to explain their reasoning even when they get the answer correct</li>
        </ul>
        <p>The last one is particularly telling: if your child cannot explain how they got an answer, they are likely using a memorised procedure rather than genuine understanding, which breaks down as soon as the question changes slightly.</p>

        <h2>What parents can do</h2>
        <p>The most useful thing you can do at home is not to reteach the content, but to ask your child to explain their thinking. "How did you get that?" is more useful than "let me show you how to do it." If they can explain it, they understand it. If they cannot, the gap is in the reasoning, not the arithmetic.</p>
        <p>For fractions specifically, using physical objects, dividing a piece of paper, cutting an apple, drawing a number line, makes the abstract concrete. Children who struggle with fraction notation often understand fractions perfectly well when they can see them. The notation is the barrier, not the concept.</p>
        <p>If the gaps are consistent across multiple topics, targeted practice that identifies the specific skill that is missing is more efficient than working through a textbook from the beginning. The goal is to find the exact point where the understanding breaks down and work from there, not to re-cover everything your child has already learned.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 8: How to help your child catch up in reading (~690 words)
// ============================================================

const BLOG_READING_CATCHUP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to help your reluctant reader catch up without the battle",
  "description": "Comprehension strategies for reluctant readers aged 10 to 12. What actually works and what makes it worse.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/help-child-catch-up-reading",
  "datePublished": "2026-04-29",
  "dateModified": "2026-04-29",
  "wordCount": 690,
  "inLanguage": "en-AU"
};
export function BlogPostReadingCatchup() {
  const post = BLOG_POSTS.find((p) => p.slug === "help-child-catch-up-reading")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="How to help your reluctant reader catch up without the battle - ClassUp Blog"
        description="Comprehension strategies for reluctant readers aged 10 to 12. What actually works and what makes it worse."
        canonicalPath="/blog/help-child-catch-up-reading"
        schemaMarkup={BLOG_READING_CATCHUP_SCHEMA}
      />
      <div className="blog-body">
        <p>If your child is a reluctant reader, you know the battle. They avoid books, they rush through reading homework, they claim they "don't understand" before they have even tried. If your child is behind in reading at age 10 to 12, they are usually not behind in decoding: they can read the words. The gap is in comprehension: understanding what the words mean together, inferring what is not stated, and thinking critically about what they have read. These are learnable skills, and they respond well to specific, low-pressure practice at home.</p>

        <h2>Why comprehension gaps are different from decoding gaps</h2>
        <p>A child who cannot decode words needs phonics intervention, which is a specific and well-researched area. A child who can decode fluently but struggles to answer comprehension questions has a different problem. They can read the text, but they are not processing it at the level the questions require.</p>
        <p>Comprehension at this age is tested across three levels. The first is literal: the answer is in the text and the child needs to find it. The second is inferential: the answer requires connecting ideas from different parts of the text, or reading between the lines. The third is evaluative: the child needs to think about the author's purpose, the effect of specific word choices, or the reliability of the information presented.</p>
        <p>Most children who are behind in reading are fine at the literal level and struggle at the inferential and evaluative levels. This is important because it means the intervention needs to focus on higher-order thinking, not on reading more text.</p>

        <h2>What makes it worse</h2>
        <p>Forcing a child to read more when they are already resistant to reading is one of the least effective interventions. It increases the association between reading and conflict, which makes the child less likely to read voluntarily, which widens the gap over time.</p>
        <p>Choosing texts that are too difficult has a similar effect. A child who is reading below their year level does not benefit from being given year-level texts and told to try harder. They benefit from texts that are slightly below their current level, where they can practise comprehension strategies without the cognitive load of struggling with the vocabulary at the same time.</p>
        <p>Asking "did you understand it?" after reading is not useful. Most children will say yes regardless of whether they understood it, because they do not want to be wrong. Asking specific questions about the text is more useful, and asking them to predict what will happen next before they read on is more useful still.</p>

        <h2>Strategies that work at home</h2>
        <ul>
          <li><strong>Read together and think aloud:</strong> Reading a text together and thinking aloud about what you are inferring is one of the most effective things a parent can do. "I wonder why the character did that" or "I think the author is trying to make us feel worried here, because of the way they described the weather" models the kind of thinking that comprehension questions require. Children who see this modelled consistently start to do it themselves.</li>
          <li><strong>Ask questions before, during, and after reading:</strong> Before reading: "What do you think this will be about based on the title?" During reading: "Why do you think that happened?" After reading: "What was the most important idea in that section?" These questions are not tests. They are invitations to think, and the goal is to make thinking about text a habit rather than an assessment.</li>
          <li><strong>Use non-fiction texts:</strong> Many children who resist fiction are happy to read about topics they are interested in: sport, animals, history, technology. Non-fiction comprehension uses the same skills as fiction comprehension. If your child will engage with a magazine article about football but not with a novel, use the football article. The skill transfers.</li>
        </ul>

        <h2>How long does it take</h2>
        <p>Reading comprehension builds gradually, over terms rather than weeks. The key word is consistent: fifteen to twenty minutes of focused reading with discussion three or four times a week produces more improvement than an hour of silent reading once a week.</p>
        <p>The goal is not to make your child love reading, though that sometimes happens. The goal is to give them the tools to understand what they read, which is a skill they will use in every subject for the rest of their education.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST 9: The Year 7 transition - high school maths shock (~710 words)
// ============================================================

const BLOG_Y7_MATHS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "The Year 7 transition: high school maths shock",
  "description": "The jump from primary to secondary maths is real. Here is what changes, why children struggle, and how parents can support the transition.",
  "author": { "@type": "Person", "name": "Rahul Tabeck" },
  "publisher": ORGANIZATION_REF,
  "url": "https://www.classup.com.au/blog/year-7-high-school-maths-shock",
  "datePublished": "2026-04-29",
  "dateModified": "2026-04-29",
  "wordCount": 710,
  "inLanguage": "en-AU"
};
export function BlogPostYear7MathsShock() {
  const post = BLOG_POSTS.find((p) => p.slug === "year-7-high-school-maths-shock")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="The Year 7 transition: high school maths shock - ClassUp Blog"
        description="The jump from primary to secondary maths is real. Here is what changes in the curriculum, why children struggle, and how parents can support the transition without adding pressure."
        canonicalPath="/blog/year-7-high-school-maths-shock"
        schemaMarkup={BLOG_Y7_MATHS_SCHEMA}
      />
      <div className="blog-body">
        <p>The jump from primary school maths to secondary school maths is one of the most significant curriculum transitions in the Australian school system. Children who were confident in Year 6 often find themselves struggling in Year 7, not because they have forgotten what they learned, but because the pace, the abstraction, and the expectations have all changed at once.</p>

        <h2>What actually changes</h2>
        <p>In primary school, maths is largely concrete. Problems involve real objects, familiar contexts, and single operations. The curriculum moves at a pace that allows most children to consolidate each concept before the next one arrives. Teachers have more time to identify individual gaps and address them.</p>
        <p>In secondary school, maths becomes abstract much faster. Algebra, which most children encounter seriously for the first time in Year 7, requires thinking about unknown quantities and relationships rather than specific numbers. The pace of the curriculum increases significantly: a secondary maths class often moves to a new topic before every student has mastered the last one. And the class sizes are often larger, which means less individual attention when a child falls behind.</p>

        <h3>The algebra wall</h3>
        <p>Algebra is the concept that causes the most difficulty in Year 7. The transition from arithmetic to algebra requires a shift in thinking that many children find genuinely difficult.</p>
        <blockquote>
          <p>In arithmetic, the equals sign means "the answer is". In algebra, it means "these two things are the same".</p>
        </blockquote>
        <p>That is a subtle but important difference, and children who have not made that shift will struggle with every algebraic concept that follows.</p>
        <p>The most common algebraic errors in Year 7 are: treating variables as labels rather than unknowns, applying arithmetic rules to algebraic expressions incorrectly, and struggling with the order of operations when expressions become more complex. Each of these is fixable with targeted practice, but they need to be identified specifically rather than addressed with general "more algebra" practice.</p>

        <h3>Negative numbers</h3>
        <p>Negative numbers are another Year 7 sticking point. Most children have encountered negative numbers informally, as temperatures, debts or floors below ground level, but Year 7 requires them to operate with negative numbers formally, starting with adding and subtracting them. The rules can feel counterintuitive, and children who try to apply their arithmetic intuition rather than learning the rules explicitly will make consistent errors.</p>

        <h2>Why the transition is harder than it looks</h2>
        <p>The difficulty of the Year 7 maths transition is often underestimated because children who struggled in primary school are expected to struggle, and children who were strong in primary school are expected to be fine. Neither assumption is reliable.</p>
        <p>A child who was strong in primary school maths may have been strong because they are good at following procedures. Secondary school maths requires understanding why procedures work, not just how to apply them. A child who has been successful through procedural fluency alone will often hit a wall when the procedures become more complex and the underlying concepts are required.</p>
        <p>A child who struggled in primary school may have specific, addressable gaps rather than a general weakness in maths. Identifying those gaps specifically, rather than assuming a general inability, is the more useful approach.</p>

        <h2>How parents can support the transition</h2>
        <p>The most important thing parents can do is normalise the difficulty. The Year 7 maths transition is hard for most children. It is not a sign that your child is not capable of secondary school maths. It is a sign that the curriculum has changed significantly and they need time to adjust.</p>
        <p>Practically, the most useful support is to help your child identify which specific concepts they are struggling with, rather than which topics they dislike. "I don't get algebra" is not actionable. "I don't understand why you can't just add the numbers when there's a letter in the equation" is. The more specific the gap, the more efficiently it can be addressed.</p>
        <p>If your child is in <Link href="/naplan-year-7" style={{ color: "#534AB7", fontWeight: 600 }}>Year 7</Link> and struggling with the pace of the curriculum, the gap is almost always in one or two specific areas rather than across the board. Finding those areas and working on them specifically, with a coach who can explain the concept in a different way when the first explanation does not land, is more efficient than working through the whole curriculum again from the beginning.</p>
        <p>The transition is real, and it is hard. But it is also navigable, and most children who struggle in the first term of Year 7 find their footing by the end of the year if they get the right support early enough.</p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}


// ============================================================
// POST: Summer holidays before NAPLAN (Nov 2026)
// ============================================================

const BLOG_SUMMER_FAQ = [
  {
    question: "Should my child do NAPLAN practice over the summer holidays?",
    answer:
      "A little, yes, but rest comes first. NAPLAN 2027 starts on Wednesday 10 March, only a few weeks into Term 1, so the holidays are a useful window. Short, light sessions a few times a week are plenty. Long daily drilling over summer tends to backfire.",
  },
  {
    question: "When should we start preparing for NAPLAN 2027?",
    answer:
      "Late in the holidays is a good time to get a clear picture of where your child stands, so Term 1 is spent on the right skills. Starting with a diagnostic rather than a stack of practice papers means you know what to focus on before school is back.",
  },
  {
    question: "What should a Year 5 or Year 7 child practise over summer?",
    answer:
      "Whatever their actual gaps are. For many Year 5 children that's fractions, multi-step word problems and spelling patterns. For many Year 7 children it's inference in longer texts, ratio and early algebra. A diagnostic tells you which applies to your child.",
  },
  {
    question: "How much practice is too much in the holidays?",
    answer:
      "If your child is dreading it, it's too much. Holidays are for recharging. A few short sessions a week, mixed with plenty of reading for fun and everyday maths, keeps skills warm without burning goodwill before the school year starts.",
  },
  {
    question: "Is ClassUp free over the summer holidays?",
    answer:
      "Yes. ClassUp's summer holiday program is free until 28 January 2027 and covers Year 5 and Year 7 Numeracy, Reading and Language Conventions. The first 100 families get a place and anyone after that joins a queue. No credit card is needed.",
  },
];

const BLOG_SUMMER_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Summer holidays before NAPLAN: a calm plan for Year 5 and Year 7",
    description:
      "How to use the summer holidays before NAPLAN 2027 well: rest first, a clear picture of your child's skills, and short practice that feels good.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/summer-holiday-naplan-practice",
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_SUMMER_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostSummerHolidayNaplan() {
  const post = BLOG_POSTS.find((p) => p.slug === "summer-holiday-naplan-practice")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Summer Holiday NAPLAN Practice: A Calm Plan for Year 5 & 7 | ClassUp"
        description="How to use the summer holidays before NAPLAN 2027 well: rest first, a clear picture of your child's skills, and short practice that feels good."
        canonicalPath="/blog/summer-holiday-naplan-practice"
        schemaMarkup={BLOG_SUMMER_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Here's the thing about NAPLAN 2027: it starts on Wednesday 10 March, only a few weeks into Term 1. By the time
          school is back and everyone has found their new classroom, the test is close. That makes the summer holidays the
          one long, unhurried stretch you get before it. Used well, it can take a lot of the stress out of March. Used badly,
          it becomes a boot camp nobody enjoys. Here's a calm plan for families with a child heading into Year 5 or Year 7.
        </p>

        <h2>Step one: actually rest</h2>
        <p>
          Start with the holiday. Children who come into Term 1 rested learn faster than children who spent January doing
          worksheets they resented. The first week or two after school finishes should have no NAPLAN in it at all. Beach,
          cricket, cousins, books, boredom. All of it counts.
        </p>

        <h2>Step two: find out where your child really stands</h2>
        <p>
          The biggest waste of holiday time is practising things your child can already do. A pile of practice papers will tell
          you they got 7 out of 10. It won't tell you whether the three misses were fractions, a misread question or a
          spelling pattern, and those need very different help.
        </p>
        <p>
          So before any practice, get a clear picture. That's what ClassUp's diagnostic is for: about 15 minutes for each of
          Numeracy, Reading and Language Conventions, pitched so your child feels capable rather than examined, with an honest
          report that names real strengths and real gaps in plain English. Late January is a lovely time to do it: holiday
          brains are rested, and you still have the run into Term 1 to act on what you learn.
        </p>

        <h2>Step three: little and often, on the right skills</h2>
        <p>Once you know the gaps, keep practice short and specific. A few sessions a week is plenty in the holidays.</p>
        <ul>
          <li>
            <strong>Heading into Year 5:</strong> fractions and decimals, multi-step word problems, unit conversions, and the
            spelling patterns that trip up 9 and 10 year olds. See our{" "}
            <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN guide</Link> for the full picture.
          </li>
          <li>
            <strong>Heading into Year 7:</strong> inference in longer texts, author's purpose in persuasive writing, ratio and
            early algebra. NAPLAN lands in the first weeks of high school, so a confident start matters. See our{" "}
            <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN guide</Link>.
          </li>
        </ul>
        <p>
          The rule of thumb: if your child is dreading it, it's too much. Stop while it still feels good, and come back
          another day.
        </p>

        <h2>Step four: let the holidays do the teaching</h2>
        <p>Some of the best NAPLAN practice doesn't look like NAPLAN practice at all.</p>
        <ul>
          <li>
            <strong>Reading for fun.</strong> Anything they love: comics, sport biographies, fantasy series, the newspaper
            cricket report. Ask "why do you think the writer said it that way?" now and then. That one question builds the
            analysing skills Year 7 reading leans on hardest.
          </li>
          <li>
            <strong>Everyday maths.</strong> Splitting a pizza (fractions), working out the change at the shop (money),
            how long until we get there (time and distance), doubling a recipe (ratio).
          </li>
          <li>
            <strong>Writing that matters to them.</strong> A postcard to a grandparent, a holiday diary, a persuasive case for
            a later bedtime. Spelling and punctuation stick better when the writing has a real reader.
          </li>
        </ul>

        <h2>Step five: get familiar with the format, gently</h2>
        <p>
          A lot of test-day nerves come from the unknown. Late in the holidays or early in Term 1, let your child have a look
          at the official NAPLAN public demonstration site so the online format feels familiar. Our guide to{" "}
          <Link href="/blog/free-naplan-practice" style={BLOG_LINK}>free NAPLAN practice</Link> covers what's worth using, and
          if nerves are already showing up, our guide to{" "}
          <Link href="/blog/naplan-anxiety-helping-your-child" style={BLOG_LINK}>NAPLAN anxiety</Link> has practical ways to
          help.
        </p>

        <h2>Our free summer holiday program</h2>
        <p>
          We built ClassUp's summer program for exactly this window. The first 100 families get the program free until 28
          January 2027: the diagnostic, an honest report, one practice test a week in each subject, and daily practice with
          Luna or Leo that adapts to your child's actual gaps, across Year 5 and Year 7 Numeracy, Reading and Language Conventions. Every question explains the method and the
          common mistake, so a wrong answer turns into the next right one. No credit card, and nothing to cancel.
        </p>
        <p>
          We won't promise a particular result. Nobody honestly can. What we will give you is a clear picture of where your
          child stands, and practice aimed at the skills that need it, well before March. For dates to plan around, see our{" "}
          <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link> guide.
        </p>
        <InPostCTA />

        <h2>Frequently asked questions</h2>
        {BLOG_SUMMER_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}

        <h2>Rest, then a clear picture, then a little practice.</h2>
        <p>
          That's the whole plan. Join the free summer program and find out where your child really stands,
          in about 15 minutes a subject.
        </p>
        <InPostCTA />
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: How NAPLAN online adaptive testing works (~5 min read)
// ============================================================

const BLOG_ADAPTIVE_FAQ = [
  {
    question: "Is NAPLAN adaptive?",
    answer:
      "Yes. NAPLAN online reading, numeracy and conventions of language tests are tailored (adaptive). The test adjusts to the student's answers, so the next questions may be easier or harder.",
  },
  {
    question: "Does my child get an easier test if they struggle?",
    answer:
      "They may be given a set of questions that better matches their achievement level. Every student's result is reported on the same NAPLAN scale, based on both the number and the complexity of the questions they answer correctly.",
  },
  {
    question: "Do two children in the same class get the same NAPLAN questions?",
    answer:
      "Not necessarily. Students at each level start with a similar set of questions, then the test branches onto easier or harder pathways depending on their answers.",
  },
  {
    question: "Does changing an answer affect which questions come next?",
    answer:
      "According to education department guidance, changing an answer does not change the branching, but it can change the final score.",
  },
  {
    question: "Should I prepare differently because NAPLAN is adaptive?",
    answer:
      "Preparation is the same in spirit: build understanding and be familiar with the format. Because the test adapts, there is no reason to rush or to fear a hard question. The NAP public demonstration site is the best free way to see the format.",
  },
];

const BLOG_ADAPTIVE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How NAPLAN online adaptive testing works: what parents should know",
    description:
      "NAPLAN online is a tailored (adaptive) test. What that means for your child, what it doesn't mean, and what it changes for preparation.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/how-naplan-online-adaptive-testing-works",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_ADAPTIVE_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanAdaptive() {
  const post = BLOG_POSTS.find((p) => p.slug === "how-naplan-online-adaptive-testing-works")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="How NAPLAN Online Adaptive Testing Works: A Parent's Guide | ClassUp"
        description="NAPLAN online is a tailored (adaptive) test. What that means for your child, what it doesn't mean, and what it changes for preparation."
        canonicalPath="/blog/how-naplan-online-adaptive-testing-works"
        schemaMarkup={BLOG_ADAPTIVE_SCHEMA}
      />
      <div className="blog-body">
        <p>
          NAPLAN is not one fixed test that every child sits identically. Online, the reading, numeracy and conventions of language
          tests are <strong>tailored</strong>, also called adaptive. Here's what that means in plain English, and what it does and
          doesn't change for your child.
        </p>

        <h2>What "adaptive" means</h2>
        <p>
          According to the official NAP website, students at each year level start with a similar set of questions. Depending on
          how a student answers, the next set may be easier or more difficult. At several points the test branches each student
          onto a pathway that suits their answers so far.
        </p>
        <p>
          The aim, in ACARA's words, is to let all students show what they know and to stay engaged, rather than facing a run of
          questions that are far too hard or far too easy.
        </p>

        <h2>How the result is worked out</h2>
        <p>
          A student's overall result is based on both the <em>number</em> and the <em>complexity</em> of the questions they answer
          correctly. That is why two children who answer the same number of questions correctly can receive different results.
          Results from online and paper tests are reported on the same NAPLAN scale.
        </p>
        <p>
          Each student answers the same number of questions as in the old paper tests, but the pool of possible questions is
          larger, which gives broader coverage of the curriculum.
        </p>

        <h2>What it doesn't mean</h2>
        <ul>
          <li>
            <strong>It doesn't mean a harder question is bad news.</strong> Meeting more difficult questions can simply mean the
            test is finding the edge of what your child can do.
          </li>
          <li>
            <strong>It doesn't mean your child is being graded on a different scale.</strong> Everyone is reported on the same
            NAPLAN scale, regardless of the pathway taken.
          </li>
          <li>
            <strong>It doesn't mean changing an answer sends them down a different path.</strong> Education department guidance
            says changing an answer doesn't affect the branching, though it can affect the final score.
          </li>
        </ul>

        <h2>One extra detail for Years 7 and 9 numeracy</h2>
        <p>
          The Year 7 and Year 9 numeracy test has two sections, a non-calculator section and a calculator section. The online
          calculator becomes available after the non-calculator section is finished. Year 5 numeracy has no calculator.
        </p>

        <h2>What it changes for preparation</h2>
        <p>
          Not much, and that's reassuring. Because the test tailors itself, you can't predict exactly which questions your child
          will meet, so drilling a fixed list isn't a good use of time. What helps is understanding the underlying skills and being
          comfortable with the on-screen format. The{" "}
          <a
            href="https://www.nap.edu.au/naplan/public-demonstration-site"
            target="_blank"
            rel="noopener noreferrer"
            style={BLOG_LINK}
          >
            NAP public demonstration site
          </a>{" "}
          lets your child see the real interface. Our guide to{" "}
          <Link href="/blog/free-naplan-practice" style={BLOG_LINK}>free NAPLAN practice</Link> covers what's worth using, and{" "}
          <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link> covers when to plan for.
        </p>
        <p>
          ClassUp's free diagnostic is not NAPLAN and doesn't try to copy its scoring. It's a way to find where your child's skills
          are strong and where they wobble, so any practice you do goes to the right place.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_ADAPTIVE_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Source: official NAP website pages on tailored tests and online assessment, and the NAP parents and carers page. Check
          nap.edu.au for the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: When do NAPLAN results come out? (~4 min read)
// ============================================================

const BLOG_RESULTS_TIMING_FAQ = [
  {
    question: "When do NAPLAN results come out?",
    answer:
      "For 2026, schools began giving families individual student reports from the start of Term 3, and the national results were released on 5 August 2026. Timing can vary between states and territories, and the 2027 timing hasn't been published yet.",
  },
  {
    question: "How will I get my child's NAPLAN result?",
    answer:
      "Every student who sits NAPLAN receives an individual student report. State and territory test authorities provide the reports to schools, and schools give them to parents and carers.",
  },
  {
    question: "What does the individual student report show?",
    answer:
      "The report shows your child's result against NAPLAN proficiency standards, so it tells you whether they are Needs additional support, Developing, Strong or Exceeding in each area. Our proficiency levels guide explains what each level means.",
  },
  {
    question: "Can I compare this year's report with the last one?",
    answer:
      "Yes, for the recent cycles. Victorian information for parents says reports from the 2024 and 2026 NAPLAN cycles use the same proficiency levels and can be compared. Always check the explanation on the front page of the report.",
  },
  {
    question: "Does the school-wide result mean the same as my child's report?",
    answer:
      "No. National, state and school-level results are published separately from individual reports, and they describe groups of students. Your child's report describes your child.",
  },
];

const BLOG_RESULTS_TIMING_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "When do NAPLAN results come out? What parents get, and when",
    description:
      "When NAPLAN results reached families in 2026, how individual student reports work, and what to expect for 2027.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/when-do-naplan-results-come-out",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_RESULTS_TIMING_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanResultsTiming() {
  const post = BLOG_POSTS.find((p) => p.slug === "when-do-naplan-results-come-out")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="When Do NAPLAN Results Come Out? A Parent's Guide | ClassUp"
        description="When NAPLAN results reached families in 2026, how individual student reports work, and what to expect for 2027."
        canonicalPath="/blog/when-do-naplan-results-come-out"
        schemaMarkup={BLOG_RESULTS_TIMING_SCHEMA}
      />
      <div className="blog-body">
        <p>
          NAPLAN is sat in March, but families don't see results straight away. Here is how the timing worked in 2026, how your
          child's report reaches you, and what we don't yet know about 2027.
        </p>

        <h2>What happened in 2026</h2>
        <ul>
          <li>
            <strong>March:</strong> students sat the tests online in the national test window.
          </li>
          <li>
            <strong>Start of Term 3:</strong> according to the NAP website, parents and carers received their child's individual
            student report from school from the start of Term 3. Victoria's assessment authority (VCAA) scheduled its 2026
            results release for Monday 13 July.
          </li>
          <li>
            <strong>5 August 2026:</strong> the national results, which describe groups of students rather than your child,
            were released.
          </li>
        </ul>
        <p>
          The NAP website notes that individual student reports are provided to schools by each state or territory's test
          authority, so the timing can differ a little between states.
        </p>

        <h2>What is in your child's report</h2>
        <p>
          Every student who sits NAPLAN receives an individual student report. It reports your child's result against the NAPLAN
          proficiency standards, with a short explanation on the front page of how to read it. Our guide to{" "}
          <Link href="/naplan/proficiency-levels-explained" style={BLOG_LINK}>NAPLAN proficiency levels</Link> and our post on <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>how to read your child's results</Link> explain what each
          level means in plain English.
        </p>
        <p>
          Victorian guidance for parents adds that reports from the 2024 and 2026 cycles use the same proficiency levels, so they
          can be compared. Treat a report as one snapshot to talk through with your child's teacher, not a verdict.
        </p>

        <h2>What about 2027?</h2>
        <p>
          The test window for 2027 is 10 to 22 March (see our{" "}
          <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link> guide). We haven't seen official
          release dates for the 2027 results yet, and we won't guess. If 2026 is a guide, expect reports around the start of Term
          3, but check with your school.
        </p>

        <h2>While you wait</h2>
        <p>
          Results arrive months after the test, so they can't tell you what to work on now. If you want to know where your child's
          skills are today, ClassUp's free diagnostic is a way to find the gaps. It isn't NAPLAN, and it doesn't predict a result.
          For the official free resources, see{" "}
          <Link href="/blog/free-naplan-practice" style={BLOG_LINK}>our guide to free NAPLAN practice</Link>.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_RESULTS_TIMING_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: NAP website pages on results and reports (nap.edu.au) and the VCAA parent information on individual student
          reports. Check nap.edu.au and your school for the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: Is NAPLAN compulsory? (~4 min read)
// ============================================================

const BLOG_COMPULSORY_FAQ = [
  {
    question: "Is NAPLAN compulsory?",
    answer:
      "All students in Years 3, 5, 7 and 9 are expected to sit the tests. Parents and carers can withdraw their child, and a small number of students may be formally exempt. The process runs through your child's school and your state or territory's test authority.",
  },
  {
    question: "Can I withdraw my child from NAPLAN?",
    answer:
      "Yes. The NAP website says parents and carers may withdraw their child, giving religious beliefs or philosophical objections to testing as examples. A formal request goes to the principal before testing, following your state or territory's process.",
  },
  {
    question: "What is the difference between a withdrawal and an exemption?",
    answer:
      "A withdrawal is a parent or carer's decision. An exemption is for specific circumstances, such as a student with a language background other than English who has been in Australia for less than one year, or a student with significant disability who cannot access the tests even with adjustments. Both need the right consent and process through the school.",
  },
  {
    question: "What if my child is sick on test day?",
    answer:
      "Schools run catch-up sessions within the test window. A student is recorded as absent if they can't attend the scheduled session or the catch-up. If your child returns to school within the window, ask the school about a catch-up.",
  },
  {
    question: "Can my child get help with NAPLAN if they have a disability?",
    answer:
      "Adjustments are available to help students with disability access the tests. Schools work with parents and carers to decide what is reasonable for each child. Talk to your child's school well before the test window.",
  },
  {
    question: "Where do I find the withdrawal or exemption form?",
    answer:
      "Ask your child's school. Forms and processes are set by each state and territory's test administration authority, so the school is the right first stop.",
  },
];

const BLOG_COMPULSORY_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Is NAPLAN compulsory? Withdrawals, exemptions and absences",
    description:
      "Who is expected to sit NAPLAN, how parents can withdraw a child, who can be exempt, and what happens if your child is away.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/is-naplan-compulsory",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_COMPULSORY_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanCompulsory() {
  const post = BLOG_POSTS.find((p) => p.slug === "is-naplan-compulsory")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Is NAPLAN Compulsory? Withdrawals, Exemptions and Absences | ClassUp"
        description="Who is expected to sit NAPLAN, how parents can withdraw a child, who can be exempt, and what happens if your child is away on test day."
        canonicalPath="/blog/is-naplan-compulsory"
        schemaMarkup={BLOG_COMPULSORY_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Short answer: all students in Years 3, 5, 7 and 9 are expected to sit NAPLAN, but parents and carers can withdraw their
          child, and a few students may be formally exempt. Here is how each works, based on the national NAP website.
        </p>

        <h2>Who is expected to sit NAPLAN</h2>
        <p>
          All students in Years 3, 5, 7 and 9 are expected to take part. A student can be recorded as absent, exempt or
          withdrawn, and can be absent or exempt from one or more tests rather than all of them.
        </p>

        <h2>Withdrawing your child</h2>
        <ul>
          <li>
            <strong>Who decides:</strong> parents and carers. The NAP website gives religious beliefs or philosophical objections
            to testing as examples of reasons.
          </li>
          <li>
            <strong>How:</strong> a formal request goes to the school principal before testing, following your state or
            territory's process. Ask the school for the form.
          </li>
        </ul>
        <p>
          The national page doesn't say how a withdrawal affects a school's reporting, so ask your school if that matters to you.
          If you are unsure, it helps to talk with your child's teacher first about what the results are used for. Our guide to{" "}
          <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>reading NAPLAN results</Link> covers what a report does
          and doesn't tell you.
        </p>

        <h2>Exemptions</h2>
        <p>An exemption is different from a withdrawal. The NAP website describes two situations:</p>
        <ul>
          <li>
            <strong>Language background other than English:</strong> the student has been in Australia for less than one year.
            They are not automatically exempt and should be given the chance to take part. An exemption can cover one test, such
            as reading, but not others, such as numeracy.
          </li>
          <li>
            <strong>Disability:</strong> for students with significant intellectual disability and/or significant co-existing
            conditions that severely limit their capacity to take part, and who cannot access the tests even with adjustments.
            The decision follows consultation between the principal, the student and the parent or carer.
          </li>
        </ul>
        <p>Schools must consult the parent or carer and get signed consent before testing begins.</p>

        <h2>Adjustments for students with disability</h2>
        <p>
          Adjustments come first: an exemption only applies if a student can't access the tests even with them. Schools work with
          families to decide what is reasonable for each child, so raise it with your child's school well before the test window. For 2027 the
          window is 10 to 22 March (see <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link>).
        </p>

        <h2>If your child is away on test day</h2>
        <p>
          A student is recorded as absent if they can't attend the scheduled session or the catch-up session. Principals are
          encouraged to support students who return within the test window, so ask your school about catch-up sessions.
        </p>

        <h2>If you do take part</h2>
        <p>
          ACARA says students aren't expected to study for NAPLAN. A calm, familiar start is plenty: our{" "}
          <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>guide to preparing for NAPLAN</Link> and the official{" "}
          <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site guide</Link> are good places
          to start.
        </p>
        <InPostCTA />

        <h2>Frequently asked questions</h2>
        {BLOG_COMPULSORY_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Source: the NAP website's student participation page (nap.edu.au). Processes and forms vary by state and territory, so
          check with your school. This is general information, not advice about your child's circumstances.
        </p>
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: Does NAPLAN matter? (~4 min read)
// ============================================================

const BLOG_MATTER_FAQ = [
  {
    question: "Does NAPLAN matter?",
    answer:
      "It gives you a snapshot of how your child is doing against national proficiency standards, and a starting point for a conversation with their teacher. It is one measure, taken on the test days, not a verdict on your child.",
  },
  {
    question: "Does NAPLAN affect school entry?",
    answer:
      "Victorian guidance for parents says some schools may ask for NAPLAN reports, in addition to school reports, as part of their admissions process. Policies differ between schools, so check with the schools you are interested in.",
  },
  {
    question: "Is a NAPLAN result part of my child's school report?",
    answer:
      "NAPLAN results come in their own report, in addition to your child's school reports, and are meant to be read alongside other school assessments. Ask your school how it uses them.",
  },
  {
    question: "Who sees my child's NAPLAN report?",
    answer:
      "Your child's individual report goes to you through the school. School-level average results are published separately on the My School website.",
  },
  {
    question: "Does my child need to study for NAPLAN?",
    answer:
      "ACARA says students aren't expected to study for NAPLAN. Familiarity with the format and the online tools is a sensible, low-key way to help.",
  },
];

const BLOG_MATTER_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Does NAPLAN matter? What the results are used for",
    description:
      "What NAPLAN results are used for, whether schools ask for them at enrolment, and how much weight a parent should give them.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/does-naplan-matter",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_MATTER_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostDoesNaplanMatter() {
  const post = BLOG_POSTS.find((p) => p.slug === "does-naplan-matter")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="Does NAPLAN Matter? What the Results Are Used For | ClassUp"
        description="What NAPLAN results are used for, whether schools ask for them at enrolment, and how much weight a parent should give them."
        canonicalPath="/blog/does-naplan-matter"
        schemaMarkup={BLOG_MATTER_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Short answer: NAPLAN matters as a snapshot and a conversation starter, not as a verdict on your child. Here is what the
          results are used for, who sees them, and one thing worth checking if you are choosing a school.
        </p>

        <h2>What NAPLAN results are used for</h2>
        <ul>
          <li>
            <strong>Parents and students:</strong> to see how your child is performing against national proficiency standards, not
            just against others in their class or school, and to discuss progress with teachers.
          </li>
          <li>
            <strong>Teachers and schools:</strong> to identify areas of need, improve teaching programs and set goals in literacy
            and numeracy.
          </li>
          <li>
            <strong>School systems:</strong> to review the effectiveness of programs and support offered to schools.
          </li>
        </ul>

        <h2>Do schools ask for NAPLAN reports at enrolment?</h2>
        <p>
          Some do. Victorian guidance for parents says some schools may ask for NAPLAN reports, in addition to school reports, as
          part of their admissions process. If you are applying to schools, ask each one what it looks at.
        </p>

        <h2>How much weight to give a result</h2>
        <p>
          A NAPLAN result is a snapshot of performance on the test days, and it should be read with care. Your child's teacher
          will have the best insight into their progress, alongside other school assessments. Our guides to{" "}
          <Link href="/blog/how-to-read-naplan-results" style={BLOG_LINK}>reading NAPLAN results</Link> and{" "}
          <Link href="/naplan/proficiency-levels-explained" style={BLOG_LINK}>proficiency levels</Link> explain what each level
          means. If the day itself worries your child, see{" "}
          <Link href="/blog/naplan-anxiety-helping-your-child" style={BLOG_LINK}>helping a child with NAPLAN anxiety</Link>.
        </p>

        <h2>What helps</h2>
        <p>
          ACARA says students aren't expected to study for NAPLAN. A calm start is plenty: see our{" "}
          <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>guide to preparing for NAPLAN</Link>, and{" "}
          <Link href="/blog/is-naplan-compulsory" style={BLOG_LINK}>is NAPLAN compulsory?</Link> if you have questions about
          participation.
        </p>
        <InPostCTA />

        <h2>Frequently asked questions</h2>
        {BLOG_MATTER_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the Australian Government Department of Education NAPLAN page, the NAP parents and carers page (nap.edu.au) and
          VCAA information for parents on individual student reports. Check with your school for its own policies.
        </p>
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: NAPLAN test day (~4 min read)
// ============================================================

const BLOG_TESTDAY_FAQ = [
  {
    question: "How long are the NAPLAN tests for Year 5 and Year 7?",
    answer:
      "Under normal conditions: writing is 42 minutes for both years. Reading is 50 minutes in Year 5 and 65 in Year 7. Conventions of language is 45 minutes in both. Numeracy is 50 minutes in Year 5 and 65 in Year 7.",
  },
  {
    question: "What order are the NAPLAN tests in?",
    answer:
      "Writing comes first, then reading, then conventions of language, then numeracy. Reading, conventions and numeracy follow that sequence, and Years 5 and 7 writing tests start on day 1 of the window.",
  },
  {
    question: "Is there a timer?",
    answer:
      "Yes. A timer on screen shows the time allocated for the test under normal test conditions.",
  },
  {
    question: "Are the NAPLAN tests all on one day?",
    answer:
      "No. Schools schedule the tests across the national test window. For 2027 the window is 10 to 22 March, and your school chooses the days within it.",
  },
  {
    question: "What does my child need to bring?",
    answer:
      "Your school will tell you. Schools set up the devices and the test sessions, so check the information your child's school sends home.",
  },
  {
    question: "Does my child need to study for NAPLAN?",
    answer:
      "ACARA says students aren't expected to study for NAPLAN, and does not recommend excessive preparation. Getting familiar with the online format is a sensible, low-key step.",
  },
];

const BLOG_TESTDAY_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NAPLAN test day: what happens, in what order, and for how long",
    description:
      "The four NAPLAN tests for Year 5 and Year 7, the order they run in, how long each one is, and what parents can do to make the days calm.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-test-day-what-to-expect",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_TESTDAY_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanTestDay() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-test-day-what-to-expect")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Test Day: What Happens and How Long Each Test Is | ClassUp"
        description="The four NAPLAN tests for Year 5 and Year 7, the order they run in, how long each one is, and what parents can do to keep the days calm."
        canonicalPath="/blog/naplan-test-day-what-to-expect"
        schemaMarkup={BLOG_TESTDAY_SCHEMA}
      />
      <div className="blog-body">
        <p>
          NAPLAN isn't one long exam. It is four tests, sat online across the school's chosen days in the national window. Here
          is what your Year 5 or Year 7 child will do, in order, and for how long, based on the NAP website's test window page.
        </p>

        <h2>The four tests, in order</h2>
        <div style={{ overflowX: "auto" }}>
        <div style={{ overflowX: "auto" }}><table>
          <thead>
            <tr>
              <th>Test</th>
              <th>Year 5</th>
              <th>Year 7</th>
              <th>What it covers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Writing</td>
              <td>42&nbsp;min</td>
              <td>42&nbsp;min</td>
              <td>One writing task, sat online</td>
            </tr>
            <tr>
              <td>2. Reading</td>
              <td>50&nbsp;min</td>
              <td>65&nbsp;min</td>
              <td>Informative, imaginative and persuasive texts, then related questions</td>
            </tr>
            <tr>
              <td>3. Conventions of language</td>
              <td>45&nbsp;min</td>
              <td>45&nbsp;min</td>
              <td>Spelling, grammar and punctuation</td>
            </tr>
            <tr>
              <td>4. Numeracy</td>
              <td>50&nbsp;min</td>
              <td>65&nbsp;min</td>
              <td>Number, algebra, measurement, space, statistics and probability</td>
            </tr>
          </tbody>
        </table></div>
        </div>
        <p>
          Times are the allocations under normal test conditions. Years 5 and 7 writing tests start on day 1, and conventions of
          language and numeracy follow reading in sequence. Schools choose the days within the window, which for 2027 is 10 to 22
          March (see <Link href="/blog/naplan-2027-dates" style={BLOG_LINK}>NAPLAN 2027 dates</Link>).
        </p>

        <h2>On screen</h2>
        <ul>
          <li>A timer on screen shows the time allocated for the test.</li>
          <li>
            The tests are tailored: the questions depend on how your child answers (see{" "}
            <Link href="/blog/how-naplan-online-adaptive-testing-works" style={BLOG_LINK}>how adaptive testing works</Link>).
          </li>
          <li>
            Year 7 numeracy has a non-calculator section and then a calculator section; Year 5 numeracy has no calculator.
          </li>
        </ul>

        <h2>What parents can do</h2>
        <ul>
          <li>
            Let your child try the official{" "}
            <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site</Link> so the screen
            and tools feel familiar.
          </li>
          <li>Keep the days ordinary: sleep, breakfast and a calm morning matter more than extra study.</li>
          <li>
            If nerves are the issue, see our guide to{" "}
            <Link href="/blog/naplan-anxiety-helping-your-child" style={BLOG_LINK}>helping a child with NAPLAN anxiety</Link>.
          </li>
        </ul>
        <p>
          ACARA says students aren't expected to study for NAPLAN, and does not recommend excessive preparation. Our{" "}
          <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>guide to preparing for NAPLAN</Link> keeps it low-key.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_TESTDAY_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's test window page and online assessment page (nap.edu.au) and WA information for parents.
          Check nap.edu.au and your school for the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

// ============================================================
// POST: NAPLAN spelling test and audio dictation (~4 min read)
// ============================================================

const BLOG_SPELLING_FAQ = [
  {
    question: "How does the NAPLAN spelling test work?",
    answer:
      "Spelling is the first section of the conventions of language test. In the spelling section, students hear audio dictation items and also complete proofreading items. A grammar and punctuation section follows.",
  },
  {
    question: "Can my child go back to the spelling section?",
    answer:
      "No. The first section is locked once a student moves on to grammar and punctuation, and a message tells students they can't return to spelling.",
  },
  {
    question: "What if my child can't hear the audio?",
    answer:
      "Students with disability who cannot hear the audio can be provided with alternative questions without audio dictation. Talk to your child's school before the test window.",
  },
  {
    question: "Is the spelling test adaptive?",
    answer:
      "Yes. Conventions of language uses a tailored test design, so the questions adapt to how your child is answering. The spelling section has two branching points.",
  },
  {
    question: "How can my child get used to audio dictation?",
    answer:
      "Try the official public demonstration site for their year level, which includes the conventions of language test with spelling items. It shows the screen, the audio and the question types without any pressure.",
  },
];

const BLOG_SPELLING_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The NAPLAN spelling test: how audio dictation works",
    description:
      "How the NAPLAN spelling section works online, including audio dictation, proofreading items, locked sections and alternatives for students who can't hear the audio.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-spelling-test-audio-dictation",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_SPELLING_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanSpelling() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-spelling-test-audio-dictation")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Spelling Test: How Audio Dictation Works | ClassUp"
        description="How the NAPLAN spelling section works online, including audio dictation, proofreading items, locked sections and alternatives for students who can't hear the audio."
        canonicalPath="/blog/naplan-spelling-test-audio-dictation"
        schemaMarkup={BLOG_SPELLING_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Many parents are surprised that NAPLAN spelling is partly heard, not just read. Here is how the spelling section works
          online, based on the NAP website, and how to help your child feel at home with it.
        </p>

        <h2>Where spelling sits in the test</h2>
        <p>
          Spelling is the first of two sections in the conventions of language test. The second section covers grammar and
          punctuation. Conventions of language is the third test after writing and reading (see{" "}
          <Link href="/blog/naplan-test-day-what-to-expect" style={BLOG_LINK}>what happens on NAPLAN test days</Link>).
        </p>

        <h2>What the spelling section includes</h2>
        <ul>
          <li>
            <strong>Audio dictation:</strong> students hear a spoken item and respond. The NAP website says the conventions of
            language tests contain spelling questions that include audio dictation.
          </li>
          <li>
            <strong>Proofreading items:</strong> in the tailored test design, the first two stages of spelling are audio
            dictation and the third stage is proofreading.
          </li>
          <li>
            <strong>Adapting questions:</strong> the test is tailored, so questions adjust to how your child answers (see{" "}
            <Link href="/blog/how-naplan-online-adaptive-testing-works" style={BLOG_LINK}>how adaptive testing works</Link>).
          </li>
        </ul>

        <h2>The section is locked once your child moves on</h2>
        <p>
          The first section is locked once a student moves to grammar and punctuation, and a message tells students they can't
          return to spelling. It's worth telling your child so they check their answers before moving on.
        </p>

        <h2>If your child can't hear the audio</h2>
        <p>
          Students with disability who cannot hear the audio can be provided with alternative questions without audio dictation.
          Schools work with parents on adjustments, so raise it early. Our post on{" "}
          <Link href="/blog/is-naplan-compulsory" style={BLOG_LINK}>participation, adjustments and exemptions</Link> has more.
        </p>

        <h2>How to help</h2>
        <ul>
          <li>
            Try the official{" "}
            <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site</Link> for your child's
            year level, including the conventions of language test, so the audio and the screen feel familiar.
          </li>
          <li>Reading widely and writing regularly does more for spelling than word lists alone.</li>
          <li>
            See our year guides for{" "}
            <Link href="/naplan-year-5-language-conventions" style={BLOG_LINK}>Year 5</Link> and{" "}
            <Link href="/naplan-year-7-language-conventions" style={BLOG_LINK}>Year 7</Link> language conventions.
          </li>
        </ul>
        <PracticeTestBox subject="conventions" />

        <h2>Frequently asked questions</h2>
        {BLOG_SPELLING_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's pages on online assessment, tailored tests and the public demonstration site (nap.edu.au).
          Check nap.edu.au and your school for the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

const BLOG_WRITING_FAQ = [
  {
    question: "What does the NAPLAN writing test ask students to write?",
    answer:
      "Students write one text, either narrative or persuasive. There is no choice of text type, and it is revealed on the day of the assessment. Students respond to a writing prompt, which is an idea or topic.",
  },
  {
    question: "Can my child choose their writing topic?",
    answer:
      "No. Students are given a prompt. Years 3 and 5 receive different prompts from Years 7 and 9, and students in the same year level may receive different prompts depending on the day. The prompts are designed to be of a similar level of difficulty.",
  },
  {
    question: "How long is the writing test for Year 5 and Year 7?",
    answer:
      "Under normal conditions, the writing test runs for 42 minutes at both Year 5 and Year 7. Writing is the first test for Year 5 and Year 7 students, on the first test day.",
  },
  {
    question: "How is NAPLAN writing marked?",
    answer:
      "Trained assessors mark each response against a rubric with 10 criteria. State and territory test authorities do the marking in their own jurisdictions, using the same rubric, training and quality assurance. Spelling, grammar and punctuation are assessed in context within the writing test.",
  },
  {
    question: "Do students type or handwrite the writing test?",
    answer:
      "Years 5, 7 and 9 type the writing test online. Year 3 students write it on paper.",
  },
  {
    question: "How should my child prepare for NAPLAN writing?",
    answer:
      "The NAP website says the best preparation for NAPLAN is to teach the curriculum. For families, that means regular, relaxed writing practice in both narrative and persuasive styles, plus reading widely. There's no need to memorise a template.",
  },
];

const BLOG_WRITING_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The NAPLAN writing test: what students write and how it is marked",
    description:
      "What the NAPLAN writing test involves: narrative or persuasive text, prompts, test length for Year 5 and Year 7, the 10-criteria marking rubric and how to help at home.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-writing-test-what-to-expect",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_WRITING_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanWriting() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-writing-test-what-to-expect")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Writing Test: What to Expect and How It's Marked | ClassUp"
        description="What the NAPLAN writing test involves: narrative or persuasive text, prompts, test length for Year 5 and Year 7, the 10-criteria marking rubric and how to help at home."
        canonicalPath="/blog/naplan-writing-test-what-to-expect"
        schemaMarkup={BLOG_WRITING_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Writing is the first test Year 5 and Year 7 students sit. Here is what
          the NAP website says the writing test involves, how it is marked and what helps at home.
        </p>

        <h2>What students write</h2>
        <p>
          Students write one text, either narrative or persuasive. There is no choice of text type, and it is revealed on the day
          of the assessment. All year levels write the same text type. The test assesses the accurate, fluent and purposeful
          writing of a text in Standard Australian English.
        </p>

        <h2>The prompt</h2>
        <ul>
          <li>Students respond to a writing prompt, which is an idea or topic. They don't choose their own topic.</li>
          <li>Years 3 and 5 receive different prompts from Years 7 and 9.</li>
          <li>Students in the same year level may receive different prompts depending on the test day.</li>
          <li>Prompts are designed to be of a similar level of difficulty.</li>
        </ul>

        <h2>How long it runs</h2>
        <p>
          Under normal conditions the writing test is 42 minutes for both Year 5 and Year 7, and it comes first on the first test
          day. See{" "}
          <Link href="/blog/naplan-test-day-what-to-expect" style={BLOG_LINK}>NAPLAN test day: what happens and in what order</Link>{" "}
          for all four tests.
        </p>

        <h2>How writing is marked</h2>
        <p>
          Trained assessors mark each response against a rubric with 10 criteria. State and territory test authorities do the
          marking in their own jurisdictions, using the same rubric, training and quality assurance. Spelling, grammar and
          punctuation are assessed in context, within the writing itself.
        </p>

        <h2>How to help at home</h2>
        <ul>
          <li>
            The NAP website says the best preparation for NAPLAN is to teach the curriculum. Regular, relaxed writing in both
            narrative and persuasive styles builds the skill without turning it into a drill.
          </li>
          <li>Read widely together. Exposure to varied texts supports vocabulary and sentence variety.</li>
          <li>
            Practise planning for a few minutes before writing, then rereading and editing. It's a habit that carries into the
            test.
          </li>
          <li>
            Try the official{" "}
            <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site</Link> so the screen and
            the typing feel familiar.
          </li>
          <li>
            For the rest of the test, see our{" "}
            <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>honest guide to preparing for NAPLAN</Link>.
          </li>
        </ul>
        <InPostCTA />

        <h2>Frequently asked questions</h2>
        {BLOG_WRITING_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's writing test page and key dates and test window pages (nap.edu.au). Check nap.edu.au and
          your school for the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

const BLOG_Y5Y7_FAQ = [
  {
    question: "Is NAPLAN harder in Year 7 than Year 5?",
    answer:
      "The tests are built for each year level's curriculum, and the tailored design adapts to how each student answers. What changes is the content, the length of the reading and numeracy tests and, in Year 7, the calculator section in numeracy.",
  },
  {
    question: "Are calculators allowed in Year 5 and Year 7?",
    answer:
      "Year 5 numeracy has no calculator section. Year 7 numeracy has a non-calculator section followed by a calculator section.",
  },
  {
    question: "How long are the tests for Year 5 and Year 7?",
    answer:
      "Under normal conditions: writing is 42 minutes at both year levels, conventions of language is 45 minutes at both, reading is 50 minutes in Year 5 and 65 minutes in Year 7, and numeracy is 50 minutes in Year 5 and 65 minutes in Year 7.",
  },
  {
    question: "Do Year 5 and Year 7 get the same writing prompt?",
    answer:
      "No. Years 3 and 5 receive different prompts from Years 7 and 9. All year levels write the same text type on a given test, either narrative or persuasive, revealed on the day.",
  },
  {
    question: "When is NAPLAN in 2027?",
    answer:
      "The 2027 test window is 10 to 22 March. Check nap.edu.au and your school for your child's exact days.",
  },
];

const BLOG_Y5Y7_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NAPLAN Year 5 vs Year 7: what is different?",
    description:
      "How the NAPLAN tests differ between Year 5 and Year 7: test lengths, the numeracy calculator section and writing prompts.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-year-5-vs-year-7-differences",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_Y5Y7_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanY5vY7() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-year-5-vs-year-7-differences")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Year 5 vs Year 7: What's Different? | ClassUp"
        description="How the NAPLAN tests differ between Year 5 and Year 7: test lengths, the numeracy calculator section and writing prompts."
        canonicalPath="/blog/naplan-year-5-vs-year-7-differences"
        schemaMarkup={BLOG_Y5Y7_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Year 5 and Year 7 students sit the same four NAPLAN tests, in the same order, in the same March window. The differences
          are in the length of some tests, the calculator and the writing prompts. Here they are side by side, based on the NAP
          website.
        </p>

        <h2>Test lengths under normal conditions</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr><th>Test</th><th>Year 5</th><th>Year 7</th></tr>
            </thead>
            <tbody>
              <tr><td>Writing</td><td>42&nbsp;min</td><td>42&nbsp;min</td></tr>
              <tr><td>Reading</td><td>50&nbsp;min</td><td>65&nbsp;min</td></tr>
              <tr><td>Conventions of language</td><td>45&nbsp;min</td><td>45&nbsp;min</td></tr>
              <tr><td>Numeracy</td><td>50&nbsp;min</td><td>65&nbsp;min</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The order is writing, reading, conventions of language, then numeracy. See{" "}
          <Link href="/blog/naplan-test-day-what-to-expect" style={BLOG_LINK}>NAPLAN test day: what to expect</Link>.
        </p>

        <h2>Calculators</h2>
        <p>
          Year 5 numeracy has no calculator section. Year 7 numeracy has a non-calculator section followed by a calculator
          section. Our year guides cover{" "}
          <Link href="/naplan-year-5-numeracy" style={BLOG_LINK}>Year 5 numeracy</Link> and{" "}
          <Link href="/naplan-year-7-numeracy" style={BLOG_LINK}>Year 7 numeracy</Link>.
        </p>

        <h2>Writing prompts</h2>
        <p>
          Years 3 and 5 receive different prompts from Years 7 and 9. Students write either a narrative or a persuasive text,
          revealed on the day, and there is no choice of text type. More in{" "}
          <Link href="/blog/naplan-writing-test-what-to-expect" style={BLOG_LINK}>the NAPLAN writing test</Link>.
        </p>

        <h2>What stays the same</h2>
        <ul>
          <li>Both years sit the tests online, and the reading, conventions and numeracy tests are tailored to each student.</li>
          <li>Both sit in the same national window, 10 to 22 March in 2027.</li>
          <li>
            The NAP website says the best preparation is to teach the curriculum, and ACARA doesn't recommend excessive
            preparation. See our{" "}
            <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>honest guide to preparing</Link>.
          </li>
        </ul>
        <p>
          Year guides: <Link href="/naplan-year-5" style={BLOG_LINK}>Year 5 NAPLAN</Link> and{" "}
          <Link href="/naplan-year-7" style={BLOG_LINK}>Year 7 NAPLAN</Link>.
        </p>
        <PracticeTestBox />

        <h2>Frequently asked questions</h2>
        {BLOG_Y5Y7_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's test window, key dates and writing pages (nap.edu.au). Check nap.edu.au and your school for
          the latest.
        </p>
      </div>
    </BlogLayout>
  );
}

const BLOG_READING_FAQ = [
  {
    question: "What kinds of texts are in the NAPLAN reading test?",
    answer:
      "Students read a range of texts that illustrate different writing styles and answer questions about them. The texts range from short and simple to longer and more complex.",
  },
  {
    question: "What types of questions does the reading test use?",
    answer:
      "Multiple-choice questions and technology-enhanced questions, such as drag-and-drop and hot-text. The public demonstration site shows these item types.",
  },
  {
    question: "Why do two students see texts of different difficulty?",
    answer:
      "The complexity of the texts a student sees depends on the pathway they take through the tailored test design. The test adapts to how each student answers.",
  },
  {
    question: "Does the reading test cover content my child hasn't learned yet?",
    answer:
      "Reading questions are mostly based on skills taught in previous years. A few cover content from the test year and the following year, but they are designed to be answerable using strategies students learned in earlier years.",
  },
  {
    question: "How long is the reading test?",
    answer:
      "Under normal conditions, 50 minutes in Year 5 and 65 minutes in Year 7.",
  },
  {
    question: "How should my child prepare for NAPLAN reading?",
    answer:
      "The NAP website says the best preparation for NAPLAN is to teach the curriculum. At home, that means reading widely, talking about what was read and trying the official demonstration site so the screen and question types feel familiar.",
  },
];

const BLOG_READING_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The NAPLAN reading test: texts, questions and how to help",
    description:
      "What the NAPLAN reading test includes: the range of texts, multiple-choice and technology-enhanced questions, tailored difficulty, test length and how to help at home.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-reading-test-what-to-expect",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_READING_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanReading() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-reading-test-what-to-expect")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Reading Test: What to Expect | ClassUp"
        description="What the NAPLAN reading test includes: the range of texts, multiple-choice and technology-enhanced questions, tailored difficulty, test length and how to help at home."
        canonicalPath="/blog/naplan-reading-test-what-to-expect"
        schemaMarkup={BLOG_READING_SCHEMA}
      />
      <div className="blog-body">
        <p>
          The reading test is the second NAPLAN test Year 5 and Year 7 students sit, straight after writing. Here is what the NAP
          website says it involves and how to help your child feel ready.
        </p>

        <h2>What students read</h2>
        <p>
          Students read a range of texts that illustrate different writing styles and answer questions about them. The texts
          range from short and simple to longer and more complex. The test measures reading of written English, in line with the
          Australian Curriculum: English, and many questions also draw on knowledge of language conventions in context.
        </p>

        <h2>The question types</h2>
        <ul>
          <li>Multiple-choice questions.</li>
          <li>Technology-enhanced questions, such as drag-and-drop and hot-text.</li>
        </ul>
        <p>
          The official{" "}
          <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site</Link> shows these item
          types.
        </p>

        <h2>Why the difficulty differs between students</h2>
        <p>
          The complexity of the texts a student sees depends on the pathway they take through the tailored test design. Read more
          in{" "}
          <Link href="/blog/how-naplan-online-adaptive-testing-works" style={BLOG_LINK}>how NAPLAN's adaptive testing works</Link>.
        </p>

        <h2>How long it runs</h2>
        <p>
          Under normal conditions, 50 minutes in Year 5 and 65 minutes in Year 7. See the{" "}
          <Link href="/blog/naplan-year-5-vs-year-7-differences" style={BLOG_LINK}>Year 5 and Year 7 comparison</Link>.
        </p>

        <h2>What it assumes your child knows</h2>
        <p>
          Reading questions are mostly based on skills taught in previous years. A few cover content from the test year and the
          following year, but they are designed to be answerable with strategies students learned in earlier years.
        </p>

        <h2>How to help at home</h2>
        <ul>
          <li>The NAP website says the best preparation for NAPLAN is to teach the curriculum. Regular reading is the foundation.</li>
          <li>Talk about what your child reads: what the author wants you to think, and which words give it away.</li>
          <li>Mix text types: stories, news, information and opinion pieces.</li>
          <li>
            See our year guides for{" "}
            <Link href="/naplan-year-5-reading" style={BLOG_LINK}>Year 5 reading</Link> and{" "}
            <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>our honest guide to preparing</Link>.
          </li>
        </ul>
        <PracticeTestBox subject="reading" />

        <h2>Frequently asked questions</h2>
        {BLOG_READING_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's reading test and test window pages (nap.edu.au). Check nap.edu.au and your school for the
          latest.
        </p>
      </div>
    </BlogLayout>
  );
}

const BLOG_NUMERACY_FAQ = [
  {
    question: "What does the NAPLAN numeracy test cover?",
    answer:
      "It measures how students apply mathematics knowledge, skills, procedures and processes from the Australian Curriculum: Mathematics, across understanding, fluency, problem-solving and reasoning. Content comes from six strands: number, algebra, measurement, space, statistics and probability.",
  },
  {
    question: "What types of questions are in the numeracy test?",
    answer:
      "Multiple-choice, text entry, and technology-enhanced questions such as drag-and-drop and hot-spot. The public demonstration site shows these item types.",
  },
  {
    question: "Can students use a calculator?",
    answer:
      "Year 7 and Year 9 tests have two sections: a short non-calculator section on arithmetical calculation, then an online calculator is available for the rest. Year 5 has no calculator.",
  },
  {
    question: "Will the test include maths my child has not learned yet?",
    answer:
      "Questions mostly draw on skills taught in earlier years. A few cover content from the test year and the following year.",
  },
  {
    question: "How long is the numeracy test?",
    answer: "Under normal conditions, 50 minutes in Year 5 and 65 minutes in Year 7.",
  },
  {
    question: "How should my child prepare for NAPLAN numeracy?",
    answer:
      "The NAP website says the best preparation for NAPLAN is to teach the curriculum. At home, short, calm practice with the question types, and talking through how an answer was worked out, helps the format feel familiar.",
  },
];

const BLOG_NUMERACY_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The NAPLAN numeracy test: strands, question types and calculators",
    description:
      "What the NAPLAN numeracy test covers: the six strands, question types, calculator rules by year, test length and how to help at home.",
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    url: "https://www.classup.com.au/blog/naplan-numeracy-test-what-to-expect",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    inLanguage: "en-AU",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLOG_NUMERACY_FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  },
];

export function BlogPostNaplanNumeracy() {
  const post = BLOG_POSTS.find((p) => p.slug === "naplan-numeracy-test-what-to-expect")!;
  return (
    <BlogLayout post={post}>
      <SEO
        title="NAPLAN Numeracy Test: What to Expect | ClassUp"
        description="What the NAPLAN numeracy test covers: the six strands, question types, calculator rules by year, test length and how to help at home."
        canonicalPath="/blog/naplan-numeracy-test-what-to-expect"
        schemaMarkup={BLOG_NUMERACY_SCHEMA}
      />
      <div className="blog-body">
        <p>
          Numeracy is the last of the NAPLAN tests. Here is what the NAP website says it involves and how to help your child feel
          ready.
        </p>

        <h2>What it measures</h2>
        <p>
          The test measures how students apply mathematics knowledge, skills, procedures and processes from the Australian
          Curriculum: Mathematics, through understanding, fluency, problem-solving and reasoning.
        </p>

        <h2>The six strands</h2>
        <ul>
          <li>Number</li>
          <li>Algebra</li>
          <li>Measurement</li>
          <li>Space</li>
          <li>Statistics</li>
          <li>Probability</li>
        </ul>

        <h2>The question types</h2>
        <ul>
          <li>Multiple-choice questions.</li>
          <li>Text entry questions.</li>
          <li>Technology-enhanced questions, such as drag-and-drop and hot-spot.</li>
        </ul>
        <p>
          The official{" "}
          <Link href="/naplan-practice-test-demonstration-site" style={BLOG_LINK}>demonstration site</Link> shows these item
          types.
        </p>

        <h2>Calculators</h2>
        <p>
          Year 7 and Year 9 tests have two sections. The first is a short non-calculator section on arithmetical calculation; an
          online calculator is available for the rest. Year 5 has no calculator.
        </p>

        <h2>How long it runs</h2>
        <p>
          Under normal conditions, 50 minutes in Year 5 and 65 minutes in Year 7. See the{" "}
          <Link href="/blog/naplan-year-5-vs-year-7-differences" style={BLOG_LINK}>Year 5 and Year 7 comparison</Link>.
        </p>

        <h2>What it assumes your child knows</h2>
        <p>
          Questions mostly draw on skills taught in earlier years, with a few covering content from the test year and the
          following year.
        </p>

        <h2>How to help at home</h2>
        <ul>
          <li>The NAP website says the best preparation for NAPLAN is to teach the curriculum.</li>
          <li>Ask "how did you work that out?" so reasoning, not just the answer, gets practised.</li>
          <li>Keep sessions short and calm.</li>
          <li>
            See our year guides for{" "}
            <Link href="/naplan-year-5-numeracy" style={BLOG_LINK}>Year 5 numeracy</Link> and{" "}
            <Link href="/how-to-prepare-for-naplan" style={BLOG_LINK}>our honest guide to preparing</Link>.
          </li>
        </ul>
        <PracticeTestBox subject="numeracy" />

        <h2>Frequently asked questions</h2>
        {BLOG_NUMERACY_FAQ.map((item) => (
          <React.Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </React.Fragment>
        ))}
        <p>
          Sources: the NAP website's numeracy test and test window pages (nap.edu.au). Check nap.edu.au and your school for the
          latest.
        </p>
      </div>
    </BlogLayout>
  );
}
