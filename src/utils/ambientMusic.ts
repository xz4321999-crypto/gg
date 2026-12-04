// Synthesized lo-fi synthwave ambient background music using Web Audio API.
// Zero external audio assets required; plays smoothly in response to user toggle.

interface ScheduledNodes {
  stop: () => void;
}

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private activeNodes: ScheduledNodes[] = [];
  private isPlaying = false;
  private stepIndex = 0;
  private volumeLevel = 70;

  // Warm dreamy Cmaj9 -> Am9 -> Fmaj9 -> G6add9 progression (Hz)
  private readonly chords: number[][] = [
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [110.0, 164.81, 246.94, 261.63, 329.63], // Am9
    [87.31, 174.61, 220.0, 261.63, 329.63],  // Fmaj9
    [98.0, 196.0, 246.94, 293.66, 329.63],   // G6/9
  ];

  // Gentle pentatonic sparkle notes (C5, D5, E5, G5, A5, B5)
  private readonly melodyScale: number[] = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(1650, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(0.7, this.ctx.currentTime);

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.38, this.ctx.currentTime);

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.setValueAtTime(0.28, this.ctx.currentTime);

      this.filterNode.connect(this.masterGain);
      this.filterNode.connect(this.delayNode);
      this.delayNode.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  private playPadTone(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.0025, startTime); // subtle warm chorus detune

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.55);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.65, startTime + duration * 0.72);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.filterNode);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);

    const handle: ScheduledNodes = {
      stop: () => {
        try {
          osc1.stop();
          osc2.stop();
          noteGain.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      },
    };
    this.activeNodes.push(handle);
  }

  private playPluckNote(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(noteGain);
    noteGain.connect(this.filterNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);

    const handle: ScheduledNodes = {
      stop: () => {
        try {
          osc.stop();
          noteGain.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      },
    };
    this.activeNodes.push(handle);
  }

  private scheduleBar() {
    if (!this.isPlaying || !this.ctx) return;

    // Trim stale finished node handles
    if (this.activeNodes.length > 80) {
      this.activeNodes = this.activeNodes.slice(-40);
    }

    const now = this.ctx.currentTime + 0.05;
    const barDuration = 3.2; // ~75 BPM 4-beat warm bar
    const chord = this.chords[this.stepIndex % this.chords.length];

    // Bass + warm pad voices
    chord.forEach((freq, idx) => {
      const gain = idx === 0 ? 0.085 : 0.045;
      this.playPadTone(freq, now, barDuration, gain);
    });

    // Subtle shimmering arpeggio notes across the bar
    const arpPattern = [0, 2, 4, 3, 1, 5, 2, 3];
    const eighth = barDuration / 8;
    arpPattern.forEach((scaleIdx, step) => {
      if (step % 2 === 0 || (this.stepIndex + step) % 3 === 0) {
        const noteFreq = this.melodyScale[(scaleIdx + this.stepIndex) % this.melodyScale.length];
        this.playPluckNote(noteFreq, now + step * eighth, 0.75, 0.032);
      }
    });

    this.stepIndex = (this.stepIndex + 1) % this.chords.length;

    this.loopTimer = window.setTimeout(() => {
      this.scheduleBar();
    }, barDuration * 1000 - 120);
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    const targetGain = Math.max(0.0001, (this.volumeLevel / 100) * 0.6);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.4);

    this.scheduleBar();
    return true;
  }

  public setVolume(volume: number): void {
    this.volumeLevel = Math.max(0, Math.min(100, volume));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      const targetGain = Math.max(0.0001, (this.volumeLevel / 100) * 0.6);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.12);
    }
  }

  public stop(): void {
    this.isPlaying = false;

    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);

      const nodesToStop = [...this.activeNodes];
      this.activeNodes = [];
      window.setTimeout(() => {
        if (!this.isPlaying) {
          nodesToStop.forEach((n) => n.stop());
        }
      }, 280);
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
