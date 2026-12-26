let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  delay = 0,
  volume = 0.08,
  type: OscillatorType = 'sine',
): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPop(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.09, 0, 0.06, 'triangle');
  playTone(700, 0.08, 0.03, 0.05, 'sine');
}

export function playStarChime(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 0.07, 'triangle'); // C5
  playTone(659.25, 0.14, 0.07, 0.07, 'triangle'); // E5
  playTone(783.99, 0.18, 0.14, 0.07, 'triangle'); // G5
  playTone(1046.5, 0.28, 0.21, 0.08, 'sine'); // C6
}

export function playWrongBoop(enabled: boolean): void {
  if (!enabled) return;
  playTone(300, 0.14, 0, 0.06, 'sine');
  playTone(230, 0.2, 0.09, 0.06, 'sine');
}

export function playHeartPop(enabled: boolean): void {
  if (!enabled) return;
  playTone(660, 0.1, 0, 0.06, 'sine');
  playTone(880, 0.15, 0.06, 0.06, 'sine');
}
