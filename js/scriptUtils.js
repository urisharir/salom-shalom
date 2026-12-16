/**
 * Script formatting utilities for Uzbek (Latin/Cyrillic) & Hebrew (Niqqud fade-out),
 * plus fuzzy pronunciation matching for speaking exercises.
 */

// Unicode range for Hebrew cantillation & niqqud vowel marks
const HEBREW_NIQQUD_RE = /[\u0591-\u05C7]/g;

/**
 * Strips Hebrew niqqud marks from a string.
 */
export function stripNiqqud(text) {
  return String(text || '').replace(HEBREW_NIQQUD_RE, '');
}

/**
 * Returns the appropriate Hebrew text form based on the user's niqqudMode setting
 * and optional unit progression index (0-based).
 * - 'on': always show full niqqud (voweled)
 * - 'off': show unvoweled everyday Israeli Hebrew (plain)
 * - 'auto': show full niqqud in Units 1–3 (index <= 2), fade to plain in Units 4+ (with tap-to-peek!)
 */
export function formatHebrew(heObj, niqqudMode = 'auto', unitIndex = 0, forceReveal = false) {
  if (!heObj) return '';
  if (typeof heObj === 'string') {
    if (forceReveal || niqqudMode === 'on' || (niqqudMode === 'auto' && unitIndex <= 2)) {
      return heObj;
    }
    return stripNiqqud(heObj);
  }
  const showVowels = forceReveal || niqqudMode === 'on' || (niqqudMode === 'auto' && unitIndex <= 2);
  return showVowels ? (heObj.voweled || heObj.plain) : (heObj.plain || stripNiqqud(heObj.voweled));
}

/**
 * Whether a Hebrew item is currently hiding its niqqud and can offer a "Show vowels" peek button.
 */
export function isNiqqudHidden(heObj, niqqudMode = 'auto', unitIndex = 0) {
  if (!heObj || typeof heObj === 'string') return false;
  if (!heObj.voweled || heObj.voweled === heObj.plain) return false;
  if (niqqudMode === 'on') return false;
  if (niqqudMode === 'off') return true;
  return unitIndex > 2;
}

/**
 * Returns Uzbek text in either Latin or Cyrillic script.
 * Prefers explicitly authored { lat, cyr } pairs for 100% authentic orthography,
 * falling back to rule-based Uzbek Latin -> Cyrillic transliteration when given a string.
 */
export function formatUzbek(uzObj, script = 'latin') {
  if (!uzObj) return '';
  if (typeof uzObj === 'string') {
    return script === 'cyrillic' ? latinToCyrillicUz(uzObj) : uzObj;
  }
  if (script === 'cyrillic') {
    return uzObj.cyr || latinToCyrillicUz(uzObj.lat || '');
  }
  return uzObj.lat || '';
}

/**
 * Accurate fallback converter for Uzbek Latin -> Uzbek Cyrillic.
 */
export function latinToCyrillicUz(input) {
  let s = String(input || '')
    .replace(/O['’`ʻ]/g, 'Ў')
    .replace(/o['’`ʻ]/g, 'ў')
    .replace(/G['’`ʻ]/g, 'Ғ')
    .replace(/g['’`ʻ]/g, 'ғ')
    .replace(/Sh/g, 'Ш').replace(/SH/g, 'Ш').replace(/sh/g, 'ш')
    .replace(/Ch/g, 'Ч').replace(/CH/g, 'Ч').replace(/ch/g, 'ч')
    .replace(/Ng/g, 'Нг').replace(/NG/g, 'НГ').replace(/ng/g, 'нг')
    .replace(/Ya/g, 'Я').replace(/ya/g, 'я')
    .replace(/Yo/g, 'Ё').replace(/yo/g, 'ё')
    .replace(/Yu/g, 'Ю').replace(/yu/g, 'ю')
    .replace(/Ye/g, 'Е').replace(/ye/g, 'е')
    .replace(/(^|[\s(])E/g, '$1Э')
    .replace(/(^|[\s(])e/g, '$1э')
    .replace(/['’ʼ]/g, 'ъ');

  const map = {
    A: 'А', a: 'а', B: 'Б', b: 'б', D: 'Д', d: 'д', E: 'Е', e: 'е',
    F: 'Ф', f: 'ф', G: 'Г', g: 'г', H: 'Ҳ', h: 'ҳ', I: 'И', i: 'и',
    J: 'Ж', j: 'ж', K: 'К', k: 'к', L: 'Л', l: 'л', M: 'М', m: 'м',
    N: 'Н', n: 'н', O: 'О', o: 'о', P: 'П', p: 'п', Q: 'Қ', q: 'қ',
    R: 'Р', r: 'р', S: 'С', s: 'с', T: 'Т', t: 'т', U: 'У', u: 'у',
    V: 'В', v: 'в', X: 'Х', x: 'х', Y: 'Й', y: 'й', Z: 'З', z: 'з'
  };
  return s.replace(/[A-Za-z]/g, (ch) => map[ch] || ch);
}

/**
 * Normalizes strings for forgiving speech-recognition and answer comparison
 * (removes punctuation, Hebrew niqqud, apostrophe variants, and collapses whitespace).
 */
export function normalizeForCompare(text, lang) {
  let s = String(text || '').trim().toLowerCase();
  if (lang === 'he') {
    s = stripNiqqud(s).replace(/["״'׳.,!?;:()\-–—]/g, '');
  } else {
    // Normalize Uzbek Latin & Cyrillic apostrophes and punctuation
    s = s
      .replace(/[ʻʼ’'`]/g, "'")
      .replace(/[.,!?;:()\-–—?]/g, '');
  }
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Computes Levenshtein similarity score between 0 and 1.
 */
export function similarityScore(a, b) {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return 1 - dp[m][n] / Math.max(m, n);
}

/**
 * Matches spoken transcript against one or more accepted forms (e.g. Latin or Cyrillic Uzbek,
 * or voweled/plain Hebrew) and returns { passed, score }.
 */
export function matchSpeech(transcript, candidates, lang) {
  const normSpoken = normalizeForCompare(transcript, lang);
  if (!normSpoken) return { passed: false, score: 0 };
  let best = 0;
  for (const cand of candidates) {
    const normCand = normalizeForCompare(cand, lang);
    if (!normCand) continue;
    const score = similarityScore(normSpoken, normCand);
    if (score > best) best = score;
    // Also credit if spoken text cleanly contains the short target word
    if (normSpoken.includes(normCand) && normCand.length >= 2) {
      best = Math.max(best, 0.92);
    }
  }
  return { passed: best >= 0.65, score: best };
}
