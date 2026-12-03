function createAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext;
  if (!AudioCtx) return null;
  try {
    return new AudioCtx();
  } catch {
    return null;
  }
}

/** Crisp popping transient for roasting first crack */
export function playFirstCrackSound(): void {
  const ctx = createAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    [0, 0.09, 0.21].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1150 + offset * 900, now + offset);
      osc.frequency.exponentialRampToValueAtTime(180, now + offset + 0.045);
      gain.gain.setValueAtTime(0.13, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.055);
    });
    window.setTimeout(() => void ctx.close(), 450);
  } catch {
    // Ignore autoplay restrictions
  }
}

/** Subtle dry rustle of coffee beans being stirred on drying beds */
export function playBeanRustleSound(): void {
  const ctx = createAudioContext();
  if (!ctx) return;
  try {
    const duration = 0.26;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2400;
    filter.Q.value = 1.4;
    const gain = ctx.createGain();
    gain.gain.value = 0.12;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    window.setTimeout(() => void ctx.close(), 350);
  } catch {
    // Ignore autoplay restrictions
  }
}

/** Gentle pouring hot water sound when brewing timer starts */
export function playWaterPourSound(): void {
  const ctx = createAudioContext();
  if (!ctx) return;
  try {
    const duration = 0.7;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const progress = i / bufferSize;
      const env = Math.sin(progress * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.5;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(700, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(1250, ctx.currentTime + duration);
    filter.Q.value = 0.9;
    const gain = ctx.createGain();
    gain.gain.value = 0.14;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    window.setTimeout(() => void ctx.close(), 850);
  } catch {
    // Ignore autoplay restrictions
  }
}