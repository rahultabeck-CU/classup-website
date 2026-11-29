// Website voice demo client. Talks to the ClassUp app's adult-demo mint endpoint, then
// connects the browser straight to the realtime service over WebRTC. No audio or
// transcript is sent to or stored by classup.com.au.
import { APP_URL } from "@/lib/classup";

export type DemoCoach = "luna" | "leo";
export type DemoScenario = "guide" | "practice";
export type VoiceState = "idle" | "connecting" | "live" | "ended" | "error";

export interface VoiceDemoHandle {
  stop: () => void;
}

export interface VoiceDemoOptions {
  coach: DemoCoach;
  scenario: DemoScenario;
  /** Practice mode: which of the five questions the coach is looking at (0 to 4). */
  question?: number;
  onState: (s: VoiceState, message?: string) => void;
  onTick?: (secondsLeft: number) => void;
}

const MINT_URL = `${APP_URL}/api/voice/demo-session`;

/** Wakes the voice service ahead of a call so the first start isn't slowed by a cold start. */
export function warmVoiceService(): void {
  try {
    void fetch(MINT_URL, { method: "GET", mode: "cors", cache: "no-store" }).catch(() => {});
  } catch {}
}

export function voiceSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof RTCPeerConnection !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

export async function startVoiceDemo(opts: VoiceDemoOptions): Promise<VoiceDemoHandle> {
  let pc: RTCPeerConnection | null = null;
  let stream: MediaStream | null = null;
  let audio: HTMLAudioElement | null = null;
  let timer: ReturnType<typeof setInterval> | null = null;
  let finished = false;

  const cleanup = () => {
    if (timer) clearInterval(timer);
    timer = null;
    try {
      stream?.getTracks().forEach((t) => t.stop());
    } catch {}
    try {
      pc?.close();
    } catch {}
    if (audio) {
      audio.srcObject = null;
      audio.remove();
    }
    stream = null;
    pc = null;
    audio = null;
  };

  const finish = (state: VoiceState, message?: string) => {
    if (finished) return;
    finished = true;
    cleanup();
    opts.onState(state, message);
  };

  opts.onState("connecting");

  try {
    // Microphone permission and the credential mint run together: the mint is the slow
    // part, so it starts at once. If the microphone is refused, the unused credential
    // simply expires.
    const micP = navigator.mediaDevices.getUserMedia({ audio: true });
    const mintP = fetch(MINT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adult: true, coach: opts.coach, scenario: opts.scenario, question: opts.question }),
    }).catch(() => null);
    micP.catch(() => {});

    try {
      stream = await micP;
    } catch {
      finish("error", "We couldn't use your microphone. Please allow microphone access in your browser and try again.");
      return { stop: () => {} };
    }

    const res = await mintP;
    const data = res ? await res.json().catch(() => ({})) : {};
    if (!res || !res.ok || !data.ephemeralKey || !data.callsUrl) {
      finish("error", data.error || "Voice isn't available right now. Please try again shortly.");
      return { stop: () => {} };
    }

    pc = new RTCPeerConnection();
    audio = document.createElement("audio");
    audio.autoplay = true;
    audio.setAttribute("playsinline", "true");
    document.body.appendChild(audio);
    pc.ontrack = (e) => {
      if (audio) audio.srcObject = e.streams[0] ?? null;
    };
    stream.getTracks().forEach((t) => pc!.addTrack(t, stream!));

    const events = pc.createDataChannel("oai-events");
    events.addEventListener("open", () => {
      if (finished) return;
      opts.onState("live");
      // The coach speaks first.
      events.send(JSON.stringify({ type: "response.create" }));
      let left = Number(data.maxSeconds) || 300;
      opts.onTick?.(left);
      timer = setInterval(() => {
        left -= 1;
        opts.onTick?.(left);
        if (left <= 0) finish("ended", "That's the end of the demo. Start the free diagnostic to keep going.");
      }, 1000);
    });

    pc.addEventListener("connectionstatechange", () => {
      if (!pc) return;
      if (pc.connectionState === "failed" || pc.connectionState === "disconnected") {
        finish("error", "The connection dropped. Please try again.");
      }
    });

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    const sdp = await fetch(data.callsUrl, {
      method: "POST",
      body: offer.sdp,
      headers: { Authorization: `Bearer ${data.ephemeralKey}`, "Content-Type": "application/sdp" },
    });
    if (!sdp.ok) throw new Error("sdp");
    await pc.setRemoteDescription({ type: "answer", sdp: await sdp.text() });
  } catch {
    finish("error", "Voice couldn't start. Please try again.");
  }

  return { stop: () => finish("ended") };
}
