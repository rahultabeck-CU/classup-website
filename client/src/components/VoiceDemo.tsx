import React, { useEffect, useRef, useState } from "react";
import { startVoiceDemo, voiceSupported, warmVoiceService, type DemoCoach, type DemoScenario, type VoiceDemoHandle, type VoiceState } from "@/lib/voiceDemo";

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
  const [confirming, setConfirming] = useState(false);
  const [state, setState] = useState<VoiceState>("idle");
  const [message, setMessage] = useState("");
  const [left, setLeft] = useState(0);
  const handle = useRef<VoiceDemoHandle | null>(null);

  useEffect(() => () => handle.current?.stop(), []);
  // Wake the voice service as soon as the control appears.
  useEffect(() => { warmVoiceService(); }, []);
  // Switching coach or scenario ends any running call.
  useEffect(() => {
    handle.current?.stop();
    handle.current = null;
    setState("idle");
    setMessage("");
    setConfirming(false);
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
    if (!adult) return;
    setConfirming(false);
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
      {busy ? (
        <button className="cu-voice-btn stop" onClick={() => handle.current?.stop()} aria-label={`End the conversation with ${name}`}>
          {state === "connecting" ? `${name} is joining...` : `Stop · ${mm}:${ss} left`}
        </button>
      ) : confirming ? (
        <div className="cu-voice-confirm" role="group" aria-label="Adult confirmation">
          <div className="cu-voice-confirm-title">One quick thing before {name} joins</div>
          <label className="cu-voice-check">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
            <span>I'm an adult. I understand {name} is an AI, and this demo is not for children.</span>
          </label>
          <div className="cu-voice-row">
            <button className="cu-voice-btn" onClick={start} disabled={!adult} aria-label={`Start talking to ${name}`}>
              🎙 Start talking to {name}
            </button>
            <button className="cu-voice-cancel" onClick={() => setConfirming(false)}>Not now</button>
          </div>
        </div>
      ) : (
        <button className="cu-voice-btn cta" onClick={() => { warmVoiceService(); setConfirming(true); }} aria-label={`Talk to ${name} by voice`}>
          <span className="cu-voice-btn-icon" aria-hidden="true">🎙</span>
          <span className="cu-voice-btn-text">
            {scenario === "practice" ? `Talk to ${name} about this question` : `Talk to your coach ${name} and get help`}
            <small>{scenario === "practice" ? `Hear how ${name} coaches your child through it` : `Hear how ${name} coaches your child. Free, no sign-up.`}</small>
          </span>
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
