// Web Audio API Procedural Sound Engine
let audioCtx: AudioContext | null = null;
let ambientOsc1: OscillatorNode | null = null;
let ambientOsc2: OscillatorNode | null = null;
let ambientGain: GainNode | null = null;
let isAmbientPlaying = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const soundManager = {
  // Orb Click Chime (Glassy cosmic resonant bell)
  playClick(pitchMod = 1.0, isCrit = false, volume = 0.5) {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const baseFreq = isCrit ? 520 * pitchMod : 330 * pitchMod;

      // Primary oscillator
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = isCrit ? 'triangle' : 'sine';
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc1.frequency.exponentialRampToValueAtTime(baseFreq * 0.7, now + 0.35);

      gain1.gain.setValueAtTime(0.25 * volume, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + (isCrit ? 0.6 : 0.35));

      // Shimmer overtone
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(baseFreq * 2.5, now);
      gain2.gain.setValueAtTime(0.1 * volume, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      // Low thrum
      const oscLow = ctx.createOscillator();
      const gainLow = ctx.createGain();
      oscLow.type = 'triangle';
      oscLow.frequency.setValueAtTime(baseFreq * 0.5, now);
      gainLow.gain.setValueAtTime(0.18 * volume, now);
      gainLow.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc1.connect(gain1);
      osc2.connect(gain2);
      oscLow.connect(gainLow);

      gain1.connect(ctx.destination);
      gain2.connect(ctx.destination);
      gainLow.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      oscLow.start(now);

      osc1.stop(now + 0.65);
      osc2.stop(now + 0.3);
      oscLow.stop(now + 0.35);
    } catch {
      // Audio autoplay policy catch
    }
  },

  // Cultist Recruited / Housed
  playRecruit(volume = 0.5) {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(280, now + 0.2);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.5);

      gain.gain.setValueAtTime(0.25 * volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.6);
    } catch {
      // ignore
    }
  },

  // Upgrade or Ritual Complete (Celestial esoteric chord)
  playUpgrade(volume = 0.5) {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392.0, 523.25]; // C major / cosmic chord

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12 * volume, now + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8 + idx * 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.05);
        osc.stop(now + 0.9 + idx * 0.05);
      });
    } catch {
      // ignore
    }
  },

  // Frenzy Activation
  playFrenzy(volume = 0.5) {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.8);

      gain.gain.setValueAtTime(0.2 * volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      // Filter for dark warmth
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.95);
    } catch {
      // ignore
    }
  },

  // Ambient Drone Toggle (Soft cosmic abyssal hum)
  setAmbient(enabled: boolean, volume = 0.3) {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (!enabled) {
      if (ambientGain) {
        try {
          ambientGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
          setTimeout(() => {
            if (ambientOsc1) ambientOsc1.stop();
            if (ambientOsc2) ambientOsc2.stop();
            ambientOsc1 = null;
            ambientOsc2 = null;
            ambientGain = null;
            isAmbientPlaying = false;
          }, 850);
        } catch {
          // ignore
        }
      }
      return;
    }

    if (isAmbientPlaying) return;

    try {
      const now = ctx.currentTime;
      ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.0001, now);
      ambientGain.gain.linearRampToValueAtTime(0.08 * volume, now + 2);

      // Lowpass to make it dark and gentle
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, now);

      ambientOsc1 = ctx.createOscillator();
      ambientOsc1.type = 'sine';
      ambientOsc1.frequency.setValueAtTime(55, now); // A1 note

      ambientOsc2 = ctx.createOscillator();
      ambientOsc2.type = 'triangle';
      ambientOsc2.frequency.setValueAtTime(82.4, now); // E2 note

      ambientOsc1.connect(filter);
      ambientOsc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(ctx.destination);

      ambientOsc1.start();
      ambientOsc2.start();
      isAmbientPlaying = true;
    } catch {
      // ignore
    }
  }
};
