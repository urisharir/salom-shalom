/**
 * Real-Life Israel Pocket Phrasebook + Tricky Words Spaced-Repetition Review:
 * - Searchable across Uzbek (Latin & Cyrillic), Hebrew (voweled & plain), phonetics, and English
 * - Filter by real-life scenario: Greetings, Numbers, Supermarket, Pharmacy, Post Office
 * - Tap 🔊 / 🐢 for instant audio, or "Show Big Card" to hold up your phone to a cashier/pharmacist/clerk!
 */
import { el, clear, langSpan } from '../dom.js';
import { Icons } from './icons.js';
import { LEXICON } from '../data/lexicon.js';
import { formatHebrew, formatUzbek } from '../scriptUtils.js';
import { playClip, sfx } from '../audio.js';
import { t } from '../i18n.js';
import { store } from '../state.js';

const CATEGORIES = [
  { id: 'all', key: 'allCategories' },
  { id: 'greetings', key: 'catGreetings' },
  { id: 'numbers', key: 'catNumbers' },
  { id: 'supermarket', key: 'catSupermarket' },
  { id: 'pharmacy', key: 'catPharmacy' },
  { id: 'post', key: 'catPost' },
  { id: 'time', key: 'catTime' },
  { id: 'transit', key: 'catTransit' },
  { id: 'food', key: 'catFood' },
  { id: 'home', key: 'catHome' },
  { id: 'family', key: 'catFamily' },
  { id: 'work', key: 'catWork' },
  { id: 'doctor', key: 'catDoctor' },
  { id: 'adjectives', key: 'catAdjectives' },
  { id: 'verbs', key: 'catVerbs' },
  { id: 'services', key: 'catServices' }
];

export function renderPhrasebookView({ openModal, onStartWeakReview }) {
  const courseMeta = store.getCourseMeta();
  const { uiLang, targetLang } = courseMeta;
  const uzScript = store.state.uzbekScript;
  const niqqudMode = store.state.niqqudMode;
  const track = store.getTrack();

  let activeCat = 'all';
  let query = '';

  const root = el('div', { className: 'phrasebook-view' });

  root.appendChild(el('div', { className: 'page-header' },
    el('div', null,
      el('h1', null, t('phrasebookTitle', uiLang, uzScript)),
      el('p', { className: 'page-subtitle' }, t('phrasebookSub', uiLang, uzScript))
    )
  ));

  // Weak words spaced-repetition card
  const weakIds = Object.keys(track.weakWords || {}).sort((a, b) => track.weakWords[b] - track.weakWords[a]);
  const reviewCard = el('div', { className: 'card', style: { marginBottom: '18px', background: weakIds.length ? '#FEF5E3' : '#FFFFFF' } },
    el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' } },
      el('div', null,
        el('div', { style: { fontWeight: 800, fontSize: '1rem' } },
          `${t('weakWordsTitle', uiLang, uzScript)}${weakIds.length ? ` (${weakIds.length})` : ''}`
        ),
        el('div', { className: 'setting-desc', style: { color: '#52606D' } },
          weakIds.length ? t('weakWordsSub', uiLang, uzScript) : t('weakWordsEmpty', uiLang, uzScript)
        )
      ),
      weakIds.length
        ? el('button', {
            type: 'button',
            className: 'btn btn-teal btn-sm',
            onClick: () => {
              sfx.tap();
              onStartWeakReview(weakIds);
            }
          }, Icons.replay(16), t('startWeakReview', uiLang, uzScript))
        : null
    )
  );
  root.appendChild(reviewCard);

  // Search box
  const searchInput = el('input', {
    type: 'search',
    className: 'search-bar',
    placeholder: t('searchPlaceholder', uiLang, uzScript),
    'aria-label': t('searchPlaceholder', uiLang, uzScript),
    onInput: (e) => {
      query = e.target.value.trim().toLowerCase();
      renderList();
    }
  });
  root.appendChild(searchInput);

  // Category filter chips
  const chipRow = el('div', { className: 'chip-row' });
  const listWrap = el('div', { className: 'phrase-list' });

  function renderChips() {
    clear(chipRow);
    CATEGORIES.forEach((cat) => {
      chipRow.appendChild(el('button', {
        type: 'button',
        className: `filter-chip ${activeCat === cat.id ? 'active' : ''}`,
        onClick: () => {
          sfx.tap();
          activeCat = cat.id;
          renderChips();
          renderList();
        }
      }, t(cat.key, uiLang, uzScript)));
    });
  }

  function renderList() {
    clear(listWrap);
    const filtered = LEXICON.filter((item) => {
      if (activeCat !== 'all' && item.category !== activeCat) return false;
      if (!query) return true;
      const haystack = [
        item.uz.lat, item.uz.cyr, item.uzPhon,
        item.he.plain, item.he.voweled, item.hePhon,
        item.en
      ].join(' ').toLowerCase();
      return haystack.includes(query);
    });

    if (!filtered.length) {
      listWrap.appendChild(el('div', { className: 'empty-state' }, '—'));
      return;
    }

    filtered.forEach((item) => {
      const targetStr = targetLang === 'he'
        ? formatHebrew(item.he, niqqudMode, 0, niqqudMode !== 'off')
        : formatUzbek(item.uz, uzScript);
      const nativeStr = uiLang === 'he'
        ? item.he.plain
        : uiLang === 'uz'
          ? formatUzbek(item.uz, uzScript)
          : `${item.en} · ${item.he.plain}`;
      const phonStr = targetLang === 'he' ? item.hePhon : item.uzPhon;

      listWrap.appendChild(el('div', { className: 'phrase-row' },
        el('div', { className: 'phrase-texts' },
          el('div', { className: 'phrase-target' }, langSpan(targetStr, targetLang)),
          el('div', { className: 'phrase-phonetic' }, phonStr),
          el('div', { className: 'phrase-native' }, nativeStr)
        ),
        el('div', { className: 'phrase-actions' },
          el('button', {
            type: 'button',
            className: 'icon-btn',
            title: t('listenAudio', uiLang, uzScript),
            'aria-label': t('listenAudio', uiLang, uzScript),
            onClick: () => playClip(targetLang, item.id, {
              fallbackText: targetLang === 'he' ? item.he.plain : item.uz.lat
            })
          }, Icons.volume(19)),
          el('button', {
            type: 'button',
            className: 'icon-btn',
            title: t('slowAudio', uiLang, uzScript),
            'aria-label': t('slowAudio', uiLang, uzScript),
            onClick: () => playClip(targetLang, item.id, {
              slow: true,
              fallbackText: targetLang === 'he' ? item.he.plain : item.uz.lat
            })
          }, Icons.slow(18)),
          el('button', {
            type: 'button',
            className: 'icon-btn',
            title: t('showCardBtn', uiLang, uzScript),
            'aria-label': t('showCardBtn', uiLang, uzScript),
            onClick: () => openBigShowCard(item, targetLang, uiLang, uzScript, openModal)
          }, Icons.expand(18))
        )
      ));
    });
  }

  root.appendChild(chipRow);
  root.appendChild(listWrap);
  renderChips();
  renderList();

  return root;
}

