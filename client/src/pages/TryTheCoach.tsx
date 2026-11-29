import React, { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { CoachAvatar } from "@/components/ClassUpUI";
import { VoiceDemo } from "@/components/VoiceDemo";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";
import type { DemoCoach, DemoScenario } from "@/lib/voiceDemo";

// The sample question is shown on screen so a parent can talk about it. The same text is fixed on the server
// for the coach, so what the parent reads is what the coach has.
const SAMPLE = {
  text: "Pencils come in packs of 6. Mia buys 7 packs and then gives 15 pencils to her friends. How many pencils does Mia have left?",
  options: ["A) 27", "B) 42", "C) 57", "D) 12"],
};

const PROMPTS_PRACTICE = [
  "Can I get a hint?",
  "I'm not sure how to start. What should I look at first?",
  "Is it 42?",
  "Why do kids get this wrong?",
  "How do you explain a mistake?",
];
const PROMPTS_GUIDE = [
  "What does ClassUp cover?",
  "How does the free diagnostic work?",
  "How is Luna different from Leo?",
  "What happens after the summer program?",
];

const card: React.CSSProperties = { background: "#fff", border: "1px solid #E8E4DC", borderRadius: 16, padding: 20 };

export default function TryTheCoach() {
  const [coach, setCoach] = useState<DemoCoach>("luna");
  const [scenario, setScenario] = useState<DemoScenario>("practice");
  const name = coach === "leo" ? "Leo" : "Luna";
  const prompts = scenario === "practice" ? PROMPTS_PRACTICE : PROMPTS_GUIDE;

  return (
    <PageLayout>
      <SEO
        title="Try the ClassUp voice coach | Talk to Luna or Leo"
        description="Parents can try ClassUp's Luna and Leo coaches by voice, on a sample Year 5 maths question, before starting the free diagnostic. For adults only."
        canonicalPath="/try-the-coach"
      />
      <section style={{ background: "linear-gradient(180deg,#EEEBFA 0%,#F5F2EC 100%)", padding: "56px 0 36px" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="cu-eyebrow mb-3">TRY THE VOICE COACH</div>
          <h1 style={{ fontSize: "clamp(30px,5vw,46px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 14px", color: "#1A1A1A" }}>
            Talk to Luna or Leo, the way your child would.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: "#333", margin: 0 }}>
            Our coaches give a hint instead of the answer, and name the common mistake. Try it yourself on a Year 5 maths question, or just ask about ClassUp. This demo is for adults.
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

          <div style={card}>
            <div style={{ fontWeight: 800, marginBottom: 12 }}>2. Choose what to try</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {([
                ["practice", "Talk through a maths question"],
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

            {scenario === "practice" && (
              <div style={{ marginTop: 16, background: "#F5F2EC", borderRadius: 12, padding: 16, borderLeft: "3px solid #7F77DD" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#7F77DD", letterSpacing: 1, marginBottom: 6 }}>SAMPLE YEAR 5 NUMERACY QUESTION</div>
                <div style={{ fontSize: 16, lineHeight: 1.5, marginBottom: 10 }}>{SAMPLE.text}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8 }}>
                  {SAMPLE.options.map((o) => (
                    <div key={o} style={{ background: "#fff", borderRadius: 10, padding: "10px 12px", border: "1px solid #E8E4DC", fontWeight: 600 }}>{o}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={card}>
            <div style={{ fontWeight: 800, marginBottom: 12 }}>3. Start talking</div>
            <VoiceDemo coach={coach} scenario={scenario} />
            <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700 }}>Things to try saying to {name}</div>
            <ul style={{ margin: "8px 0 0", paddingLeft: 20, lineHeight: 1.7, fontSize: 14, color: "#333" }}>
              {prompts.map((p) => <li key={p}>"{p}"</li>)}
            </ul>
          </div>

          <div style={{ ...card, background: "#FBFAF7" }}>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Good to know</div>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, fontSize: 14, color: "#333" }}>
              <li>This demo is for adults. Children use the voice coach inside the app, and only after a parent gives consent.</li>
              <li>{name} is an AI. It can make mistakes, and it won't promise results.</li>
              <li>Each demo lasts up to five minutes. We don't save recordings or transcripts.</li>
              <li>Please don't share your child's name or details while you talk.</li>
              <li>You'll need a microphone and permission from your browser. Wearing headphones avoids echo.</li>
            </ul>
          </div>

          <div style={{ textAlign: "center", padding: "12px 0 36px" }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 8px" }}>Like what you hear?</h2>
            <p style={{ margin: "0 0 16px", color: "#444" }}>The free diagnostic takes about 30 minutes and shows where your child really stands.</p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ display: "inline-block" }}>{CTA_LABEL} →</a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
