// Bilingual Speech (English & Hebrew) + Web Audio Sound Effects Engine
// Designed for 18-month-old toddler response speed (zero external audio latency)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.silentCapture = false;
    this.lang = 'en'; // 'en' | 'he'
    this.voices = [];
    this.speechTimer = null;
    this.nativeEndCallback = null;
    this.voicePlayer = new Audio();
    this.voicePlayer.preload = 'auto';
    this.sequenceQueue = [];
    this.sequenceEndCallback = null;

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
      this.cancelSpeech();
    }
  }

  hasNativeMacSpeech() {
    return Boolean(
      window.webkit &&
        window.webkit.messageHandlers &&
        window.webkit.messageHandlers.nativeSpeech
    );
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

  // Play pre-recorded studio neural human MP3 clip(s)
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

  pickVoice(lang) {
    if (!this.voices.length && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    if (lang === 'he') {
      return (
        this.voices.find((v) => v.name.includes('Carmit')) ||
        this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('he')) ||
        this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('iw')) ||
        null
      );
    }
    const preferredEn = ['Samantha', 'Ava', 'Karen', 'Moira', 'Tessa', 'Google US English'];
    for (const name of preferredEn) {
      const match = this.voices.find((v) => v.name.includes(name));
      if (match) return match;
    }
    return (
      this.voices.find((v) => v.lang === 'en-US' && v.localService) ||
      this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  speak(text, { delay = 0, rate = 0.86, pitch = 1.08, langOverride = null, onEnd = null } = {}) {
    if (this.muted || !text) {
      if (onEnd) setTimeout(onEnd, 300);
      return;
    }

    this.cancelSpeech();

    const run = () => {
      const targetLang = langOverride || this.lang;
      const langCode = targetLang === 'he' ? 'he-IL' : 'en-US';

      if (this.hasNativeMacSpeech()) {
        this.nativeEndCallback = onEnd;
        window.webkit.messageHandlers.nativeSpeech.postMessage({
          action: 'speak',
          text,
          lang: langCode,
          rate,
          pitch,
        });
        return;
      }

      if (!('speechSynthesis' in window)) {
        if (onEnd) setTimeout(onEnd, 300);
        return;
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode;
      const voice = this.pickVoice(targetLang);
      if (voice) utter.voice = voice;
      utter.rate = targetLang === 'he' ? Math.min(rate + 0.04, 0.95) : rate;
      utter.pitch = pitch;
      utter.volume = 1.0;
      if (onEnd) {
        utter.onend = onEnd;
        utter.onerror = onEnd;
      }
      window.speechSynthesis.speak(utter);
    };

    if (delay > 0) {
      this.speechTimer = setTimeout(run, delay);
    } else {
      run();
    }
  }

  // Core oscillator helper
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

  // Soft filtered noise burst helper (great for pages, splashes, steps, barks)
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
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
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

  playGentleNudge() {
    this.tone({ freq: 440, endFreq: 523.25, type: 'sine', duration: 0.14, gain: 0.12 });
  }

  // Expressive playful sound effect per animal & home object
  playItemSound(soundId) {
    if (this.muted) return;
    this.ensureContext();

    switch (soundId) {
      // --- FARM ANIMALS ---
      case 'dog': // Friendly double bark "arf! arf!"
        this.tone({ freq: 320, endFreq: 170, type: 'triangle', start: 0, duration: 0.12, gain: 0.26 });
        this.noise({ start: 0, duration: 0.08, filterFreq: 750, gain: 0.1 });
        this.tone({ freq: 350, endFreq: 180, type: 'triangle', start: 0.17, duration: 0.14, gain: 0.26 });
        this.noise({ start: 0.17, duration: 0.08, filterFreq: 820, gain: 0.1 });
        break;

      case 'cat': // Sweet "meee-ow~"
        this.tone({ freq: 620, endFreq: 860, type: 'triangle', start: 0, duration: 0.18, gain: 0.2 });
        this.tone({ freq: 860, endFreq: 480, type: 'triangle', start: 0.16, duration: 0.26, gain: 0.2 });
        break;

      case 'cow': // Warm low "mooooo"
        this.tone({ freq: 155, endFreq: 135, type: 'sawtooth', start: 0, duration: 0.52, gain: 0.12, attack: 0.06 });
        this.tone({ freq: 310, endFreq: 270, type: 'sine', start: 0, duration: 0.52, gain: 0.14, attack: 0.06 });
        break;

      case 'duck': // Quack-quack!
        this.tone({ freq: 420, endFreq: 300, type: 'sawtooth', start: 0, duration: 0.11, gain: 0.14 });
        this.tone({ freq: 440, endFreq: 310, type: 'sawtooth', start: 0.15, duration: 0.12, gain: 0.14 });
        break;

      case 'sheep': // Gentle bleat "ba-a-a"
        [0, 0.09, 0.18, 0.27].forEach((t, i) => {
          this.tone({
            freq: i % 2 === 0 ? 370 : 340,
            type: 'triangle',
            start: t,
            duration: 0.1,
            gain: 0.16,
          });
        });
        break;

      case 'chicken': // Cluck-cluck-bok!
        this.tone({ freq: 520, endFreq: 420, type: 'triangle', start: 0, duration: 0.07, gain: 0.18 });
        this.tone({ freq: 540, endFreq: 430, type: 'triangle', start: 0.1, duration: 0.07, gain: 0.18 });
        this.tone({ freq: 680, endFreq: 490, type: 'triangle', start: 0.21, duration: 0.13, gain: 0.22 });
        break;

      // --- SAFARI ANIMALS ---
      case 'lion': // Friendly warm cub-roar
        this.tone({ freq: 210, endFreq: 110, type: 'sawtooth', start: 0, duration: 0.45, gain: 0.14, attack: 0.05 });
        this.noise({ start: 0.02, duration: 0.38, filterFreq: 320, q: 1.4, gain: 0.14 });
        break;

      case 'elephant': // Playful trumpet!
        this.tone({ freq: 340, endFreq: 690, type: 'sawtooth', start: 0, duration: 0.22, gain: 0.14 });
        this.tone({ freq: 690, endFreq: 540, type: 'sawtooth', start: 0.2, duration: 0.24, gain: 0.14 });
        break;

      case 'monkey': // Bubbly oo-oo-ah-ah!
        [480, 560, 660, 740].forEach((f, i) => {
          this.tone({ freq: f, endFreq: f * 1.15, type: 'sine', start: i * 0.09, duration: 0.08, gain: 0.2 });
        });
        break;

      case 'giraffe': // Gentle leafy crunch + tall chime
        this.noise({ start: 0, duration: 0.12, filterFreq: 1800, gain: 0.1 });
        this.tone({ freq: 587, endFreq: 880, type: 'sine', start: 0.05, duration: 0.25, gain: 0.18 });
        break;

      case 'bird': // Tweet-tweet whistle!
        this.tone({ freq: 1150, endFreq: 1650, type: 'sine', start: 0, duration: 0.1, gain: 0.18 });
        this.tone({ freq: 1300, endFreq: 1850, type: 'sine', start: 0.13, duration: 0.12, gain: 0.18 });
        break;

      case 'frog': // Ribbit-ribbit!
        this.tone({ freq: 210, endFreq: 390, type: 'sawtooth', start: 0, duration: 0.09, gain: 0.14 });
        this.tone({ freq: 230, endFreq: 430, type: 'sawtooth', start: 0.14, duration: 0.11, gain: 0.14 });
        break;

      // --- LIVING ROOM OBJECTS ---
      case 'lamp': // Click + warm glow chord
        this.noise({ start: 0, duration: 0.03, filterFreq: 2400, gain: 0.18 });
        this.tone({ freq: 523.25, type: 'sine', start: 0.04, duration: 0.3, gain: 0.15 });
        this.tone({ freq: 659.25, type: 'sine', start: 0.08, duration: 0.3, gain: 0.15 });
        this.tone({ freq: 783.99, type: 'sine', start: 0.12, duration: 0.32, gain: 0.15 });
        break;

      case 'ball': // Bouncy boing-boing!
        this.tone({ freq: 190, endFreq: 520, type: 'sine', start: 0, duration: 0.18, gain: 0.25 });
        this.tone({ freq: 220, endFreq: 460, type: 'sine', start: 0.2, duration: 0.14, gain: 0.18 });
        break;

      case 'book': // Page flip + magical chime
        this.noise({ start: 0, duration: 0.14, filterFreq: 1900, q: 1.2, gain: 0.12 });
        this.tone({ freq: 659.25, type: 'triangle', start: 0.08, duration: 0.2, gain: 0.16 });
        this.tone({ freq: 880, type: 'triangle', start: 0.16, duration: 0.25, gain: 0.16 });
        break;

      case 'clock': // Tick-tock-ding!
        this.tone({ freq: 900, endFreq: 700, type: 'triangle', start: 0, duration: 0.04, gain: 0.2 });
        this.tone({ freq: 680, endFreq: 520, type: 'triangle', start: 0.16, duration: 0.04, gain: 0.2 });
        this.tone({ freq: 1046.5, type: 'sine', start: 0.31, duration: 0.26, gain: 0.18 });
        break;

      case 'chair': // Cozy cushion bounce
        this.noise({ start: 0, duration: 0.11, filterFreq: 500, gain: 0.12 });
        this.tone({ freq: 260, endFreq: 340, type: 'sine', start: 0.02, duration: 0.16, gain: 0.2 });
        break;

      case 'phone': // Cheerful retro ring-ring!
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

      // --- BEDROOM & KITCHEN OBJECTS ---
      case 'bed': // Sweet dreamy twinkle
        [523.25, 659.25, 783.99, 659.25].forEach((f, i) => {
          this.tone({ freq: f, type: 'sine', start: i * 0.09, duration: 0.22, gain: 0.15 });
        });
        break;

      case 'table': // Wooden marimba knock-knock
        this.tone({ freq: 293.66, endFreq: 240, type: 'triangle', start: 0, duration: 0.09, gain: 0.26 });
        this.tone({ freq: 349.23, endFreq: 290, type: 'triangle', start: 0.13, duration: 0.1, gain: 0.26 });
        break;

      case 'cup': // Water bubble droplets bloop-bloop!
        this.tone({ freq: 420, endFreq: 780, type: 'sine', start: 0, duration: 0.08, gain: 0.2 });
        this.tone({ freq: 520, endFreq: 960, type: 'sine', start: 0.11, duration: 0.09, gain: 0.2 });
        this.tone({ freq: 620, endFreq: 1120, type: 'sine', start: 0.22, duration: 0.09, gain: 0.18 });
        break;

      case 'spoon': // Bright ting-ting against bowl
        this.tone({ freq: 1318.5, type: 'sine', start: 0, duration: 0.22, gain: 0.18 });
        this.tone({ freq: 1567.98, type: 'sine', start: 0.14, duration: 0.26, gain: 0.18 });
        break;

      case 'door': // Knock-knock + friendly open chime
        this.tone({ freq: 210, endFreq: 160, type: 'triangle', start: 0, duration: 0.07, gain: 0.26 });
        this.tone({ freq: 220, endFreq: 170, type: 'triangle', start: 0.11, duration: 0.07, gain: 0.26 });
        this.tone({ freq: 440, endFreq: 660, type: 'sine', start: 0.24, duration: 0.22, gain: 0.18 });
        break;

      case 'shoe': // Playful tap-tap footsteps
        this.tone({ freq: 250, endFreq: 180, type: 'triangle', start: 0, duration: 0.06, gain: 0.22 });
        this.tone({ freq: 300, endFreq: 210, type: 'triangle', start: 0.14, duration: 0.06, gain: 0.22 });
        this.tone({ freq: 350, endFreq: 250, type: 'triangle', start: 0.28, duration: 0.08, gain: 0.22 });
        break;

      default:
        this.playPop();
    }
  }
}

window.JW = window.JW || {};
window.JW.soundEngine = new SoundEngine();
