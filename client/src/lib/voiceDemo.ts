// Website voice demo client. Talks to the ClassUp app's adult-demo mint endpoint, then
// connects the browser straight to the realtime service over WebRTC. No audio or
// transcript is sent to or stored by classup.com.au.
import { APP_API_URL } from "@/lib/classup";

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

const MINT_URL = `${APP_API_URL}/api/voice/demo-session`;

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

// ---------------------------------------------------------------------------------------
// Pre-connection. Once the adult has ticked the confirmation, the credential is minted and
// the connection to the realtime service is opened WITHOUT the microphone. Pressing Start
// then only has to ask for the microphone and attach it, so the coach can speak straight
// away. The microphone is never requested before Start. An unused connection is closed
// after PREP_TTL_MS, when the box is unticked, or when the control goes away.
// ---------------------------------------------------------------------------------------
const PREP_TTL_MS = 45_000;

export interface PreparedVoice {
  /** Start the call. Falls back to a fresh connection if the prepared one is not usable. */
  begin: (cb: Pick<VoiceDemoOptions, "onState" | "onTick">) => Promise<VoiceDemoHandle>;
  cancel: () => void;
}

export function prepareVoiceDemo(base: Pick<VoiceDemoOptions, "coach" | "scenario" | "question">): PreparedVoice {
  let pc: RTCPeerConnection | null = null;
  let audio: HTMLAudioElement | null = null;
  let events: RTCDataChannel | null = null;
  let sender: RTCRtpSender | null = null;
  let maxSeconds = 300;
  let dead = false;
  let used = false;
  let expiry: ReturnType<typeof setTimeout> | null = null;

  const teardown = () => {
    dead = true;
    if (expiry) clearTimeout(expiry);
    expiry = null;
    try { pc?.close(); } catch {}
    if (audio) { audio.srcObject = null; audio.remove(); }
    pc = null; audio = null; events = null; sender = null;
  };

  const opened = new Promise<boolean>((resolve) => {
    (async () => {
      try {
        const res = await fetch(MINT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ adult: true, coach: base.coach, scenario: base.scenario, question: base.question }),
        });
        const data = await res.json().catch(() => ({}));
        if (dead || !res.ok || !data.ephemeralKey || !data.callsUrl) { teardown(); return resolve(false); }
        maxSeconds = Number(data.maxSeconds) || 300;

        pc = new RTCPeerConnection();
        audio = document.createElement("audio");
        audio.autoplay = true;
        audio.setAttribute("playsinline", "true");
        document.body.appendChild(audio);
        pc.ontrack = (e) => { if (audio) audio.srcObject = e.streams[0] ?? null; };
        // No microphone yet: reserve the audio line and attach the microphone on Start.
        sender = pc.addTransceiver("audio", { direction: "sendrecv" }).sender;
        events = pc.createDataChannel("oai-events");
        events.addEventListener("open", () => resolve(true));
        pc.addEventListener("connectionstatechange", () => {
          if (pc && (pc.connectionState === "failed" || pc.connectionState === "closed")) resolve(false);
        });

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        const sdp = await fetch(data.callsUrl, {
          method: "POST",
          body: offer.sdp,
          headers: { Authorization: `Bearer ${data.ephemeralKey}`, "Content-Type": "application/sdp" },
        });
        if (!sdp.ok || dead) { teardown(); return resolve(false); }
        await pc.setRemoteDescription({ type: "answer", sdp: await sdp.text() });
        expiry = setTimeout(() => { if (!used) { teardown(); resolve(false); } }, PREP_TTL_MS);
      } catch {
        teardown();
        resolve(false);
      }
    })();
  });

  return {
    cancel: () => { if (!used) teardown(); },
    begin: async (cb) => {
      used = true;
      cb.onState("connecting");
      let stream: MediaStream | null = null;
      const micP = navigator.mediaDevices.getUserMedia({ audio: true });
      micP.catch(() => {});
      const ready = await opened;
      if (!ready || dead || !pc || !sender || !events) {
        // Prepared connection unusable: do the normal full start instead.
        try { (await micP).getTracks().forEach((t) => t.stop()); } catch {}
        teardown();
        return startVoiceDemo({ ...base, ...cb });
      }
      try {
        stream = await micP;
      } catch {
        teardown();
        cb.onState("error", "We couldn't use your microphone. Please allow microphone access in your browser and try again.");
        return { stop: () => {} };
      }

      let finished = false;
      let timer: ReturnType<typeof setInterval> | null = null;
      const finish = (state: VoiceState, message?: string) => {
        if (finished) return;
        finished = true;
        if (timer) clearInterval(timer);
        try { stream?.getTracks().forEach((t) => t.stop()); } catch {}
        teardown();
        cb.onState(state, message);
      };
      pc.addEventListener("connectionstatechange", () => {
        if (pc && (pc.connectionState === "failed" || pc.connectionState === "disconnected")) {
          finish("error", "The connection dropped. Please try again.");
        }
      });

      try {
        await sender.replaceTrack(stream.getAudioTracks()[0]);
        try { await audio?.play(); } catch {}
        events.send(JSON.stringify({ type: "response.create" }));
      } catch {
        finish("error", "Voice couldn't start. Please try again.");
        return { stop: () => {} };
      }
      cb.onState("live");
      let left = maxSeconds;
      cb.onTick?.(left);
      timer = setInterval(() => {
        left -= 1;
        cb.onTick?.(left);
        if (left <= 0) finish("ended", "That's the end of the demo. Start the free diagnostic to keep going.");
      }, 1000);
      return { stop: () => finish("ended") };
    },
  };
}
