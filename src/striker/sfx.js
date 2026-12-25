// Procedural anime action SFX engine (slashes, beams, impacts, Link transform, intro countdown)

export class ActionSFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noise = null;
  }

  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      const len = this.ctx.sampleRate * 1.2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playSlash(pitch = 1.0, heavy = false) {
    if (!this.enabled || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime((heavy ? 700 : 1650) * pitch, t);
    flt.frequency.exponentialRampToValueAtTime((heavy ? 180 : 380) * pitch, t + (heavy ? 0.24 : 0.15));
    flt.Q.value = heavy ? 1.0 : 1.8;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(heavy ? 0.34 : 0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.26 : 0.17));
    src.connect(flt);
    flt.connect(g);
    g.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.28);

    // Metallic plasma ring
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = heavy ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime((heavy ? 240 : 620) * pitch, t);
    osc.frequency.exponentialRampToValueAtTime((heavy ? 65 : 190) * pitch, t + 0.16);
    og.gain.setValueAtTime(heavy ? 0.22 : 0.12, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(og);
    og.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.19);
  }

  playBeam(big = false) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const dur = big ? 0.72 : 0.24;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(big ? 420 : 920, t);
    osc.frequency.exponentialRampToValueAtTime(big ? 110 : 340, t + dur);
    osc2.frequency.setValueAtTime(big ? 840 : 1480, t);
    osc2.frequency.exponentialRampToValueAtTime(big ? 220 : 520, t + dur);

    g.gain.setValueAtTime(big ? 0.22 : 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    osc2.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur + 0.02);
    osc2.stop(t + dur + 0.02);
  }

  playImpact(heavy = false) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 140 : 260, t);
    osc.frequency.exponentialRampToValueAtTime(32, t + (heavy ? 0.28 : 0.12));
    g.gain.setValueAtTime(heavy ? 0.36 : 0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.3 : 0.13));
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.32);
  }

  playTransform() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    [440, 660, 880, 1320].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.045);
      g.gain.setValueAtTime(0.11, t + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.045 + 0.24);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t + i * 0.045);
      osc.stop(t + i * 0.045 + 0.26);
    });
  }

  playDash() {
    if (!this.enabled || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.setValueAtTime(1100, t);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.18);
  }

  playCountdownTick(isStart = false) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = isStart ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isStart ? 523.25 : 660, t);
    if (isStart) {
      osc.frequency.setValueAtTime(783.99, t + 0.07);
      osc.frequency.setValueAtTime(1046.5, t + 0.14);
    }
    g.gain.setValueAtTime(isStart ? 0.22 : 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (isStart ? 0.42 : 0.14));
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + (isStart ? 0.45 : 0.16));
  }

  playClash() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    // Crisp high-energy metallic blade/armor clash ring
    [1380, 2160, 3290].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.84, t + 0.28);
      g.gain.setValueAtTime(i === 0 ? 0.22 : 0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.30);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
    if (this.noise) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(3100, t);
      flt.Q.value = 2.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.28, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      src.connect(flt);
      flt.connect(ng);
      ng.connect(this.ctx.destination);
      src.start(t);
      src.stop(t + 0.16);
    }
  }
}
