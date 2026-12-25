import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { APP_API_URL, DIAGNOSTIC_URL, type SampleQuestion, CTA_LABEL } from "@/lib/classup";
import { VoiceDemo } from "@/components/VoiceDemo";
import { startWavRecorder, type WavRecorder } from "@/lib/wavRecorder";

// ============================================================
// SAMPLE QUESTION CARD
// ============================================================
export function SampleQuestionCard({ sample }: { sample: SampleQuestion }) {
  return (
    <div className="cu-question-card">
      <div className="cu-eyebrow mb-3">
        FROM OUR QUESTION BANK · Year {sample.year} · {sample.domain}
      </div>
      {sample.acara && (
        <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>
          {sample.acara}
        </div>
      )}
      {sample.passage && (
        <div
          style={{
            background: "#F5F2EC",
            borderRadius: 12,
            padding: "14px 18px",
            marginBottom: 16,
            borderLeft: "3px solid #7F77DD",
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: "#7F77DD", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            PASSAGE EXCERPT
          </div>
          {sample.passage.split("\n\n").map((para, i) => (
            <p key={i} style={{ fontSize: 14, lineHeight: 1.7, color: "#444", marginBottom: i < sample.passage!.split("\n\n").length - 1 ? 10 : 0 }}>
              {para}
            </p>
          ))}
          {sample.passageNote && (
            <a
              href={DIAGNOSTIC_URL}
              style={{ fontSize: 13, color: "#7F77DD", fontWeight: 600, marginTop: 8, display: "inline-block" }}
            >
              {sample.passageNote} →
            </a>
          )}
        </div>
      )}
      <p style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A", marginBottom: 16, lineHeight: 1.5 }}>
        {sample.question.split("\n").map((line, i) => (
          <span key={i}>{line}{i < sample.question.split("\n").length - 1 && <br />}</span>
        ))}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
        {sample.options.map((opt) => (
          <div
            key={opt.letter}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              borderRadius: 10,
              border: opt.letter === sample.correct ? "1.5px solid #639922" : "1px solid #E8E4D8",
              background: opt.letter === sample.correct ? "#EAF3DE" : "#FAFAF8",
            }}
          >
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: opt.letter === sample.correct ? "#639922" : "#E8E4D8",
                color: opt.letter === sample.correct ? "#FFF" : "#888",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {opt.letter}
            </span>
            <span style={{ fontSize: 14, color: "#1A1A1A", fontWeight: opt.letter === sample.correct ? 600 : 400 }}>
              {opt.text}
            </span>
            {opt.letter === sample.correct && (
              <span style={{ marginLeft: "auto", fontSize: 12, color: "#4A7515", fontWeight: 700 }}>✓</span>
            )}
          </div>
        ))}
      </div>
      <div className="cu-common-mistake">
        <div style={{ fontSize: 11, fontWeight: 700, color: "#B36B0A", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
          ⚠ THE COMMON MISTAKE
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: "#444", margin: 0 }}>
          {sample.commonMistake}
        </p>
      </div>
    </div>
  );
}

// ============================================================
// COACH AVATAR
// ============================================================
const COACH_IMAGES: Record<"luna" | "leo", string> = {
  luna: "/images/luna-avatar.png",
  leo: "/images/leo-avatar.png",
};

export function CoachAvatar({
  coach,
  size = 96,
}: {
  coach: "luna" | "leo";
  size?: number;
}) {
  const borderR = Math.round(size * 0.25);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: borderR,
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        background: coach === "luna" ? "#E8E4F8" : "#EAF2D7",
      }}
    >
      <img
        src={COACH_IMAGES[coach]}
        alt={coach === "luna" ? "Luna, your reading and writing coach" : "Leo, your numeracy coach"}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top center",
          display: "block",
        }}
      />
    </div>
  );
}

