/**
 * Client-side state & progress store.
 * Stores only non-sensitive learning progress (XP, streaks, completed lessons, preferences)
 * in localStorage with strict schema validation and safe JSON import/export.
 * (No authentication tokens or PII are stored.)
 */

const STORAGE_KEY = 'salom_shalom_state_v1';

export const COURSES = {
  'uz-from-he': { id: 'uz-from-he', uiLang: 'he', targetLang: 'uz', dir: 'rtl' },
  'uz-from-en': { id: 'uz-from-en', uiLang: 'en', targetLang: 'uz', dir: 'ltr' },
  'he-from-uz': { id: 'he-from-uz', uiLang: 'uz', targetLang: 'he', dir: 'ltr' }
};

function defaultTrackProgress() {
  return {
    xp: 0,
    todayXp: 0,
    todayDate: todayIso(),
    streak: 0,
    lastActiveDate: null,
    completedLessons: {}, // lessonId -> { bestAccuracy, completions, lastAt }
    masteredLetters: {},  // letterId -> count
    weakWords: {}         // lexiconId -> missCount
  };
}

function defaultState() {
  return {
    version: 1,
    activeCourse: 'uz-from-he',
    uzbekScript: 'latin',     // 'latin' | 'cyrillic'
    niqqudMode: 'auto',       // 'auto' | 'on' | 'off'
    hebrewTraceStyle: 'print',// 'print' | 'cursive'
    sfxEnabled: true,
    unlockAll: false,
    dailyGoalXp: 40,
    tracks: {
      'uz-from-he': defaultTrackProgress(),
      'uz-from-en': defaultTrackProgress(),
      'he-from-uz': defaultTrackProgress()
    }
  };
}

function todayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function yesterdayIso() {
  const d = new Date(Date.now() - 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function sanitizeTrack(raw) {
  const base = defaultTrackProgress();
  if (!raw || typeof raw !== 'object') return base;
  base.xp = Number.isFinite(raw.xp) && raw.xp >= 0 ? Math.floor(raw.xp) : 0;
  base.streak = Number.isFinite(raw.streak) && raw.streak >= 0 ? Math.floor(raw.streak) : 0;
  base.lastActiveDate = typeof raw.lastActiveDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastActiveDate)
    ? raw.lastActiveDate
    : null;
  const today = todayIso();
  base.todayDate = today;
  base.todayXp = raw.todayDate === today && Number.isFinite(raw.todayXp) && raw.todayXp >= 0
    ? Math.floor(raw.todayXp)
    : 0;

  if (raw.completedLessons && typeof raw.completedLessons === 'object') {
    for (const [k, v] of Object.entries(raw.completedLessons)) {
      if (typeof k === 'string' && k.length < 80 && v && typeof v === 'object') {
        base.completedLessons[k] = {
          bestAccuracy: Math.min(100, Math.max(0, Number(v.bestAccuracy) || 0)),
          completions: Math.max(1, Math.floor(Number(v.completions) || 1)),
          lastAt: Number(v.lastAt) || Date.now()
        };
      }
    }
  }
  if (raw.masteredLetters && typeof raw.masteredLetters === 'object') {
    for (const [k, v] of Object.entries(raw.masteredLetters)) {
      if (typeof k === 'string' && k.length < 32 && Number.isFinite(v) && v >= 0) {
        base.masteredLetters[k] = Math.min(10, Math.floor(v));
      }
    }
  }
  if (raw.weakWords && typeof raw.weakWords === 'object') {
    for (const [k, v] of Object.entries(raw.weakWords)) {
      if (typeof k === 'string' && k.length < 64 && Number.isFinite(v) && v > 0) {
        base.weakWords[k] = Math.min(20, Math.floor(v));
      }
    }
  }
  return base;
}

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  if (raw.activeCourse && COURSES[raw.activeCourse]) base.activeCourse = raw.activeCourse;
  if (raw.uzbekScript === 'latin' || raw.uzbekScript === 'cyrillic') base.uzbekScript = raw.uzbekScript;
  if (raw.niqqudMode === 'auto' || raw.niqqudMode === 'on' || raw.niqqudMode === 'off') base.niqqudMode = raw.niqqudMode;
  if (raw.hebrewTraceStyle === 'print' || raw.hebrewTraceStyle === 'cursive') base.hebrewTraceStyle = raw.hebrewTraceStyle;
  if (typeof raw.sfxEnabled === 'boolean') base.sfxEnabled = raw.sfxEnabled;
  if (typeof raw.unlockAll === 'boolean') base.unlockAll = raw.unlockAll;
  if (Number.isFinite(raw.dailyGoalXp) && raw.dailyGoalXp >= 10 && raw.dailyGoalXp <= 200) {
    base.dailyGoalXp = Math.floor(raw.dailyGoalXp);
  }
  if (raw.tracks && typeof raw.tracks === 'object') {
    for (const id of Object.keys(COURSES)) {
      base.tracks[id] = sanitizeTrack(raw.tracks[id]);
    }
  }
  return base;
}

