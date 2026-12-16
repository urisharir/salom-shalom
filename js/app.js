/**
 * Main Application Entry Point — Salom · Shalom (Uzbek ↔ Hebrew Teacher PWA).
 */
import { el, clear, langSpan } from './dom.js';
import { Icons } from './components/icons.js';
import { renderPathView } from './components/pathView.js';
import { renderAlphabetView } from './components/alphabetView.js';
import { renderPhrasebookView } from './components/phrasebookView.js';
import { renderSettingsView } from './components/settingsView.js';
import { mountLessonRunner } from './components/lessonRunner.js';
import { buildLessonExercises, buildWeakReviewExercises } from './data/curriculum.js';
import { COGNATES } from './data/lexicon.js';
import { formatHebrew, formatUzbek } from './scriptUtils.js';
import { playClip, sfx } from './audio.js';
import { t } from './i18n.js';
import { store } from './state.js';

const appRoot = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const toastRoot = document.getElementById('toast-root');

let activeTab = 'learn'; // 'learn' | 'alphabet' | 'phrasebook' | 'settings'
let activeLessonSession = null; // { destroy }
let modalCleanup = null;
let cognateIdx = Math.floor(Math.random() * COGNATES.length);

function showToast(msg) {
  const pill = el('div', { className: 'toast-pill' }, msg);
  toastRoot.appendChild(pill);
  setTimeout(() => pill.remove(), 2600);
}

function closeModal() {
  if (modalCleanup) {
    modalCleanup();
    modalCleanup = null;
  }
  clear(modalRoot);
}

function openModal({ title, content, onClose }) {
  closeModal();
  modalCleanup = onClose || null;
  const backdrop = el('div', {
    className: 'modal-backdrop',
    onClick: (e) => {
      if (e.target === backdrop) closeModal();
    }
  },
    el('div', { className: 'modal-card', role: 'dialog', 'aria-modal': 'true' },
      el('div', { className: 'modal-header' },
        el('h2', null, title),
        el('button', {
          type: 'button',
          className: 'close-lesson-btn',
          'aria-label': 'Close',
          onClick: closeModal
        }, Icons.close(20))
      ),
      content
    )
  );
  modalRoot.appendChild(backdrop);
}

function startLesson(lesson, unitIndex) {
  closeModal();
  const courseMeta = store.getCourseMeta();
  const exercises = buildLessonExercises(lesson, unitIndex, courseMeta);
  activeLessonSession = mountLessonRunner(appRoot, {
    lesson,
    unitIndex,
    exercises,
    onExit: () => {
      if (activeLessonSession) {
        activeLessonSession.destroy();
        activeLessonSession = null;
      }
      renderApp();
    }
  });
}

function startWeakReview(weakIds) {
  closeModal();
  const courseMeta = store.getCourseMeta();
  const exercises = buildWeakReviewExercises(weakIds, courseMeta);
  if (!exercises.length) return;
  activeLessonSession = mountLessonRunner(appRoot, {
    lesson: { id: 'weak_review' },
    unitIndex: 3,
    exercises,
    isReview: true,
    onExit: () => {
      if (activeLessonSession) {
        activeLessonSession.destroy();
        activeLessonSession = null;
      }
      renderApp();
    }
  });
}

function syncDocumentDirection() {
  const meta = store.getCourseMeta();
  document.documentElement.lang = meta.uiLang;
  document.documentElement.dir = meta.dir;
}

function getCourseShortLabel(meta, uzScript) {
  if (meta.id === 'uz-from-he') return t('shortUzHe', meta.uiLang, uzScript);
  if (meta.id === 'uz-from-en') return t('shortUzEn', meta.uiLang, uzScript);
  return t('shortHeUz', meta.uiLang, uzScript);
}