// ============================================================
// FOUNDER AVATAR
// ============================================================
export function FounderAvatar({
  initial,
  size = 64,
  colour = "#7F77DD",
}: {
  initial: string;
  size?: number;
  colour?: string;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: colour,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: size * 0.45,
          fontWeight: 700,
          color: "#FFF",
          lineHeight: 1,
        }}
      >
        {initial}
      </span>
    </div>
  );
}

// ============================================================
// TRUST STRIP
// ============================================================
export function TrustStrip() {
  return (
    <div className="cu-trust-strip">
      <span>🇦🇺 Built in Melbourne</span>
      <span style={{ color: "#D3D1C7" }}>·</span>
      <span>ACARA-aligned content</span>
      <span style={{ color: "#D3D1C7" }}>·</span>
      <span>Records stored in Australia</span>
      <span style={{ color: "#D3D1C7" }}>·</span>
      <span>By parents, for Australian families</span>
    </div>
  );
}

// ============================================================
// EMAIL CAPTURE
// ============================================================
export function EmailCapture({ sourcePage }: { sourcePage: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="cu-email-capture">
      <div className="cu-eyebrow mb-2">FREE RESOURCE</div>
      <h3 className="cu-h3 mb-2">Get the honest NAPLAN parent guide.</h3>
      <p style={{ fontSize: 15, color: "#444", marginBottom: 20 }}>
        8-page PDF. Year 5 and Year 7 specifics. No spam. Unsubscribe with one click.
      </p>
      {submitted ? (
        <div
          style={{
            background: "#EAF3DE",
            borderRadius: 12,
            padding: "16px 20px",
            color: "#4A7515",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Sent. Check your inbox.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            aria-label="Email address"
            style={{
              flex: "1 1 220px",
              padding: "12px 16px",
              borderRadius: 999,
              border: "1px solid #D3D1C7",
              fontSize: 14,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              outline: "none",
              background: "#FFF",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            className="cu-btn-primary"
            style={{ flexShrink: 0 }}
          >
            {loading ? "Sending..." : "Send me the guide"}
          </button>
        </form>
      )}
      <p style={{ fontSize: 12, color: "#888", marginTop: 10 }}>
        We'll email it within a minute.
      </p>
    </div>
  );
}

// ============================================================
// STICKY CTA BAR
// ============================================================
export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`cu-sticky-cta${visible ? " visible" : ""}`}
      role="complementary"
      aria-label={CTA_LABEL}
    >
      <span style={{ fontSize: 14, fontWeight: 600 }}>
        Free diagnostic for Year 5 and Year 7
      </span>
      <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ background: "#FFF", color: "#1A1A1A" }}>
        {CTA_LABEL} →
      </a>
    </div>
  );
}

// ============================================================
// ASK LUNA FLOATING BUTTON
// ============================================================
type ChatMsg = { role: "user" | "assistant"; content: string; askTeam?: boolean };
type TeamState = "sending" | "sent" | "failed";
const FEEDBACK_URL = `${APP_API_URL}/api/public/feedback`;
const FEEDBACK_VOICE_URL = `${APP_API_URL}/api/public/feedback/transcribe`;

const FEEDBACK_KINDS: Array<{ kind: "feedback" | "problem" | "question"; label: string }> = [
  { kind: "feedback", label: "Idea or feedback" },
  { kind: "problem", label: "Something isn't working" },
  { kind: "question", label: "A question for the team" },
];

