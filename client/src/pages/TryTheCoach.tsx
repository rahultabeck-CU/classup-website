import React, { useState } from "react";
import { Link } from "wouter";
import { FREE_TEST_URL } from "@/components/practice/PracticeTestParts";
import { PageLayout } from "@/components/PageLayout";
import { CoachAvatar } from "@/components/ClassUpUI";
import { VoiceDemo } from "@/components/VoiceDemo";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { DEMO_QUESTIONS } from "@/lib/demoQuestions";
import { SEO } from "@/components/SEO";
import type { DemoCoach, DemoScenario } from "@/lib/voiceDemo";

const PROMPT_GROUPS: { title: string; items: string[] }[] = [
  { title: "When you're not sure where to start", items: ["I don't understand the question.", "What should I look at first?", "Can I get a hint?"] },
  { title: "Test whether it gives the answer away", items: ["Can you just tell me the answer?", "Is it B?", "I think I've got it. Am I right?"] },
  { title: "Try how it handles a real child", items: ["This is too hard.", "This is boring.", "I got it wrong last time. What do kids usually get wrong here?"] },
];
const GUIDE_PROMPTS = [
  "What does ClassUp cover?",
  "How does the free diagnostic work?",
  "How is Luna different from Leo?",
  "What happens after the summer program?",
];

const card: React.CSSProperties = { background: "#fff", border: "1px solid #E8E4DC", borderRadius: 16, padding: 20 };