class Store {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors gracefully
    }
    for (const fn of this.listeners) fn(this.state);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getCourseMeta() {
    return COURSES[this.state.activeCourse] || COURSES['uz-from-he'];
  }

  getTrack() {
    const id = this.state.activeCourse;
    const track = this.state.tracks[id];
    const today = todayIso();
    if (track.todayDate !== today) {
      track.todayDate = today;
      track.todayXp = 0;
    }
    return track;
  }

  setSetting(key, value) {
    const allowed = new Set(['activeCourse', 'uzbekScript', 'niqqudMode', 'hebrewTraceStyle', 'sfxEnabled', 'unlockAll', 'dailyGoalXp']);
    if (!allowed.has(key)) return;
    this.state[key] = value;
    this.state = sanitizeState(this.state);
    this.save();
  }

  recordLessonComplete(lessonId, xpGain, accuracy, practicedLetters = [], missedWordIds = [], nailedWordIds = []) {
    const track = this.getTrack();
    const today = todayIso();
    const yest = yesterdayIso();

    track.xp += xpGain;
    track.todayXp += xpGain;
    track.todayDate = today;

    if (track.lastActiveDate === today) {
      if (track.streak === 0) track.streak = 1;
    } else if (track.lastActiveDate === yest) {
      track.streak += 1;
    } else {
      track.streak = 1;
    }
    track.lastActiveDate = today;

    if (lessonId) {
      const prev = track.completedLessons[lessonId];
      track.completedLessons[lessonId] = {
        bestAccuracy: Math.max(prev ? prev.bestAccuracy : 0, accuracy),
        completions: (prev ? prev.completions : 0) + 1,
        lastAt: Date.now()
      };
    }

    for (const letterId of practicedLetters) {
      track.masteredLetters[letterId] = Math.min(5, (track.masteredLetters[letterId] || 0) + 1);
    }

    for (const wId of missedWordIds) {
      track.weakWords[wId] = Math.min(10, (track.weakWords[wId] || 0) + 1);
    }
    for (const wId of nailedWordIds) {
      if (track.weakWords[wId]) {
        track.weakWords[wId] -= 1;
        if (track.weakWords[wId] <= 0) delete track.weakWords[wId];
      }
    }

    this.save();
  }

  markLetterTraced(letterId) {
    const track = this.getTrack();
    track.masteredLetters[letterId] = Math.min(5, (track.masteredLetters[letterId] || 0) + 1);
    track.xp += 3;
    track.todayXp += 3;
    this.save();
  }

  resetCurrentCourse() {
    this.state.tracks[this.state.activeCourse] = defaultTrackProgress();
    this.save();
  }

  exportJson() {
    return JSON.stringify(this.state, null, 2);
  }

  importJson(rawText) {
    if (typeof rawText !== 'string' || rawText.length > 250000) return false;
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return false;
      this.state = sanitizeState(parsed);
      this.save();
      return true;
    } catch {
      return false;
    }
  }
}

export const store = new Store();