// CC-LUNA-KB-01: feedback from the website goes straight to the founder. Type it or say it;
// a voice note is turned into text in Sydney for the visitor to check, and is not kept.
function LunaFeedback({ onDone }: { onDone: () => void }) {
  const [kind, setKind] = useState<"feedback" | "problem" | "question">("feedback");
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [channel, setChannel] = useState<"text" | "voice">("text");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [working, setWorking] = useState<"" | "transcribing" | "sending">("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const recRef = useRef<WavRecorder | null>(null);
  const [voiceOk, setVoiceOk] = useState(false);

  useEffect(() => {
    fetch(FEEDBACK_VOICE_URL)
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d) => setVoiceOk(Boolean(d?.available)))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setSeconds((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);
  useEffect(() => () => recRef.current?.cancel(), []);

  async function stop() {
    const rec = recRef.current;
    recRef.current = null;
    setRecording(false);
    if (!rec) return;
    const wav = await rec.stop();
    setWorking("transcribing");
    try {
      const r = await fetch(FEEDBACK_VOICE_URL, { method: "POST", headers: { "Content-Type": "audio/wav" }, body: wav });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.text) {
        setError(data.error === "no_speech" ? "I couldn't hear any words. Please try again, a little closer to the microphone." : "The voice note didn't work. Please try again or type it.");
      } else {
        setText((t) => (t ? `${t} ${data.text}` : data.text).slice(0, 2000));
        setChannel("voice");
      }
    } catch {
      setError("The voice note didn't work. Please try again or type it.");
    } finally {
      setWorking("");
    }
  }

  async function record() {
    setError("");
    try {
      setSeconds(0);
      recRef.current = await startWavRecorder(60, () => void stop());
      setRecording(true);
    } catch {
      setError("The microphone isn't available. Check your browser's permission, or type instead.");
    }
  }

  async function sendIt() {
    if (text.trim().length < 2 || working) return;
    setWorking("sending");
    setError("");
    try {
      const r = await fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, channel, message: text.trim(), contactEmail: email.trim() || null, page: window.location.pathname }),
      });
      if (!r.ok) throw new Error(r.status === 429 ? "limit" : "failed");
      setSent(true);
    } catch (e) {
      setError((e as Error).message === "limit" ? "You've sent a lot today. Please email rahul@classup.com.au instead." : "That didn't send. Please try again.");
    } finally {
      setWorking("");
    }
  }

  if (sent) {
    return (
      <div className="cu-luna-voice" data-testid="luna-feedback-sent">
        <p style={{ fontWeight: 800, fontSize: 16, margin: "0 0 8px" }}>Thank you. It has gone to the team.</p>
        <p style={{ fontSize: 14, lineHeight: 1.5, margin: "0 0 14px" }}>
          Rahul, ClassUp's founder, reads every message.{email.trim() ? " If you asked something, he'll reply by email." : ""}
        </p>
        <button className="cu-luna-send" onClick={onDone}>Back to chat</button>
      </div>
    );
  }

  return (
    <div className="cu-luna-voice cu-luna-fb" data-testid="luna-feedback">
      <p style={{ fontSize: 14, lineHeight: 1.5, margin: "0 0 10px" }}>Goes straight to Rahul, ClassUp's founder.{voiceOk ? " Type it or say it." : ""}</p>
      <div className="cu-luna-fb-kinds" role="radiogroup" aria-label="What is it about?">
        {FEEDBACK_KINDS.map((k) => (
          <button key={k.kind} type="button" role="radio" aria-checked={kind === k.kind} className={kind === k.kind ? "on" : ""} onClick={() => setKind(k.kind)}>
            {k.label}
          </button>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 2000))}
        rows={5}
        placeholder="What would you like us to know? Please don't include your child's name."
        aria-label="Your message"
        className="cu-luna-input cu-luna-fb-text"
      />
      {voiceOk && (<>
      <button type="button" className="cu-luna-fb-rec" onClick={() => (recording ? void stop() : void record())} disabled={working !== ""} data-testid="luna-feedback-record">
        {recording ? `■ Stop recording (${seconds}s of 60s)` : working === "transcribing" ? "Turning your voice into text…" : "🎙 Say it instead"}
      </button>
      <p className="cu-luna-note" style={{ margin: "4px 0 10px" }}>Voice notes are turned into text in Sydney so you can check them. The recording isn't kept.</p>
      </>)}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value.slice(0, 254))}
        placeholder="Your email, if you'd like a reply (optional)"
        aria-label="Your email, if you'd like a reply"
        className="cu-luna-input"
      />
      {error && <div className="cu-luna-msg err" style={{ marginTop: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button type="button" className="cu-luna-fb-cancel" onClick={onDone}>Cancel</button>
        <button type="button" className="cu-luna-send" style={{ flex: 1 }} disabled={text.trim().length < 2 || working !== "" || recording} onClick={() => void sendIt()} data-testid="luna-feedback-send">
          {working === "sending" ? "Sending…" : "Send"}
        </button>
      </div>
    </div>
  );
}

const LUNA_STARTERS = [
  "What is ClassUp?",
  "How does the free diagnostic work?",
  "Is it really free?",
  "Why is there no timer in the diagnostic?",
];

const LUNA_GREETING: ChatMsg = {
  role: "assistant",
  content:
    "Hi, I'm Luna, an AI guide. Ask me anything about ClassUp and NAPLAN for Years 5 and 7, including why things work the way they do. If I can't answer, I'll pass your question to the team.",
};

function linkify(text: string): React.ReactNode[] {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" style={{ color: "#534AB7", fontWeight: 700, textDecoration: "underline" }}>
        {part.includes("app.classup.com.au") ? "Start the free diagnostic" : part}
      </a>
    ) : (
      part
    ),
  );
}

