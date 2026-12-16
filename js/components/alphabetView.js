/**
 * Interactive Alphabet Lab:
 * - Complete progressive letter grid (Stages 1–4) for active target language
 * - Tap any letter to hear native audio + open interactive Letter Tracing Modal
 *   (supports Print/Cursive for Hebrew & Latin/Cyrillic for Uzbek!)
 * - Includes the Hebrew Niqqud vowel chart when learning Hebrew!
 */
import { el, langSpan } from '../dom.js';
import { Icons } from './icons.js';
import { createLetterTracer } from './tracer.js';
import { UZBEK_ALPHABET, UZBEK_STAGES } from '../data/alphabetUz.js';
import { HEBREW_ALPHABET, HEBREW_STAGES, HEBREW_NIQQUD } from '../data/alphabetHe.js';
import { LEXICON_MAP } from '../data/lexicon.js';
import { playClip, sfx } from '../audio.js';
import { formatHebrew, formatUzbek } from '../scriptUtils.js';
import { t, localize } from '../i18n.js';
import { store } from '../state.js';

export function renderAlphabetView({ openModal }) {
  const courseMeta = store.getCourseMeta();
  const { uiLang, targetLang } = courseMeta;
  const uzScript = store.state.uzbekScript;
  const track = store.getTrack();

  const root = el('div', { className: 'alphabet-view' });

  root.appendChild(el('div', { className: 'page-header' },
    el('div', null,
      el('h1', null, targetLang === 'he' ? t('alphabetTitleHe', uiLang, uzScript) : t('alphabetTitleUz', uiLang, uzScript)),
      el('p', { className: 'page-subtitle' },
        targetLang === 'he' ? t('alphabetSubHe', uiLang, uzScript) : t('alphabetSubUz', uiLang, uzScript)
      )
    ),
    targetLang === 'uz'
      ? el('div', { className: 'segmented' },
          el('button', {
            type: 'button',
            className: `segmented-btn ${uzScript === 'latin' ? 'active' : ''}`,
            onClick: () => { sfx.tap(); store.setSetting('uzbekScript', 'latin'); }
          }, t('latin', uiLang, uzScript)),
          el('button', {
            type: 'button',
            className: `segmented-btn ${uzScript === 'cyrillic' ? 'active' : ''}`,
            onClick: () => { sfx.tap(); store.setSetting('uzbekScript', 'cyrillic'); }
          }, t('cyrillic', uiLang, uzScript))
        )
      : el('div', { className: 'segmented' },
          el('button', {
            type: 'button',
            className: `segmented-btn ${store.state.hebrewTraceStyle === 'print' ? 'active' : ''}`,
            onClick: () => { sfx.tap(); store.setSetting('hebrewTraceStyle', 'print'); }
          }, t('printStyle', uiLang, uzScript)),
          el('button', {
            type: 'button',
            className: `segmented-btn ${store.state.hebrewTraceStyle === 'cursive' ? 'active' : ''}`,
            onClick: () => { sfx.tap(); store.setSetting('hebrewTraceStyle', 'cursive'); }
          }, t('cursiveStyle', uiLang, uzScript))
        )
  ));

  const stages = targetLang === 'he' ? HEBREW_STAGES : UZBEK_STAGES;
  const letters = targetLang === 'he' ? HEBREW_ALPHABET : UZBEK_ALPHABET;

  stages.forEach((st) => {
    const stageLetters = letters.filter((l) => l.stage === st.stage);
    root.appendChild(el('div', { className: 'stage-header' },
      el('div', null,
        el('h2', null, localize(st.title, uiLang, uzScript)),
        el('div', { className: 'page-subtitle', style: { fontSize: '0.82rem' } }, localize(st.subtitle, uiLang, uzScript))
      )
    ));

    const grid = el('div', { className: 'letter-grid' });
    stageLetters.forEach((letter) => {
      const mastery = track.masteredLetters[letter.id] || 0;
      const pct = Math.min(100, mastery * 25);
      const mainGlyph = targetLang === 'he'
        ? letter.glyph
        : (uzScript === 'cyrillic' ? letter.cyrCap : letter.latCap);
      const altText = targetLang === 'he'
        ? (letter.isFinal ? 'Sofit' : localize(letter.name, uiLang, uzScript))
        : (uzScript === 'cyrillic' ? letter.latCap : letter.cyrCap);
      const soundLabel = targetLang === 'he'
        ? (uiLang === 'uz' ? formatUzbek(letter.soundUz, uzScript) : letter.soundEn).split(' ')[0]
        : (uiLang === 'he' ? letter.soundHe : letter.soundEn).split(' ')[0];

      grid.appendChild(el('button', {
        type: 'button',
        className: `letter-tile ${mastery >= 2 ? 'mastered' : ''}`,
        onClick: () => {
          playClip(targetLang, letter.id, { fallbackText: letter.ttsText || letter.sampleWord });
          openLetterPracticeModal(letter, targetLang, uiLang, uzScript, openModal);
        }
      },
        el('span', { className: 'letter-glyph' }, langSpan(mainGlyph, targetLang)),
        el('span', { className: 'letter-alt' }, altText),
        el('span', { className: 'letter-sound' }, soundLabel),
        el('div', { className: 'letter-mastery-bar' },
          el('div', { className: 'letter-mastery-fill', style: { width: `${pct}%` } })
        )
      ));
    });
    root.appendChild(grid);
  });

  // Hebrew Vowel Marks (Niqqud) section
  if (targetLang === 'he') {
    root.appendChild(el('div', { className: 'stage-header', style: { marginTop: '28px' } },
      el('div', null,
        el('h2', null, t('niqqudSectionTitle', uiLang, uzScript)),
        el('div', { className: 'page-subtitle', style: { fontSize: '0.84rem' } }, t('niqqudSectionSub', uiLang, uzScript))
      )
    ));
    const nGrid = el('div', { className: 'niqqud-grid' });
    HEBREW_NIQQUD.forEach((n) => {
      nGrid.appendChild(el('div', { className: 'niqqud-card' },
        el('div', { className: 'niqqud-sample' }, langSpan(n.sample, 'he')),
        el('div', null,
          el('div', { style: { fontWeight: 800, fontSize: '0.92rem' } }, localize(n.name, uiLang, uzScript)),
          el('div', { style: { fontSize: '0.78rem', color: '#52606D', marginTop: '2px' } }, n.example)
        )
      ));
    });
    root.appendChild(nGrid);
  }

  return root;
}

