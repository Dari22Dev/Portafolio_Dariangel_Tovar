/**
 * Zero-dependency Web Audio API sound effects for the interactive MichiStack Vending Machine:
 * 1. playSpringSound(): Mechanical coil spring click + subtle metallic boing when tapping a project.
 * 2. playCoinInsertSound(): Crisp metallic arcade/vending coin-drop "clink-kaching!" on Insert Coin.
 * 3. playDispenseRevealSound(): Soft chute drop + bright ascending reveal chime when the modal opens.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

/** Mechanical vending-coil spring sound when selecting a capsule or keypad button */
export function playSpringSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Short crisp mechanical micro-switch click
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = "triangle";
  clickOsc.frequency.setValueAtTime(1180, now);
  clickOsc.frequency.exponentialRampToValueAtTime(340, now + 0.035);
  clickGain.gain.setValueAtTime(0.0001, now);
  clickGain.gain.linearRampToValueAtTime(0.12, now + 0.004);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
  clickOsc.connect(clickGain);
  clickGain.connect(ctx.destination);
  clickOsc.start(now);
  clickOsc.stop(now + 0.045);

  // 2. Subtle metallic coil spring "boing-zrrt" vibrato
  const coilOsc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const coilGain = ctx.createGain();

  coilOsc.type = "sine";
  coilOsc.frequency.setValueAtTime(245, now + 0.01);
  coilOsc.frequency.exponentialRampToValueAtTime(365, now + 0.09);
  coilOsc.frequency.exponentialRampToValueAtTime(290, now + 0.19);

  lfo.frequency.value = 34;
  lfoGain.gain.value = 26;
  lfo.connect(lfoGain);
  lfoGain.connect(coilOsc.frequency);

  coilGain.gain.setValueAtTime(0.0001, now + 0.01);
  coilGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
  coilGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);

  coilOsc.connect(coilGain);
  coilGain.connect(ctx.destination);

  lfo.start(now + 0.01);
  coilOsc.start(now + 0.01);
  lfo.stop(now + 0.22);
  coilOsc.stop(now + 0.22);
}

/** Crisp metallic "Insert Coin" clink + bright confirmation ping */
export function playCoinInsertSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Metallic coin bounce #1 (entering slot)
  const hit1 = ctx.createOscillator();
  const hit1Gain = ctx.createGain();
  hit1.type = "sine";
  hit1.frequency.setValueAtTime(1975.5, now); // B6
  hit1Gain.gain.setValueAtTime(0.0001, now);
  hit1Gain.gain.linearRampToValueAtTime(0.16, now + 0.006);
  hit1Gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  hit1.connect(hit1Gain);
  hit1Gain.connect(ctx.destination);
  hit1.start(now);
  hit1.stop(now + 0.15);

  // Metallic coin bounce #2 (arcade classic B6 -> E7 ring)
  const hit2 = ctx.createOscillator();
  const hit2Harm = ctx.createOscillator();
  const hit2Gain = ctx.createGain();
  hit2.type = "sine";
  hit2.frequency.setValueAtTime(2637.0, now + 0.085); // E7
  hit2Harm.type = "triangle";
  hit2Harm.frequency.setValueAtTime(5274.0, now + 0.085);

  hit2Gain.gain.setValueAtTime(0.0001, now + 0.085);
  hit2Gain.gain.linearRampToValueAtTime(0.15, now + 0.092);
  hit2Gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

  hit2.connect(hit2Gain);
  hit2Harm.connect(hit2Gain);
  hit2Gain.connect(ctx.destination);

  hit2.start(now + 0.085);
  hit2Harm.start(now + 0.085);
  hit2.stop(now + 0.44);
  hit2Harm.stop(now + 0.44);
}

/** Cozy chute thud + sparkling ascending reveal chime when the project opens */
export function playDispenseRevealSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Soft capsule chute thump
  const thud = ctx.createOscillator();
  const thudGain = ctx.createGain();
  thud.type = "sine";
  thud.frequency.setValueAtTime(155, now);
  thud.frequency.exponentialRampToValueAtTime(58, now + 0.09);
  thudGain.gain.setValueAtTime(0.0001, now);
  thudGain.gain.linearRampToValueAtTime(0.16, now + 0.01);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  thud.connect(thudGain);
  thudGain.connect(ctx.destination);
  thud.start(now);
  thud.stop(now + 0.12);

  // Ascending warm kawaii reveal arpeggio (C5 -> E5 -> G5 -> C6)
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = now + 0.05 + idx * 0.055;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    harm.type = "triangle";
    harm.frequency.setValueAtTime(freq * 2, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2800, start);

    osc.connect(gain);
    harm.connect(gain);
    gain.connect(lp);
    lp.connect(ctx.destination);

    osc.start(start);
    harm.start(start);
    osc.stop(start + 0.58);
    harm.stop(start + 0.58);
  });
}

/** Cute gentle rising-falling harmonic cat "miau~" chirp when dispensing a project */
export function playCatMeowChirp(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(590, now);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.11);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.28);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1650, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.31);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.33);
}