function renderRightRail(meta, uzScript) {
  const { uiLang, targetLang } = meta;
  const track = store.getTrack();
  const goal = store.state.dailyGoalXp;
  const pct = Math.min(100, Math.round((track.todayXp / goal) * 100));
  const cog = COGNATES[cognateIdx % COGNATES.length];

  const rail = el('aside', { className: 'right-rail' },
    // Stats & Daily Goal Card
    el('div', { className: 'card' },
      el('div', { className: 'stat-strip', style: { justifyContent: 'space-around', paddingBottom: '12px', borderBottom: '1px solid var(--border)', marginBottom: '12px' } },
        el('div', { className: 'stat-badge streak' }, Icons.flame(22), String(track.streak)),
        el('div', { className: 'stat-badge xp' }, Icons.star(22), `${track.xp} XP`)
      ),
      el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 800 } },
        el('span', null, t('dailyGoal', uiLang, uzScript)),
        el('span', { style: { color: '#C9820E' } }, `${track.todayXp} / ${goal} XP`)
      ),
      el('div', { className: 'daily-goal-bar' },
        el('div', { className: 'daily-goal-fill', style: { width: `${pct}%` } })
      )
    ),

    // Shared Word Bridge (Cognate Spotlight)
    el('div', { className: 'card' },
      el('div', { className: 'card-title' },
        el('span', null, t('cognateSpotlight', uiLang, uzScript)),
        el('button', {
          type: 'button',
          className: 'btn btn-ghost btn-sm',
          style: { padding: '4px 8px' },
          'aria-label': 'Next shared word',
          onClick: () => {
            sfx.tap();
            cognateIdx = (cognateIdx + 1) % COGNATES.length;
            renderApp();
          }
        }, Icons.replay(15))
      ),
      el('div', { style: { fontSize: '0.82rem', color: '#52606D', marginBottom: '10px' } }, t('cognateNote', uiLang, uzScript)),
      el('div', { className: 'cognate-box' },
        el('div', { style: { fontSize: '0.78rem', fontWeight: 700, color: '#0A7B7A' } }, cog.en),
        el('div', { className: 'cognate-pair' },
          el('button', {
            type: 'button',
            style: { fontWeight: 800, fontSize: '1.12rem', color: '#0A7B7A' },
            onClick: () => playClip('uz', cog.id, { fallbackText: cog.uz.lat })
          }, langSpan(formatUzbek(cog.uz, uzScript), 'uz')),
          el('span', { style: { color: '#7B8794', fontSize: '0.9rem' } }, '↔'),
          el('button', {
            type: 'button',
            style: { fontWeight: 800, fontSize: '1.22rem', color: '#1F2933' },
            onClick: () => playClip('he', cog.id, { fallbackText: cog.he.plain })
          }, langSpan(formatHebrew(cog.he, 'on', 0, true), 'he'))
        )
      )
    ),

    // Quick Display Preferences
    el('div', { className: 'card' },
      el('div', { className: 'card-title' }, t('quickControls', uiLang, uzScript)),
      el('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
        el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' } },
          el('span', { style: { fontSize: '0.84rem', fontWeight: 700 } }, t('scriptLabel', uiLang, uzScript)),
          el('div', { className: 'segmented' },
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
        ),
        targetLang === 'he'
          ? el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' } },
              el('span', { style: { fontSize: '0.84rem', fontWeight: 700 } }, t('niqqudLabel', uiLang, uzScript)),
              el('div', { className: 'segmented' },
                ['auto', 'on', 'off'].map((m) => el('button', {
                  type: 'button',
                  className: `segmented-btn ${store.state.niqqudMode === m ? 'active' : ''}`,
                  onClick: () => { sfx.tap(); store.setSetting('niqqudMode', m); }
                }, m === 'auto' ? t('niqqudAuto', uiLang, uzScript) : m === 'on' ? t('niqqudOn', uiLang, uzScript) : t('niqqudOff', uiLang, uzScript)))
              )
            )
          : null
      )
    )
  );
  return rail;
}

