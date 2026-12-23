// Bilingual Speech (Russian & Hebrew) + Real Recorded Animal & Home SFX Engine
// Uses studio neural RU/HE voices + real recorded MP3 animal & household noises!

const REAL_SFX_KEYS = new Set([
  // Farm animals
  'cow', 'dog', 'cat', 'sheep', 'chicken', 'duck',
  // Safari animals
  'lion', 'elephant', 'giraffe', 'monkey', 'bird', 'frog',
  // Forest animals
  'wolf', 'hedgehog', 'bear', 'owl', 'fox', 'rabbit',
  // Home interactive sounds
  'dishwasher_open', 'dishwasher_wash', 'dishwasher_dishes',
  'closet_open', 'closet_hanger', 'fridge_open',
  'bed_make', 'cloth_fold',
  'sink', 'coffee', 'door',
]);

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.silentCapture = false;
    this.lang = 'ru'; // 'ru' | 'he'
    this.voices = [];
    this.speechTimer = null;
    this.nativeEndCallback = null;

    // Dedicated real-SFX player (plays real animal & household MP3s!)
    this.sfxPlayer = new Audio();
    this.sfxPlayer.preload = 'auto';
    this.sfxEndCallback = null;
    this.sfxFallbackTimer = null;

    // Dedicated neural voice player
    this.voicePlayer = new Audio();
    this.voicePlayer.preload = 'auto';
    this.sequenceQueue = [];
    this.sequenceEndCallback = null;

    this.sfxPlayer.addEventListener('ended', () => {
      this._finishSfx();
    });
    this.sfxPlayer.addEventListener('error', () => {
      this._finishSfx();
    });

    this.voicePlayer.addEventListener('ended', () => {
      this._advanceVoiceSequence();
    });
    this.voicePlayer.addEventListener('error', () => {
      this._advanceVoiceSequence();
    });

    window.JW = window.JW || {};
    window.JW.onNativeSpeechEnd = () => {
      const cb = this.nativeEndCallback;
      this.nativeEndCallback = null;
      if (cb) cb();
    };

    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setLanguage(lang) {
    this.lang = lang;
    this.cancelSpeech();
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.cancelAll();
    }
  }

  hasNativeMacSpeech() {
    return Boolean(
      window.webkit &&
        window.webkit.messageHandlers &&
        window.webkit.messageHandlers.nativeSpeech
    );
  }

  _finishSfx() {
    if (this.sfxFallbackTimer) {
      clearTimeout(this.sfxFallbackTimer);
      this.sfxFallbackTimer = null;
    }
    const cb = this.sfxEndCallback;
    this.sfxEndCallback = null;
    if (cb) cb();
  }

  cancelSfx() {
    if (this.sfxFallbackTimer) {
      clearTimeout(this.sfxFallbackTimer);
      this.sfxFallbackTimer = null;
    }
    this.sfxEndCallback = null;
    if (this.sfxPlayer) {
      try {
        this.sfxPlayer.pause();
        this.sfxPlayer.currentTime = 0;
      } catch (_) {}
    }
  }

  cancelSpeech() {
    if (this.speechTimer) {
      clearTimeout(this.speechTimer);
      this.speechTimer = null;
    }
    this.sequenceQueue = [];
    this.sequenceEndCallback = null;
    if (this.voicePlayer) {
      try {
        this.voicePlayer.pause();
        this.voicePlayer.currentTime = 0;
      } catch (_) {}
    }
    this.nativeEndCallback = null;
    if (this.hasNativeMacSpeech()) {
      window.webkit.messageHandlers.nativeSpeech.postMessage({ action: 'stop' });
      return;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  cancelAll() {
    this.cancelSfx();
    this.cancelSpeech();
  }

  _advanceVoiceSequence() {
    if (this.muted) {
      this.sequenceQueue = [];
      this.sequenceEndCallback = null;
      return;
    }
    if (this.sequenceQueue.length > 0) {
      const nextKey = this.sequenceQueue.shift();
      this.speechTimer = setTimeout(() => {
        this._playSingleMp3(nextKey);
      }, 130);
    } else if (this.sequenceEndCallback) {
      const cb = this.sequenceEndCallback;
      this.sequenceEndCallback = null;
      cb();
    }
  }

  _playSingleMp3(clipKey) {
    if (this.muted) return;
    const src = `./audio/${this.lang}/${clipKey}.mp3`;
    this.voicePlayer.src = src;
    this.voicePlayer.volume = this.silentCapture ? 0.0 : 1.0;
    const p = this.voicePlayer.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        this._advanceVoiceSequence();
      });
    }
  }

  playVoiceClip(clipKey, { delay = 0, onEnd = null } = {}) {
    this.playVoiceSequence([clipKey], { delay, onEnd });
  }

  playVoiceSequence(clipKeys, { delay = 0, onEnd = null } = {}) {
    if (this.muted || !clipKeys || !clipKeys.length) {
      if (onEnd) setTimeout(onEnd, 300);
      return;
    }
    this.ensureContext();
    this.cancelSpeech();

    const [first, ...rest] = clipKeys;
    this.sequenceQueue = [...rest];
    this.sequenceEndCallback = onEnd;

    if (delay > 0) {
      this.speechTimer = setTimeout(() => {
        this._playSingleMp3(first);
      }, delay);
    } else {
      this._playSingleMp3(first);
    }
  }

  hasRealSfx(soundId) {
    return REAL_SFX_KEYS.has(soundId);
  }

  // Play real recorded MP3 sound effect (animals, dishwasher, closets, fridge, etc.)
  // Calls onEnd cleanly when finished so voice narration never steps on the animal noise!
  playRealSfx(sfxKey, { onEnd = null } = {}) {
    if (this.muted) {
      if (onEnd) setTimeout(onEnd, 150);
      return false;
    }
    if (!REAL_SFX_KEYS.has(sfxKey)) return false;

    this.cancelSfx();
    this.sfxEndCallback = onEnd;

    // Safety timeout in case audio element never fires ended
    this.sfxFallbackTimer = setTimeout(() => {
      this._finishSfx();
    }, 2600);

    this.sfxPlayer.src = `./audio/sfx/${sfxKey}.mp3`;
    this.sfxPlayer.volume = this.silentCapture ? 0.0 : 1.0;
    const p = this.sfxPlayer.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        this._finishSfx();
      });
    }
    return true;
  }

  // Core oscillator helper (for playful UI chimes & household objects without MP3s)
  tone({
    freq = 440,
    endFreq = null,
    type = 'sine',
    start = 0,
    duration = 0.18,
    gain = 0.22,
    attack = 0.015,
  }) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;

    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
    }

    const effectiveGain = this.silentCapture ? 0.0001 : gain;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(effectiveGain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(g);
    g.connect(ctx.destination);

    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  noise({ start = 0, duration = 0.12, filterFreq = 1000, q = 2, gain = 0.14 }) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;

    const t0 = ctx.currentTime + start;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, t0);
    filter.Q.setValueAtTime(q, t0);

    const g = ctx.createGain();
    g.gain.setValueAtTime(this.silentCapture ? 0.0001 : gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + duration);
  }

  playPop() {
    this.tone({ freq: 380, endFreq: 680, type: 'sine', duration: 0.09, gain: 0.18 });
  }

  playCelebration() {
    if (this.muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.tone({
        freq: f,
        type: 'triangle',
        start: idx * 0.085,
        duration: 0.28,
        gain: 0.2,
      });
    });
  }

  playSparkleClean() {
    if (this.muted) return;
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      this.tone({
        freq: f,
        type: 'sine',
        start: idx * 0.07,
        duration: 0.26,
        gain: 0.18,
      });
    });
  }

  playGentleNudge() {
    this.tone({ freq: 440, endFreq: 523.25, type: 'sine', duration: 0.14, gain: 0.12 });
  }

  // Play the best sound for any item — real MP3 recording first, crisp synth fallback otherwise
  playItemSound(soundId, { onEnd = null } = {}) {
    if (this.muted) {
      if (onEnd) setTimeout(onEnd, 120);
      return;
    }
    this.ensureContext();

    // Map logical item IDs to recorded SFX keys where helpful
    const sfxMap = {
      closet: 'closet_open',
      wardrobe: 'closet_open',
      cabinet: 'closet_open',
      fridge: 'fridge_open',
      dishwasher: 'dishwasher_open',
    };
    const resolvedKey = sfxMap[soundId] || soundId;

    if (this.hasRealSfx(resolvedKey)) {
      this.playRealSfx(resolvedKey, { onEnd });
      return;
    }

    // Playful Web Audio sound effects for non-MP3 household props
    switch (soundId) {
      case 'lamp':
        this.noise({ start: 0, duration: 0.03, filterFreq: 2400, gain: 0.18 });
        this.tone({ freq: 523.25, type: 'sine', start: 0.04, duration: 0.3, gain: 0.15 });
        this.tone({ freq: 659.25, type: 'sine', start: 0.08, duration: 0.3, gain: 0.15 });
        this.tone({ freq: 783.99, type: 'sine', start: 0.12, duration: 0.32, gain: 0.15 });
        break;
      case 'ball':
        this.tone({ freq: 190, endFreq: 520, type: 'sine', start: 0, duration: 0.18, gain: 0.25 });
        this.tone({ freq: 220, endFreq: 460, type: 'sine', start: 0.2, duration: 0.14, gain: 0.18 });
        break;
      case 'book':
        this.noise({ start: 0, duration: 0.14, filterFreq: 1900, q: 1.2, gain: 0.12 });
        this.tone({ freq: 659.25, type: 'triangle', start: 0.08, duration: 0.2, gain: 0.16 });
        this.tone({ freq: 880, type: 'triangle', start: 0.16, duration: 0.25, gain: 0.16 });
        break;
      case 'clock':
        this.tone({ freq: 900, endFreq: 700, type: 'triangle', start: 0, duration: 0.04, gain: 0.2 });
        this.tone({ freq: 680, endFreq: 520, type: 'triangle', start: 0.16, duration: 0.04, gain: 0.2 });
        this.tone({ freq: 1046.5, type: 'sine', start: 0.31, duration: 0.26, gain: 0.18 });
        break;
      case 'chair':
        this.noise({ start: 0, duration: 0.11, filterFreq: 500, gain: 0.12 });
        this.tone({ freq: 260, endFreq: 340, type: 'sine', start: 0.02, duration: 0.16, gain: 0.2 });
        break;
      case 'phone':
        [0, 0.06, 0.12, 0.26, 0.32, 0.38].forEach((t, i) => {
          this.tone({
            freq: i % 2 === 0 ? 880 : 1046.5,
            type: 'sine',
            start: t,
            duration: 0.055,
            gain: 0.17,
          });
        });
        break;
      case 'bed':
        [523.25, 659.25, 783.99, 659.25].forEach((f, i) => {
          this.tone({ freq: f, type: 'sine', start: i * 0.09, duration: 0.22, gain: 0.15 });
        });
        break;
      case 'table':
        this.tone({ freq: 293.66, endFreq: 240, type: 'triangle', start: 0, duration: 0.09, gain: 0.26 });
        this.tone({ freq: 349.23, endFreq: 290, type: 'triangle', start: 0.13, duration: 0.1, gain: 0.26 });
        break;
      case 'cup':
        this.tone({ freq: 420, endFreq: 780, type: 'sine', start: 0, duration: 0.08, gain: 0.2 });
        this.tone({ freq: 520, endFreq: 960, type: 'sine', start: 0.11, duration: 0.09, gain: 0.2 });
        this.tone({ freq: 620, endFreq: 1120, type: 'sine', start: 0.22, duration: 0.09, gain: 0.18 });
        break;
      case 'spoon':
        this.tone({ freq: 1318.5, type: 'sine', start: 0, duration: 0.22, gain: 0.18 });
        this.tone({ freq: 1567.98, type: 'sine', start: 0.14, duration: 0.26, gain: 0.18 });
        break;
      case 'shoe':
        this.tone({ freq: 250, endFreq: 180, type: 'triangle', start: 0, duration: 0.06, gain: 0.22 });
        this.tone({ freq: 300, endFreq: 210, type: 'triangle', start: 0.14, duration: 0.06, gain: 0.22 });
        this.tone({ freq: 350, endFreq: 250, type: 'triangle', start: 0.28, duration: 0.08, gain: 0.22 });
        break;
      default:
        this.playPop();
    }

    if (onEnd) {
      setTimeout(onEnd, 260);
    }
  }
}

window.JW = window.JW || {};
window.JW.soundEngine = new SoundEngine();
