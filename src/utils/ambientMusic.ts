/**
 * Motor de música ambiental navideña (cajita musical Web Audio API)
 * y efectos suaves al abrir una cajita o tocar una bloqueada.
 * Funciona 100% sin archivos externos y también admite un MP3 opcional.
 */

interface NoteStep {
  freq: number;
  bass?: number;
  beats: number;
}

// Arreglo suave estilo cajita musical de "Noche de Paz" (Silent Night) en Do mayor
const SILENT_NIGHT_SEQUENCE: readonly NoteStep[] = [
  { freq: 392.0, bass: 130.81, beats: 1.5 }, // G4
  { freq: 440.0, beats: 0.5 }, // A4
  { freq: 392.0, beats: 1.0 }, // G4
  { freq: 329.63, bass: 196.0, beats: 3.0 }, // E4

  { freq: 392.0, bass: 130.81, beats: 1.5 }, // G4
  { freq: 440.0, beats: 0.5 }, // A4
  { freq: 392.0, beats: 1.0 }, // G4
  { freq: 329.63, bass: 196.0, beats: 3.0 }, // E4

  { freq: 587.33, bass: 196.0, beats: 2.0 }, // D5
  { freq: 587.33, beats: 1.0 }, // D5
  { freq: 493.88, bass: 146.83, beats: 3.0 }, // B4

  { freq: 523.25, bass: 130.81, beats: 2.0 }, // C5
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 392.0, bass: 164.81, beats: 3.0 }, // G4

  { freq: 440.0, bass: 174.61, beats: 2.0 }, // A4
  { freq: 440.0, beats: 1.0 }, // A4
  { freq: 523.25, bass: 130.81, beats: 1.5 }, // C5
  { freq: 493.88, beats: 0.5 }, // B4
  { freq: 440.0, beats: 1.0 }, // A4
  { freq: 392.0, bass: 130.81, beats: 1.5 }, // G4
  { freq: 440.0, beats: 0.5 }, // A4
  { freq: 392.0, beats: 1.0 }, // G4
  { freq: 329.63, bass: 196.0, beats: 3.0 }, // E4

  { freq: 587.33, bass: 196.0, beats: 2.0 }, // D5
  { freq: 587.33, beats: 1.0 }, // D5
  { freq: 659.25, bass: 146.83, beats: 1.5 }, // E5
  { freq: 587.33, beats: 0.5 }, // D5
  { freq: 493.88, beats: 1.0 }, // B4
  { freq: 523.25, bass: 130.81, beats: 3.0 }, // C5
  { freq: 659.25, bass: 164.81, beats: 3.0 }, // E5

  { freq: 523.25, bass: 130.81, beats: 1.5 }, // C5
  { freq: 392.0, beats: 0.5 }, // G4
  { freq: 329.63, beats: 1.0 }, // E4
  { freq: 392.0, bass: 196.0, beats: 1.5 }, // G4
  { freq: 349.23, beats: 0.5 }, // F4
  { freq: 293.66, beats: 1.0 }, // D4
  { freq: 261.63, bass: 130.81, beats: 4.5 }, // C4
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private isMuted = true;
  private customAudio: HTMLAudioElement | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playBellNote(freq: number, durationSec: number, gainPeak: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || this.isMuted) return;

    const now = ctx.currentTime;

    // Tono fundamental cálido (celesta)
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    // Armónico cristalino muy suave
    const overtone = ctx.createOscillator();
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(gainPeak * 0.14, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0004, now + durationSec * 0.55);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  private scheduleNextStep = (): void => {
    if (!this.isPlaying || this.isMuted) return;

    const step = SILENT_NIGHT_SEQUENCE[this.stepIndex];
    const beatMs = 640;
    const durationSec = Math.max(1.2, (step.beats * beatMs) / 1000 + 0.55);

    this.playBellNote(step.freq, durationSec, 0.28);
    if (step.bass) {
      this.playBellNote(step.bass, durationSec * 1.15, 0.12);
    }

    this.stepIndex = (this.stepIndex + 1) % SILENT_NIGHT_SEQUENCE.length;
    this.timerId = window.setTimeout(this.scheduleNextStep, step.beats * beatMs);
  };

  public start(customUrl?: string): void {
    this.isMuted = false;

    if (customUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = 0.28;
      }
      this.customAudio
        .play()
        .then(() => {
          this.isPlaying = true;
        })
        .catch(() => {
          this.startSynth();
        });
      return;
    }

    this.startSynth();
  }

  private startSynth(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNextStep();
  }

  public stop(): void {
    this.isMuted = true;
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }

  /** Destello sonoro suave al abrir una cajita disponible */
  public playOpenChime(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playBellNote(freq, 1.4, 0.22);
      }, idx * 75);
    });
  }

  /** Toque suave y cálido cuando se presiona un día aún bloqueado */
  public playLockedTap(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playBellNote(246.94, 0.35, 0.12);
  }
}

export const ambientMusic = new AmbientMusicEngine();
