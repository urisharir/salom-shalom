/**
 * Audio playback engine:
 * 1. Plays pre-generated static neural TTS MP3 clips from ./assets/audio/<lang>/<id>.mp3
 *    with normal (1.0x) and slow (0.72x) playback speed.
 * 2. Falls back cleanly to browser Web Speech API (speechSynthesis) if an MP3 is unavailable.
 * 3. Synthesizes pleasant Duolingo-style micro-SFX via Web Audio API (zero external files).
 */
import { store } from './state.js';

const SAFE_ID_RE = /^[a-z0-9_]+$/;
const AUDIO_VERSION = '5';
const M4A_CLIPS = new Set(['he/he_lamed', 'he/w_non', 'he/w_husband']);
let currentAudio = null;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopCurrentAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

/**
 * Plays a curriculum audio clip by lang ('uz' | 'he') and safe item id.
 * Returns a Promise that resolves when playback ends.
 */
export function playClip(lang, id, { slow = false, fallbackText = '' } = {}) {
  stopCurrentAudio();
  const safeLang = lang === 'he' ? 'he' : 'uz';
  if (!SAFE_ID_RE.test(String(id || ''))) {
    return speakFallback(fallbackText, safeLang, slow);
  }

  const ext = M4A_CLIPS.has(`${safeLang}/${id}`) ? 'm4a' : 'mp3';
  const url = `./assets/audio/${safeLang}/${id}.${ext}?v=${AUDIO_VERSION}`;
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.playbackRate = slow ? 0.72 : 1.0;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    currentAudio = audio;

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };

    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', () => {
      if (settled) return;
      settled = true;
      if (currentAudio === audio) currentAudio = null;
      speakFallback(fallbackText, safeLang, slow).then(resolve);
    }, { once: true });

    audio.src = url;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (settled) return;
        settled = true;
        if (currentAudio === audio) currentAudio = null;
        speakFallback(fallbackText, safeLang, slow).then(resolve);
      });
    }
  });
}

function speakFallback(text, lang, slow) {
  return new Promise((resolve) => {
    if (!text || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'he' ? 'he-IL' : 'uz-UZ';
      utter.rate = slow ? 0.68 : 0.95;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}

/**
 * Lightweight synthesized UI sound effects (marimba-like tones).
 */
export const sfx = {
  tap() {
    playTone(540, 0.045, 'sine', 0.07);
  },
  strokeOk() {
    playTone(620, 0.08, 'triangle', 0.11);
  },
  correct() {
    playChord([523.25, 659.25, 783.99], 0.11, 0.07);
  },
  wrong() {
    playTone(230, 0.14, 'sawtooth', 0.07);
    setTimeout(() => playTone(185, 0.18, 'sawtooth', 0.06), 110);
  },
  complete() {
    playChord([523.25, 659.25, 783.99, 1046.5], 0.16, 0.09);
  }
};

function playTone(freq, duration, type = 'sine', volume = 0.09) {
  if (!store.state.sfxEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // ignore Web Audio autoplay restrictions before user gesture
  }
}

function playChord(freqs, noteDur, stepSec) {
  if (!store.state.sfxEnabled) return;
  freqs.forEach((f, idx) => {
    setTimeout(() => playTone(f, noteDur, 'triangle', 0.1), idx * stepSec * 1000);
  });
}
