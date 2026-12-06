/**
 * Zero-dependency Web Audio API relaxing forest soundscape for CatForestIntro.
 * Uses a shared AudioContext across React Strict Mode remounts so initial load never loses
 * audio unlock state, and wires statechange callbacks so music starts the instant allowed.
 */

let sharedIntroCtx: AudioContext | null = null;

function getOrCreateIntroContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!sharedIntroCtx || sharedIntroCtx.state === "closed") {
      sharedIntroCtx = new AudioCtx();
    }
    return sharedIntroCtx;
  } catch {
    return null;
  }
}

export class IntroSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private breezeGain: GainNode | null = null;
  private breezeSource: AudioBufferSourceNode | null = null;
  private breezeLfo: OscillatorNode | null = null;
  private chimeTimer: number | null = null;
  private stepTimer: number | null = null;
  private enabled = true;
  private nodesStarted = false;
  private destroyed = false;
  private onRunningChange?: (running: boolean) => void;
  private boundStateChange: (() => void) | null = null;

  private readonly scaleNotes = [
    349.23, // F4
    392.0,  // G4
    440.0,  // A4
    523.25, // C5
    587.33, // D5
    698.46, // F5
    783.99, // G5
    880.0,  // A5
  ];

  private melodyStep = 0;
  private readonly melodyPattern = [0, 2, 3, 5, 3, 2, 4, 3, 1, 2, 5, 6, 5, 3, 2, 0];

  constructor(onRunningChange?: (running: boolean) => void) {
    this.onRunningChange = onRunningChange;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isRunning(): boolean {
    return Boolean(this.nodesStarted && this.enabled && this.ctx?.state === "running");
  }

  private ensureGraph(): AudioContext | null {
    if (this.destroyed) return null;
    if (!this.ctx) {
      const ctx = getOrCreateIntroContext();
      if (!ctx) return null;
      this.ctx = ctx;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.masterGain.connect(ctx.destination);

      this.boundStateChange = () => {
        if (this.destroyed || !this.ctx) return;
        if (this.ctx.state === "running" && this.enabled) {
          this.activateAudioNodes();
          this.onRunningChange?.(true);
        } else {
          this.onRunningChange?.(false);
        }
      };
      ctx.addEventListener("statechange", this.boundStateChange);
    }
    return this.ctx;
  }

  private activateAudioNodes() {
    if (this.destroyed || !this.ctx || !this.masterGain || !this.enabled) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.42, now, 0.35);

    if (!this.nodesStarted) {
      this.nodesStarted = true;
      this.startForestBreeze();
      this.startAmbientChimes();
    }
  }

  /**
   * Non-blocking start/unlock attempt. Works immediately if browser permits autoplay,
   * or transitions seamlessly via statechange on the user's very first interaction.
   */
  public async start(): Promise<boolean> {
    if (this.destroyed || !this.enabled) return false;
    const ctx = this.ensureGraph();
    if (!ctx) return false;

    if (ctx.state === "running") {
      this.activateAudioNodes();
      this.onRunningChange?.(true);
      return true;
    }

    try {
      // Trigger resume without hanging indefinitely if browser defers until gesture
      const resumePromise = ctx.resume();
      const raced = await Promise.race([
        resumePromise.then(() => true).catch(() => false),
        new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), 180)),
      ]);

      if ((raced || (ctx.state as string) === "running") && !this.destroyed) {
        this.activateAudioNodes();
        this.onRunningChange?.(true);
        return true;
      }
    } catch {
      // Ignored — statechange listener will catch unlock on first gesture
    }

    this.onRunningChange?.(false);
    return false;
  }

  public async setEnabled(next: boolean): Promise<boolean> {
    this.enabled = next;
    if (!next) {
      this.stopFootsteps();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
      }
      this.onRunningChange?.(false);
      return false;
    }

    return this.start();
  }

  private startForestBreeze() {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const bufferLength = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferLength, sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferLength; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.45;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 520;
    filter.Q.value = 0.8;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.16;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.breezeGain = this.ctx.createGain();
    this.breezeGain.gain.value = 0.09;

    noise.connect(filter);
    filter.connect(this.breezeGain);
    this.breezeGain.connect(this.masterGain);
    noise.start();

    this.breezeSource = noise;
    this.breezeLfo = lfo;
  }

  private playWarmNote(freq: number, volume = 0.14, duration = 2.4, delaySec = 0) {
    if (!this.ctx || !this.masterGain || !this.enabled || this.destroyed) return;
    if (this.ctx.state !== "running") return;

    const start = this.ctx.currentTime + delaySec;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    const harmonic = this.ctx.createOscillator();
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, start);

    const oscGain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    oscGain.gain.setValueAtTime(0.0001, start);
    oscGain.gain.linearRampToValueAtTime(volume, start + 0.035);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    harmGain.gain.setValueAtTime(0.0001, start);
    harmGain.gain.linearRampToValueAtTime(volume * 0.22, start + 0.02);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.55);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(2200, start);

    osc.connect(oscGain);
    harmonic.connect(harmGain);
    oscGain.connect(lowpass);
    harmGain.connect(lowpass);
    lowpass.connect(this.masterGain);

    osc.start(start);
    harmonic.start(start);
    osc.stop(start + duration + 0.05);
    harmonic.stop(start + duration + 0.05);
  }

  private startAmbientChimes() {
    if (this.chimeTimer !== null) return;

    const scheduleNext = () => {
      if (this.destroyed) return;
      if (this.enabled && this.ctx?.state === "running") {
        const idx = this.melodyPattern[this.melodyStep % this.melodyPattern.length];
        this.melodyStep += 1;
        const note = this.scaleNotes[idx];
        this.playWarmNote(note, 0.13, 2.6, 0);

        if (this.melodyStep % 4 === 0) {
          this.playWarmNote(this.scaleNotes[0] * 0.5, 0.09, 3.4, 0.06);
        }
      }

      const nextDelay = 1050 + Math.random() * 550;
      this.chimeTimer = window.setTimeout(scheduleNext, nextDelay);
    };

    this.playWarmNote(349.23, 0.13, 2.8, 0.05);
    this.playWarmNote(523.25, 0.11, 2.8, 0.35);
    this.chimeTimer = window.setTimeout(scheduleNext, 1300);
  }

  public playFollowSparkle() {
    if (!this.enabled || this.destroyed) return;
    void this.start().then((ok) => {
      if (!ok) return;
      this.playWarmNote(523.25, 0.16, 1.6, 0.0);
      this.playWarmNote(659.25, 0.15, 1.8, 0.09);
      this.playWarmNote(783.99, 0.14, 2.0, 0.18);
      this.playWarmNote(1046.5, 0.11, 2.2, 0.28);
    });
  }

  public startFootsteps(durationMs: number) {
    this.stopFootsteps();
    if (!this.enabled || this.destroyed) return;

    let elapsed = 0;
    const stepInterval = 430;
    const playStep = () => {
      if (this.destroyed || !this.enabled || !this.ctx || !this.masterGain) return;
      if (this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(118 + Math.random() * 18, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    };

    playStep();
    this.stepTimer = window.setInterval(() => {
      elapsed += stepInterval;
      if (elapsed >= durationMs - 220) {
        this.stopFootsteps();
        return;
      }
      playStep();
    }, stepInterval);
  }

  public stopFootsteps() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  public playDoorOpenChord() {
    this.stopFootsteps();
    if (!this.enabled || this.destroyed || !this.ctx || this.ctx.state !== "running") return;
    const chord = [349.23, 440.0, 523.25, 698.46, 880.0];
    chord.forEach((freq, i) => {
      this.playWarmNote(freq, 0.13, 2.8, i * 0.075);
    });
  }

  /**
   * Smoothly fades out this instance's gain node without closing the shared AudioContext,
   * so React Strict Mode remounts & "Repetir intro" retain instant audio unlock!
   */
  public fadeOutAndDispose(fadeMs = 620) {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stopFootsteps();
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    const ctx = this.ctx;
    const master = this.masterGain;
    const breeze = this.breezeSource;
    const lfo = this.breezeLfo;

    if (ctx && this.boundStateChange) {
      ctx.removeEventListener("statechange", this.boundStateChange);
      this.boundStateChange = null;
    }

    this.ctx = null;
    this.masterGain = null;
    this.breezeGain = null;
    this.breezeSource = null;
    this.breezeLfo = null;

    if (ctx && master) {
      try {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setTargetAtTime(0.0001, now, Math.max(0.06, fadeMs / 3200));
      } catch {
        // Ignore
      }
      window.setTimeout(() => {
        try {
          breeze?.stop();
        } catch {
          // Ignore
        }
        try {
          lfo?.stop();
        } catch {
          // Ignore
        }
        try {
          master.disconnect();
        } catch {
          // Ignore
        }
      }, fadeMs + 140);
    }
  }
}
