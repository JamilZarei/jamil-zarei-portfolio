/**
 * Lightweight, zero-asset generative ambient music engine using Web Audio API.
 * Produces warm, slow-breathing harmonic pads (Cmaj9 -> Am9 -> Fmaj7 -> G6)
 * through a gentle low-pass filter with smooth fade-in and fade-out.
 */

const CHORD_PROGRESSION: number[][] = [
  // Cmaj9 (warm & serene)
  [130.81, 196.0, 246.94, 293.66, 329.63],
  // Am9 (reflective & soft)
  [110.0, 164.81, 196.0, 246.94, 329.63],
  // Fmaj7 (open & calm)
  [174.61, 220.0, 261.63, 329.63, 392.0],
  // G6 (gentle resolution)
  [196.0, 246.94, 293.66, 329.63, 392.0],
];

const CHORD_DURATION_MS = 7500;
const MASTER_VOLUME = 0.065;

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private intervalId: number | null = null;
  private chordIndex = 0;
  private playing = false;

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(): Promise<boolean> {
    if (typeof window === "undefined") return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 680;
      this.filter.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.ctx.state !== "running") {
      return false;
    }

    if (this.playing) return true;
    this.playing = true;

    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain?.gain.exponentialRampToValueAtTime(
      MASTER_VOLUME,
      now + 1.8
    );

    this.triggerChord();
    this.intervalId = window.setInterval(() => {
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
      this.triggerChord();
    }, CHORD_DURATION_MS);

    return true;
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    }
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.filter = null;
    }
  }

  private triggerChord(): void {
    if (!this.ctx || !this.filter || !this.playing) return;
    const freqs = CHORD_PROGRESSION[this.chordIndex];
    const now = this.ctx.currentTime;
    const durationSec = CHORD_DURATION_MS / 1000 + 2.2;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.filter) return;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      // Mix warm sine base with gentle triangle overtones
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      // Subtle detune creates a lush, warm ambient chorus texture
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);

      const peak = idx === 0 ? 0.24 : 0.14;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + 2.4);
      noteGain.gain.exponentialRampToValueAtTime(peak * 0.72, now + durationSec - 2.2);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(noteGain);
      noteGain.connect(this.filter);

      osc.start(now);
      osc.stop(now + durationSec + 0.1);
    });
  }
}
