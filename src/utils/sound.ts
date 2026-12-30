let audioCtx: AudioContext | null = null;
let bgmTimer: number | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextCtor =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function playTone(
  frequency: number,
  duration = 0.12,
  type: OscillatorType = 'sine',
  volume = 0.08
): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(540, 0.07, 'triangle', 0.06);
}

export function playCorrectSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.11, 'triangle', 0.08);
  setTimeout(() => playTone(659.25, 0.11, 'triangle', 0.08), 80);
  setTimeout(() => playTone(783.99, 0.18, 'triangle', 0.09), 160);
}

export function playWrongSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(260, 0.16, 'sine', 0.07);
  setTimeout(() => playTone(220, 0.22, 'sine', 0.06), 110);
}

export function playFinishSfx(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    setTimeout(() => playTone(n, 0.2, 'triangle', 0.09), idx * 110);
  });
}

const MELODY = [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 493.88, 587.33];

export function setBgmPlaying(playing: boolean): void {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (!playing) return;
  let step = 0;
  const tick = () => {
    const freq = MELODY[step % MELODY.length];
    playTone(freq, 0.26, 'sine', 0.025);
    step += 1;
  };
  tick();
  bgmTimer = window.setInterval(tick, 520);
}