function openLetterPracticeModal(letter, targetLang, uiLang, uzScript, openModal) {
  const glyph = targetLang === 'he'
    ? letter.glyph
    : (uzScript === 'cyrillic' ? letter.cyr : letter.lat);
  const soundFull = targetLang === 'he'
    ? (uiLang === 'uz' ? formatUzbek(letter.soundUz, uzScript) : letter.soundEn)
    : (uiLang === 'he' ? letter.soundHe : letter.soundEn);
  const tipText = localize(letter.tip, uiLang, uzScript);
  const sampleItem = letter.sampleWordId ? LEXICON_MAP[letter.sampleWordId] : null;
  const sampleWordText = sampleItem
    ? (targetLang === 'he' ? formatHebrew(sampleItem.he, 'on', 0, true) : formatUzbek(sampleItem.uz, uzScript))
    : '';
  const sampleFallback = sampleItem
    ? (targetLang === 'he' ? sampleItem.he.plain : sampleItem.uz.lat)
    : '';

  const body = el('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
    el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' } },
      el('div', null,
        el('div', { style: { fontSize: '0.94rem', fontWeight: 700, color: '#1B5AB3' } }, soundFull),
        tipText ? el('p', { style: { margin: '6px 0 0', fontSize: '0.88rem', color: '#52606D', lineHeight: 1.45 } }, tipText) : null
      ),
      el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'btn btn-cobalt btn-sm',
          onClick: () => playClip(targetLang, letter.id, { fallbackText: letter.ttsText || letter.sampleWord })
        }, Icons.volume(16), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          style: { height: '38px' },
          onClick: () => playClip(targetLang, letter.id, { slow: true, fallbackText: letter.ttsText || letter.sampleWord })
        }, Icons.slow(16), t('slowAudio', uiLang, uzScript)),
        sampleItem ? el('button', {
          type: 'button', className: 'sample-word-btn',
          onClick: () => playClip(targetLang, sampleItem.id, { fallbackText: sampleFallback })
        },
          Icons.volume(14),
          el('span', { className: 'sample-word-label' }, `${t('inAWord', uiLang, uzScript)}:`),
          langSpan(sampleWordText, targetLang)
        ) : null
      )
    )
  );

  const tracer = createLetterTracer({
    letter,
    targetLang,
    uiLang,
    uzbekScript: uzScript,
    onComplete: () => {
      store.markLetterTraced(letter.id);
    }
  });
  body.appendChild(tracer.element);

  openModal({
    title: `${glyph} · ${t('practiceTraceBtn', uiLang, uzScript)}`,
    content: body,
    onClose: () => tracer.destroy()
  });
}