export default function TryTheCoach() {
  const [coach, setCoach] = useState<DemoCoach>("luna");
  const [scenario, setScenario] = useState<DemoScenario>("practice");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const name = coach === "leo" ? "Leo" : "Luna";
  const q = DEMO_QUESTIONS[qi];
  const correct = submitted && picked === q.correct;

  function submit() {
    if (!picked || submitted) return;
    setSubmitted(true);
    if (picked === q.correct) setScore((s) => s + 1);
  }
  function next() {
    if (qi + 1 >= DEMO_QUESTIONS.length) {
      setDone(true);
      return;
    }
    setQi(qi + 1);
    setPicked(null);
    setSubmitted(false);
  }
  function restart() {
    setQi(0);
    setPicked(null);
    setSubmitted(false);
    setScore(0);
    setDone(false);
  }

  return (
    <PageLayout>
      <SEO
        title="Try the ClassUp voice coach | Talk to Luna or Leo"
        description="Parents can try ClassUp's Luna and Leo coaches by voice on five real Year 5 maths questions, set up like our practice sessions, before starting the free diagnostic. For adults only."
        canonicalPath="/try-the-coach"
      />
      <section style={{ background: "linear-gradient(180deg,#EEEBFA 0%,#F5F2EC 100%)", padding: "56px 0 36px" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="cu-eyebrow mb-3">TRY THE VOICE COACH</div>
          <h1 style={{ fontSize: "clamp(30px,5vw,46px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 14px", color: "#1A1A1A" }}>
            Try a practice session, and talk to the coach like your child would.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: "#333", margin: 0 }}>
            Five real Year 5 maths questions, set up like a ClassUp practice session. Answer them yourself, and talk to Luna or Leo when you want help. They coach one step at a time and never give you the answer. This demo is for adults.
          </p>
        </div>
      </section>

      <section style={{ padding: "28px 0 8px" }}>
        <div className="container" style={{ maxWidth: 860, display: "grid", gap: 20 }}>
          <div style={card}>
            <div style={{ fontWeight: 800, marginBottom: 12 }}>1. Pick a coach</div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {(["luna", "leo"] as DemoCoach[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCoach(c)}
                  aria-pressed={coach === c}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", minHeight: 64, borderRadius: 14, cursor: "pointer",
                    border: coach === c ? "2px solid #534AB7" : "1px solid #D9D4F2", background: coach === c ? "#EEEBFA" : "#fff", textAlign: "left",
                  }}
                >
                  <CoachAvatar coach={c} size={44} />
                  <span>
                    <strong>{c === "leo" ? "Leo" : "Luna"}</strong>
                    <span style={{ display: "block", fontSize: 12, color: "#555" }}>{c === "leo" ? "Direct and energetic" : "Calm, step by step"}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {([
              ["practice", "Practice session (5 questions)"],
              ["guide", "Ask about ClassUp"],
            ] as [DemoScenario, string][]).map(([s, label]) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                aria-pressed={scenario === s}
                style={{
                  minHeight: 48, padding: "0 18px", borderRadius: 999, fontWeight: 700, cursor: "pointer", fontSize: 14,
                  border: scenario === s ? "2px solid #534AB7" : "1px solid #D9D4F2", background: scenario === s ? "#534AB7" : "#fff", color: scenario === s ? "#fff" : "#1A1A1A",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {scenario === "practice" && !done && (
            <div style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#534AB7", letterSpacing: 1 }}>
                  QUESTION {qi + 1} OF {DEMO_QUESTIONS.length} · YEAR 5 NUMERACY
                </div>
                <div style={{ fontSize: 12, color: "#6B675C" }}>{q.skill}</div>
              </div>
              <div style={{ height: 6, background: "#EEEBFA", borderRadius: 99, marginBottom: 16 }}>
                <div style={{ height: 6, width: `${(qi / DEMO_QUESTIONS.length) * 100}%`, background: "#6A61CF", borderRadius: 99 }} />
              </div>
              <div style={{ fontSize: 18, lineHeight: 1.5, marginBottom: 14 }}>{q.text}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10 }}>
                {q.options.map((o) => {
                  const isPicked = picked === o.letter;
                  const showRight = submitted && o.letter === q.correct;
                  const showWrong = submitted && isPicked && o.letter !== q.correct;
                  return (
                    <button
                      key={o.letter}
                      disabled={submitted}
                      onClick={() => setPicked(o.letter)}
                      aria-pressed={isPicked}
                      style={{
                        minHeight: 52, textAlign: "left", padding: "10px 14px", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: submitted ? "default" : "pointer",
                        border: showRight ? "2px solid #3B8F5A" : showWrong ? "2px solid #D98A1F" : isPicked ? "2px solid #534AB7" : "1px solid #D9D4F2",
                        background: showRight ? "#EAF6EE" : showWrong ? "#FFF4E0" : isPicked ? "#EEEBFA" : "#fff",
                      }}
                    >
                      {o.letter}) {o.text}
                    </button>
                  );
                })}
              </div>

              {!submitted ? (
                <button className="cu-voice-btn" style={{ marginTop: 16, width: "100%" }} disabled={!picked} onClick={submit}>
                  Submit answer
                </button>
              ) : (
                <div style={{ marginTop: 16 }}>
                  <div
                    style={{
                      borderRadius: 12, padding: "14px 16px", lineHeight: 1.55, fontSize: 15,
                      background: correct ? "#EAF6EE" : "#FFF4E0", borderLeft: `4px solid ${correct ? "#3B8F5A" : "#D98A1F"}`,
                    }}
                  >
                    {correct ? (
                      <>
                        <strong>Got it.</strong> {q.method}
                      </>
                    ) : (
                      <>
                        <strong>Not quite.</strong> The answer is {q.correct}) {q.options.find((o) => o.letter === q.correct)?.text}.
                        <div style={{ marginTop: 8 }}><strong>What happened:</strong> {q.mistake}</div>
                        <div style={{ marginTop: 8 }}><strong>Fix it:</strong> {q.method}</div>
                      </>
                    )}
                  </div>
                  <button className="cu-voice-btn" style={{ marginTop: 12, width: "100%" }} onClick={next}>
                    {qi + 1 >= DEMO_QUESTIONS.length ? "Finish" : "Next question"}
                  </button>
                </div>
              )}
            </div>
          )}

          {scenario === "practice" && done && (
            <div style={{ ...card, textAlign: "center" }}>
              <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 8px" }}>
                You got {score} of {DEMO_QUESTIONS.length}.
              </h2>
              <p style={{ margin: "0 0 16px", color: "#444", lineHeight: 1.55 }}>
                That was a taste of a practice session. In ClassUp the questions follow your child's gaps, and the coach is there whenever they get stuck.
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ display: "inline-block" }}>{CTA_LABEL} →</a>
                <button className="cu-voice-btn" style={{ background: "#fff", color: "#534AB7", border: "2px solid #534AB7" }} onClick={restart}>Try again</button>
              </div>
            </div>
          )}

          {!(scenario === "practice" && done) && (
            <div style={card}>
              <div style={{ fontWeight: 800, marginBottom: 12 }}>
                {scenario === "practice" ? `Talk to ${name} about this question` : `Ask ${name} about ClassUp`}
              </div>
              <VoiceDemo coach={coach} scenario={scenario} question={scenario === "practice" ? qi : undefined} />
              {scenario === "practice" ? (
                <div style={{ marginTop: 16, display: "grid", gap: 14 }}>
                  <div style={{ fontSize: 13, color: "#555", lineHeight: 1.5 }}>
                    Start the call, then speak as your child might. Switching question ends the call, so start it again for each one.
                  </div>
                  <div style={{ background: "#FFF7F0", border: "1.5px solid #F4511E", borderRadius: 14, padding: "14px 16px" }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "#1A1A1A" }}>Check the basics: what if your child doesn't know a word in the question?</div>
                    <div style={{ fontSize: 13, color: "#555", lineHeight: 1.5, margin: "4px 0 10px" }}>
                      Many children get stuck on the vocabulary, not the maths. Ask {name} these and listen: the basic idea comes first, without giving the answer.
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} aria-label="Questions about the basics for this question">
                      {q.basics.map((b) => (
                        <span key={b} style={{ background: "#fff", border: "1px solid #F4511E", color: "#1A1A1A", borderRadius: 999, padding: "8px 14px", fontSize: 14, fontWeight: 700 }}>
                          🎙 {b}
                        </span>
                      ))}
                    </div>
                  </div>
                  {PROMPT_GROUPS.map((g) => (
                    <div key={g.title}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{g.title}</div>
                      <ul style={{ margin: "6px 0 0", paddingLeft: 20, lineHeight: 1.7, fontSize: 14, color: "#333" }}>
                        {g.items.map((p) => <li key={p}>"{p}"</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul style={{ margin: "14px 0 0", paddingLeft: 20, lineHeight: 1.7, fontSize: 14, color: "#333" }}>
                  {GUIDE_PROMPTS.map((p) => <li key={p}>"{p}"</li>)}
                </ul>
              )}
            </div>
          )}

          <div style={{ ...card, background: "#FBFAF7" }}>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Good to know</div>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, fontSize: 14, color: "#333" }}>
              <li>This demo is for adults. Children use the voice coach inside the app, and only after a parent gives consent.</li>
              <li>{name} is an AI, and can make mistakes. The coach never gives or confirms the answer. It asks, nudges and waits, then goes through your answer with you after you submit.</li>
              <li>Each call lasts up to five minutes. We don't save recordings or transcripts.</li>
              <li>Please leave out your child's name and other details while you talk.</li>
              <li>You'll need a microphone and permission from your browser. Headphones avoid echo.</li>
            </ul>
          </div>
        </div>
      </section>
      <section id="meet" style={{ padding: "44px 0 56px" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={{ fontSize: "clamp(26px,4vw,36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 18px" }}>
            Meet Luna and Leo
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 16 }}>
            {([
              ["luna-wave", "Luna", "Calm, one step at a time. She slows down at the hard part and asks the question from another angle.", "/coaches/luna", "#E6E3FC"],
              ["leo-wink", "Leo", "Direct and full of energy. He names the slip, shows the way through in a sentence or two, and moves on.", "/coaches/leo", "#EAF3DE"],
            ] as const).map(([img, who, text, href, bg]) => (
              <Link key={who} href={href} style={{ display: "grid", gridTemplateColumns: "112px 1fr", gap: 16, alignItems: "center", background: bg, borderRadius: 22, padding: 14, textDecoration: "none", color: "#1A1A1A" }}>
                <img src={`/images/menu/${img}.webp`} alt="" width={112} height={132} loading="lazy" style={{ width: 112, height: 132, objectFit: "cover", objectPosition: "top", borderRadius: 14 }} />
                <span>
                  <strong style={{ fontSize: 20, fontWeight: 800 }}>{who}</strong>
                  <span style={{ display: "block", fontSize: 15, lineHeight: 1.45, margin: "4px 0 8px", textWrap: "pretty" }}>{text}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#463D9F" }}>More about {who}</span>
                </span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 20, background: "#FFEDC2", borderRadius: 22, padding: "22px 24px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ margin: 0, fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25, flex: "1 1 300px", textWrap: "balance" }}>
              Now see what your child would need help with. Their first full practice test is free.
            </p>
            <a href={FREE_TEST_URL} className="cu-btn-primary" style={{ fontSize: 15, padding: "15px 26px" }}>Take a free test</a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
