import React, { useEffect, useRef, useState } from "react";
import { startVoiceDemo, voiceSupported, type DemoCoach, type DemoScenario, type VoiceDemoHandle, type VoiceState } from "@/lib/voiceDemo";

// Adult voice demo control: attestation, start, live status and stop.
export function VoiceDemo({
  coach,
  scenario,
  question,
  compact = false,
}: {
  coach: DemoCoach;
  scenario: DemoScenario;
  question?: number;
  compact?: boolean;
}) {
  const name = coach === "leo" ? "Leo" : "Luna";
  const [adult, setAdult] = useState(false);
  const [state, setState] = useState<VoiceState>("idle");
  const [message, setMessage] = useState("");
  const [left, setLeft] = useState(0);
  const handle = useRef<VoiceDemoHandle | null>(null);

  useEffect(() => () => handle.current?.stop(), []);
  // Switching coach or scenario ends any running call.
  useEffect(() => {
    handle.current?.stop();
    handle.current = null;
    setState("idle");
    setMessage("");
  }, [coach, scenario, question]);

  if (!voiceSupported()) {
    return (
      <div className="cu-voice-note">
        Voice needs a current browser with microphone access. Try Chrome, Edge or Safari on a computer or phone.
      </div>
    );
  }

  const busy = state === "connecting" || state === "live";

  async function start() {
    setMessage("");
    handle.current = await startVoiceDemo({
      coach,
      scenario,
      question,
      onState: (s, m) => {
        setState(s);
        if (m) setMessage(m);
      },
      onTick: setLeft,
    });
  }

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className={compact ? "cu-voice cu-voice-compact" : "cu-voice"}>
      {!busy && (
        <label className="cu-voice-check">
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
          <span>I'm an adult. I understand {name} is an AI, and this demo is not for children.</span>
        </label>
      )}
      {busy ? (
        <button className="cu-voice-btn stop" onClick={() => handle.current?.stop()} aria-label={`End the conversation with ${name}`}>
          {state === "connecting" ? "Connecting..." : `Stop · ${mm}:${ss} left`}
        </button>
      ) : (
        <button className="cu-voice-btn" onClick={start} disabled={!adult} aria-label={`Talk to ${name} by voice`}>
          🎙 {scenario === "practice" ? `Talk to ${name} about this question` : `Talk to ${name}`}
        </button>
      )}
      {state === "live" && <div className="cu-voice-note live">{name} is listening. Just speak, like you would to a person.</div>}
      {message && <div className={state === "error" ? "cu-voice-note err" : "cu-voice-note"}>{message}</div>}
      <div className="cu-voice-note small">
        Your voice goes to our voice provider to generate {name}'s reply. We don't save recordings or transcripts. Please don't share your child's name or details.
      </div>
    </div>
  );
}