export const ASK_LUNA_OPEN_EVENT = "classup:ask-luna-open";

/** Opens the Ask Luna widget from anywhere on the page, on the voice or chat tab. */
export function openAskLuna(tab: "chat" | "voice" = "voice") {
  window.dispatchEvent(new CustomEvent(ASK_LUNA_OPEN_EVENT, { detail: { tab } }));
}

export function TalkToLunaButton({ label = "Talk to Luna now" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => openAskLuna("voice")}
      style={{
        display: "inline-flex", alignItems: "center", gap: 8, minHeight: 48, padding: "0 22px",
        borderRadius: 999, border: "none", background: "#534AB7", color: "#fff",
        fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
      }}
    >
      <span aria-hidden="true">🎙</span>
      {label}
    </button>
  );
}

export function AskLunaButton() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([LUNA_GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"chat" | "voice" | "feedback">("chat");
  const [team, setTeam] = useState<Record<number, TeamState>>({});

  async function askTeam(index: number) {
    if (team[index] === "sending" || team[index] === "sent") return;
    const question = [...messages.slice(0, index)].reverse().find((m) => m.role === "user")?.content;
    if (!question) return;
    setTeam((t) => ({ ...t, [index]: "sending" }));
    try {
      const r = await fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "question", channel: "text", message: question, lunaReply: messages[index]?.content ?? null, page: window.location.pathname }),
      });
      setTeam((t) => ({ ...t, [index]: r.ok ? "sent" : "failed" }));
    } catch {
      setTeam((t) => ({ ...t, [index]: "failed" }));
    }
  }
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOpen(e: Event) {
      const want = (e as CustomEvent<{ tab?: "chat" | "voice" }>).detail?.tab;
      setTab(want === "voice" ? "voice" : "chat");
      setOpen(true);
    }
    window.addEventListener(ASK_LUNA_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(ASK_LUNA_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, busy, open]);

  async function send(text: string) {
    const q = text.trim().slice(0, 600);
    if (!q || busy) return;
    const next: ChatMsg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const r = await fetch("/api/ask-luna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== LUNA_GREETING).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) {
        setError(data.error || "Luna is having a moment. Please try again, or email rahul@classup.com.au.");
      } else {
        setMessages([...next, { role: "assistant", content: data.reply, askTeam: Boolean(data.askTeam) }]);
      }
    } catch {
      setError("Couldn't reach Luna. Please try again, or email rahul@classup.com.au.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button
        className="cu-ask-luna"
        onClick={() => setOpen(true)}
        aria-label="Ask Luna, an AI guide to ClassUp"
      >
        <span style={{ fontSize: 16 }}>💬</span>
        Ask Luna
      </button>
    );
  }

  return (
    <div className="cu-luna-panel" role="dialog" aria-label="Ask Luna chat">
      <div className="cu-luna-head">
        <div>
          <div style={{ fontWeight: 800, fontSize: 15 }}>Ask Luna</div>
          <div style={{ fontSize: 11, opacity: 0.9 }}>AI guide for parents and adults</div>
        </div>
        <button className="cu-luna-close" onClick={() => setOpen(false)} aria-label="Close chat">
          ✕
        </button>
      </div>
      <div className="cu-luna-tabs" role="tablist" aria-label="Chat or voice">
        <button role="tab" aria-selected={tab === "chat"} className={tab === "chat" ? "on" : ""} onClick={() => setTab("chat")}>
          💬 Chat
        </button>
        <button role="tab" aria-selected={tab === "voice"} className={tab === "voice" ? "on" : ""} onClick={() => setTab("voice")}>
          🎙 Talk to Luna
        </button>
        <button role="tab" aria-selected={tab === "feedback"} className={tab === "feedback" ? "on" : ""} onClick={() => setTab("feedback")} data-testid="luna-feedback-tab">
          ✉️ Feedback
        </button>
      </div>
      {tab === "feedback" ? (
        <LunaFeedback onDone={() => setTab("chat")} />
      ) : tab === "voice" ? (
        <div className="cu-luna-voice">
          <p style={{ fontSize: 14, lineHeight: 1.5, margin: "0 0 12px" }}>
            Ask Luna about ClassUp and NAPLAN out loud. For a longer try with a practice question, visit{" "}
            <a href="/try-the-coach" style={{ color: "#534AB7", fontWeight: 700 }}>Try Luna and Leo</a>.
          </p>
          <VoiceDemo coach="luna" scenario="guide" compact />
        </div>
      ) : (
      <>
      <div className="cu-luna-body">
        {messages.map((m, i) => (
          <div key={i} style={{ display: "contents" }}>
            <div className={m.role === "user" ? "cu-luna-msg user" : "cu-luna-msg"}>{linkify(m.content)}</div>
            {m.askTeam &&
              (team[i] === "sent" ? (
                <div className="cu-luna-team-sent" data-testid="luna-ask-team-sent">Sent to the team. Add your email in Feedback if you'd like a reply.</div>
              ) : (
                <button className="cu-luna-team" onClick={() => void askTeam(i)} disabled={team[i] === "sending"} data-testid="luna-ask-team">
                  {team[i] === "failed" ? "Try sending again" : "Send this question to the team"}
                </button>
              ))}
          </div>
        ))}
        {messages.length === 1 && (
          <div className="cu-luna-starters">
            {LUNA_STARTERS.map((q) => (
              <button key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
        {busy && <div className="cu-luna-msg">Luna is typing...</div>}
        {error && <div className="cu-luna-msg err">{error}</div>}
        <div ref={endRef} />
      </div>
      <div className="cu-luna-foot">
        <a href={DIAGNOSTIC_URL} className="cu-luna-cta">
          {CTA_LABEL} →
        </a>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          style={{ display: "flex", gap: 8 }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            placeholder="Ask about ClassUp or NAPLAN"
            aria-label="Your question for Luna"
            className="cu-luna-input"
          />
          <button type="submit" disabled={busy || !input.trim()} className="cu-luna-send" aria-label="Send question">
            Send
          </button>
        </form>
        <div className="cu-luna-note">
          For adults. Luna is an AI and can make mistakes. Please leave out your child's name and other details.
        </div>
      </div>
      </>
      )}
    </div>
  );
}

// ============================================================
// FAQ ACCORDION
// ============================================================
export function FAQAccordion({
  items,
  defaultOpenIndexes,
}: {
  items: { question: string; answer: string }[];
  defaultOpenIndexes?: number[];
}) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(
    new Set(defaultOpenIndexes ?? [0])
  );

  const toggle = (i: number) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  };

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="cu-faq-item">
          <button
            onClick={() => toggle(i)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 0",
              background: "none",
              border: "none",
              textAlign: "left",
              cursor: "pointer",
              gap: 16,
            }}
            aria-expanded={openIndexes.has(i)}
          >
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: "#1A1A1A",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                lineHeight: 1.4,
              }}
            >
              {item.question}
            </span>
            <span
              style={{
                flexShrink: 0,
                width: 24,
                height: 24,
                borderRadius: "50%",
                border: "1.5px solid #D3D1C7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                color: "#888",
                transition: "transform 0.2s ease",
                transform: openIndexes.has(i) ? "rotate(45deg)" : "none",
              }}
            >
              +
            </span>
          </button>
          {openIndexes.has(i) && (
            <div
              style={{
                paddingBottom: 18,
                fontSize: 14,
                lineHeight: 1.7,
                color: "#444",
              }}
              dangerouslySetInnerHTML={{ __html: item.answer }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ============================================================
// FINAL CTA BANNER
// ============================================================
export function FinalCTABanner({
  headline,
  subline,
}: {
  headline: React.ReactNode;
  subline?: string;
}) {
  return (
    <section
      style={{
        background: "#F5F2EC",
        padding: "64px 0",
        textAlign: "center",
      }}
    >
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="cu-eyebrow mb-4">START FOR FREE</div>
        <h2 className="cu-h2 mb-4">{headline}</h2>
        {subline && (
          <p style={{ fontSize: 15, color: "#444", marginBottom: 28 }}>{subline}</p>
        )}
        <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
          {CTA_LABEL} →
        </a>
        <p style={{ fontSize: 13, color: "#888", marginTop: 14 }}>
          No credit card. 15 minutes a subject. Honest report.
        </p>
      </div>
    </section>
  );
}

// ============================================================
// IN-POST CTA CARD
// ============================================================
export function InPostCTA() {
  return (
    <div
      style={{
        background: "#EEEDFE",
        borderRadius: 16,
        padding: "24px 28px",
        margin: "32px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <div>
        <p style={{ fontSize: 15, fontWeight: 700, color: "#26215C", marginBottom: 4 }}>
          Want to see how your child actually stacks up?
        </p>
        <p style={{ fontSize: 14, color: "#534AB7", margin: 0 }}>
          The diagnostic is free. No card needed.
        </p>
      </div>
      <a href={DIAGNOSTIC_URL} className="cu-btn-primary">
        {CTA_LABEL} →
      </a>
    </div>
  );
}

// ============================================================
// BREADCRUMB
// ============================================================
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
      <ol
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          listStyle: "none",
          padding: 0,
          margin: 0,
          fontSize: 12,
          color: "#888",
        }}
      >
        {items.map((item, i) => (
          <li key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {i > 0 && <span>/</span>}
            {item.href ? (
              <Link href={item.href} style={{ color: "#7F77DD", textDecoration: "none", fontWeight: 600 }}>
                {item.label}
              </Link>
            ) : (
              <span style={{ color: "#444" }}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ============================================================
// WRITING PLACEHOLDER CARD
// ============================================================
export function WritingPlaceholderCard() {
  return (
    <div className="cu-question-card" style={{ textAlign: "center", padding: "32px 28px" }}>
      <div className="cu-eyebrow mb-3">FROM OUR QUESTION BANK · Writing</div>
      <div
        style={{
          background: "#FAEEDA",
          borderRadius: 12,
          padding: "20px 24px",
          display: "inline-block",
        }}
      >
        <p style={{ fontSize: 15, fontWeight: 600, color: "#B36B0A", margin: 0 }}>
          Writing samples coming soon.
        </p>
        <p style={{ fontSize: 14, color: "#B36B0A", marginTop: 6, marginBottom: 0 }}>
          Our Writing coaching is in v1.1 development.
        </p>
      </div>
    </div>
  );
}