function renderApp() {
  if (activeLessonSession) return;
  syncDocumentDirection();
  clear(appRoot);

  const meta = store.getCourseMeta();
  const { uiLang } = meta;
  const uzScript = store.state.uzbekScript;
  const track = store.getTrack();

  const navItems = [
    { id: 'learn', label: t('navLearn', uiLang, uzScript), icon: Icons.path },
    { id: 'alphabet', label: t('navAlphabet', uiLang, uzScript), icon: Icons.alphabet },
    { id: 'phrasebook', label: t('navPhrasebook', uiLang, uzScript), icon: Icons.book },
    { id: 'settings', label: t('navSettings', uiLang, uzScript), icon: Icons.settings }
  ];

  // Desktop Left Sidebar
  const sidebar = el('nav', { className: 'sidebar', 'aria-label': 'Main Navigation' },
    el('div', { className: 'brand-lockup' },
      el('img', { src: './assets/icon.svg', alt: 'Salom Shalom logo', className: 'brand-mark' }),
      el('div', null,
        el('div', { className: 'brand-title' }, 'Salom · Shalom'),
        el('div', { className: 'brand-subtitle' }, t('appTagline', uiLang, uzScript))
      )
    ),
    ...navItems.map((item) => el('button', {
      type: 'button',
      id: `nav-${item.id}`,
      className: `nav-item ${activeTab === item.id ? 'active' : ''}`,
      onClick: () => {
        sfx.tap();
        activeTab = item.id;
        renderApp();
      }
    }, item.icon(22), item.label)),
    el('div', { className: 'sidebar-footer' },
      el('button', {
        type: 'button',
        className: 'course-chip',
        style: { width: '100%', justifyContent: 'space-between' },
        onClick: () => {
          sfx.tap();
          activeTab = 'settings';
          renderApp();
        }
      },
        el('span', null, getCourseShortLabel(meta, uzScript)),
        el('span', { className: 'course-flag-pill' }, meta.targetLang === 'he' ? 'UZ → עב' : '→ UZ')
      )
    )
  );

  // Mobile Top Header
  const mobileTop = el('header', { className: 'mobile-topbar' },
    el('button', {
      type: 'button',
      className: 'course-chip',
      onClick: () => {
        sfx.tap();
        activeTab = 'settings';
        renderApp();
      }
    },
      el('span', { className: 'course-flag-pill' }, meta.targetLang === 'he' ? 'עב' : 'UZ'),
      el('span', null, getCourseShortLabel(meta, uzScript))
    ),
    el('div', { className: 'stat-strip' },
      el('div', { className: 'stat-badge streak' }, Icons.flame(18), String(track.streak)),
      el('div', { className: 'stat-badge xp' }, Icons.star(18), String(track.xp))
    )
  );

  // Main Center Stage
  const stage = el('main', { className: 'main-stage' });
  if (activeTab === 'learn') {
    stage.appendChild(renderPathView({ onStartLesson: startLesson, openModal, showToast }));
  } else if (activeTab === 'alphabet') {
    stage.appendChild(renderAlphabetView({ openModal }));
  } else if (activeTab === 'phrasebook') {
    stage.appendChild(renderPhrasebookView({ openModal, onStartWeakReview: startWeakReview }));
  } else {
    stage.appendChild(renderSettingsView({ openModal, closeModal, showToast }));
  }

  // Mobile Bottom Nav
  const mobileNav = el('nav', { className: 'mobile-nav', 'aria-label': 'Mobile Navigation' },
    ...navItems.map((item) => el('button', {
      type: 'button',
      className: `mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`,
      onClick: () => {
        sfx.tap();
        activeTab = item.id;
        renderApp();
      }
    }, item.icon(22), el('span', null, item.label)))
  );

  const shell = el('div', { className: 'shell' },
    sidebar,
    stage,
    renderRightRail(meta, uzScript)
  );

  appRoot.appendChild(mobileTop);
  appRoot.appendChild(shell);
  appRoot.appendChild(mobileNav);
}

// Re-render cleanly when state changes (e.g. toggling script, niqqud, or course)
store.subscribe(() => {
  if (!activeLessonSession) renderApp();
});

// Close modal on Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Register PWA Service Worker when served over HTTP(S)
if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

renderApp();
