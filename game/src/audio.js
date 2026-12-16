// audio.js — procedural WebAudio for WRONG SUN. No audio files: every sound
// is synthesized — a warm marimba-like pluck for a find (rising with combo),
// a dull wooden thud for a wrong click, a sundial chime for hints, soft
// wind + distant birds as ambience, and a little sunrise arpeggio on clear.
// Audio only starts after the first user gesture (browser policy); M mutes.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.master = null;
    this.ambienceNodes = [];
  }

  /** Create/resume the context. Call from any pointer/key handler. */
  unlock() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.5;
      this.master.connect(this.ctx.destination);
      this.startAmbience();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.5;
    return this.muted;
  }

  tone(freq, { type = 'sine', dur = 0.22, gain = 0.2, at = 0, slide = 0 } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  noise({ dur = 0.18, gain = 0.12, at = 0, freq = 900, q = 0.8 } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + at;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = freq; filter.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(g).connect(this.master);
    src.start(t0);
  }

  /** Correct find: pentatonic pluck climbing with the combo chain. */
  find(combo = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
    const f = scale[Math.min(combo - 1, scale.length - 1)];
    this.tone(f, { type: 'triangle', dur: 0.34, gain: 0.26 });
    this.tone(f * 2, { type: 'sine', dur: 0.2, gain: 0.1 });
    this.noise({ dur: 0.08, gain: 0.05, freq: 3200, q: 1.4 });
  }

  /** Wrong click: low wooden thud + a short descending buzz. */
  wrong() {
    this.tone(140, { type: 'sine', dur: 0.24, gain: 0.3, slide: -60 });
    this.tone(98, { type: 'square', dur: 0.16, gain: 0.07, slide: -30 });
    this.noise({ dur: 0.12, gain: 0.09, freq: 420, q: 0.7 });
  }

  /** Hint needle: two glassy chimes a fifth apart. */
  hint() {
    this.tone(1318.51, { type: 'sine', dur: 0.4, gain: 0.14 });
    this.tone(1975.53, { type: 'sine', dur: 0.5, gain: 0.1, at: 0.09 });
  }

  freeze() {
    this.tone(1567.98, { type: 'sine', dur: 0.5, gain: 0.12, slide: -500 });
    this.noise({ dur: 0.4, gain: 0.05, freq: 5200, q: 2 });
  }

  uiClick() { this.tone(740, { type: 'triangle', dur: 0.09, gain: 0.12 }); }
  pageTurn() { this.noise({ dur: 0.22, gain: 0.07, freq: 1600, q: 0.6 }); }

  /** Scene cleared: sunrise arpeggio. */
  clear() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      this.tone(f, { type: 'triangle', dur: 0.5, gain: 0.2, at: i * 0.11 }));
    this.noise({ dur: 0.7, gain: 0.04, freq: 2600, q: 0.8, at: 0.1 });
  }

  /** Game over: the sun sets in three notes. */
  gameOver() {
    [392, 329.63, 261.63].forEach((f, i) =>
      this.tone(f, { type: 'triangle', dur: 0.55, gain: 0.2, at: i * 0.22 }));
  }

  stamp() {
    this.noise({ dur: 0.1, gain: 0.16, freq: 700, q: 0.8 });
    this.tone(880, { type: 'triangle', dur: 0.3, gain: 0.16, at: 0.05 });
    this.tone(1320, { type: 'sine', dur: 0.36, gain: 0.12, at: 0.12 });
  }

  tick() { this.tone(1180, { type: 'sine', dur: 0.06, gain: 0.07 }); }

  /** Gentle wind loop + occasional synthesized birdsong. Very quiet. */
  startAmbience() {
    if (!this.ctx) return;
    const len = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.97 + white * 0.03; // brownish, soft
      data[i] = last * 3.2;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 480;
    const g = this.ctx.createGain(); g.gain.value = 0.05;
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = this.ctx.createGain(); lfoGain.gain.value = 0.022;
    lfo.connect(lfoGain).connect(g.gain);
    src.connect(filter).connect(g).connect(this.master);
    src.start(); lfo.start();
    this.ambienceNodes = [src, lfo];
    const chirp = () => {
      if (!this.ctx) return;
      if (!this.muted && Math.random() < 0.75) {
        const base = 2400 + Math.random() * 1400;
        this.tone(base, { type: 'sine', dur: 0.14, gain: 0.028, slide: 700 });
        this.tone(base * 1.18, { type: 'sine', dur: 0.11, gain: 0.022, at: 0.17, slide: -500 });
      }
      this._chirpTimer = setTimeout(chirp, 3800 + Math.random() * 6500);
    };
    this._chirpTimer = setTimeout(chirp, 2400);
  }
}