function openBigShowCard(item, targetLang, uiLang, uzScript, openModal) {
  const uzText = formatUzbek(item.uz, uzScript);
  const heText = item.he.voweled;
  const primaryLang = targetLang;
  const primaryStr = primaryLang === 'he' ? heText : uzText;
  const secondaryLang = primaryLang === 'he' ? 'uz' : 'he';
  const secondaryStr = secondaryLang === 'he' ? heText : uzText;

  const content = el('div', { className: 'show-card-huge' },
    el('div', { className: 'show-card-target' }, langSpan(primaryStr, primaryLang)),
    el('div', { className: 'intro-phonetic', style: { display: 'inline-block', margin: '12px 0' } },
      primaryLang === 'he' ? item.hePhon : item.uzPhon
    ),
    el('div', { style: { fontSize: '1.35rem', fontWeight: 700, color: '#52606D', marginTop: '6px' } },
      langSpan(secondaryStr, secondaryLang)
    ),
    el('div', { style: { fontSize: '0.96rem', color: '#7B8794', marginTop: '6px' } }, item.en),
    el('div', { className: 'audio-controls', style: { justifyContent: 'center', marginTop: '20px' } },
      el('button', {
        type: 'button', className: 'audio-play-btn',
        onClick: () => playClip(primaryLang, item.id, { fallbackText: primaryLang === 'he' ? item.he.plain : item.uz.lat })
      }, Icons.volume(22), t('listenAudio', uiLang, uzScript)),
      el('button', {
        type: 'button', className: 'audio-slow-btn',
        onClick: () => playClip(primaryLang, item.id, { slow: true, fallbackText: primaryLang === 'he' ? item.he.plain : item.uz.lat })
      }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
    )
  );

  openModal({
    title: t('showCardBtn', uiLang, uzScript),
    content
  });
}
