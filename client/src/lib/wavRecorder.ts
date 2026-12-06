// Copied from classup-app lib/feedback/wav-recorder.ts (CC-LUNA-KB-01): the app's voice-note endpoint accepts only this format.
/**
 * CC-LUNA-KB-01: records a short voice note in the browser as 16 kHz, 16-bit mono WAV,
 * the format the Sydney speech service takes directly. Works in Chrome, Edge, Firefox
 * and Safari (iPad included) without MediaRecorder codec differences.
 */

export const TARGET_RATE = 16_000;

/** Average-downsample float samples to 16 kHz and pack them as a WAV file. */
export function encodeWav16k(chunks: Float32Array[], inputRate: number, maxSeconds = 60): Uint8Array {
  const total = chunks.reduce((n, c) => n + c.length, 0);
  const merged = new Float32Array(total);
  let off = 0;
  for (const c of chunks) {
    merged.set(c, off);
    off += c.length;
  }
  const ratio = inputRate / TARGET_RATE;
  const outLen = Math.min(TARGET_RATE * maxSeconds, Math.max(0, Math.floor(merged.length / ratio)));
  const pcm = new Int16Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.max(start + 1, Math.min(merged.length, Math.floor((i + 1) * ratio)));
    let sum = 0;
    for (let j = start; j < end; j++) sum += merged[j]!;
    const v = Math.max(-1, Math.min(1, sum / Math.max(1, end - start)));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  const buf = new ArrayBuffer(44 + pcm.byteLength);
  const view = new DataView(buf);
  const str = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i));
  };
  str(0, 'RIFF');
  view.setUint32(4, 36 + pcm.byteLength, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, TARGET_RATE, true);
  view.setUint32(28, TARGET_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  str(36, 'data');
  view.setUint32(40, pcm.byteLength, true);
  new Int16Array(buf, 44).set(pcm);
  return new Uint8Array(buf);
}

export type WavRecorder = { stop: () => Promise<Uint8Array>; cancel: () => void };

/** Starts recording; throws if the microphone is refused. */
export async function startWavRecorder(maxSeconds: number, onAutoStop: () => void): Promise<WavRecorder> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
  });
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new Ctx();
  const source = ctx.createMediaStreamSource(stream);
  const processor = ctx.createScriptProcessor(4096, 1, 1);
  const chunks: Float32Array[] = [];
  processor.onaudioprocess = (e) => {
    chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
  };
  source.connect(processor);
  processor.connect(ctx.destination);
  const timer = window.setTimeout(onAutoStop, maxSeconds * 1000);

  let finished = false;
  const shutdown = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);
    processor.disconnect();
    source.disconnect();
    stream.getTracks().forEach((t) => t.stop());
    void ctx.close();
  };
  return {
    stop: async () => {
      const rate = ctx.sampleRate;
      shutdown();
      return encodeWav16k(chunks, rate);
    },
    cancel: shutdown,
  };
}
