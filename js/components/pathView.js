/**
 * Winding Duolingo-Style Learning Path View + Unit Grammar Guidebook Modal.
 */
import { el, langSpan } from '../dom.js';
import { Icons } from './icons.js';
import { getCourseUnits, COURSE_SECTIONS } from '../data/curriculum.js';
import { LEXICON_MAP } from '../data/lexicon.js';
import { formatHebrew, formatUzbek } from '../scriptUtils.js';
import { playClip, sfx } from '../audio.js';
import { t, localize } from '../i18n.js';
import { store } from '../state.js';

const WINDING_OFFSETS = ['offset-0', 'offset-1', 'offset-2', 'offset-1', 'offset-0', 'offset-n1', 'offset-n2', 'offset-n1'];

export function renderPathView({ onStartLesson, openModal, showToast }) {
  const courseMeta = store.getCourseMeta();
  const { uiLang, targetLang } = courseMeta;
  const uzScript = store.state.uzbekScript;
  const niqqudMode = store.state.niqqudMode;
  const track = store.getTrack();
  const units = getCourseUnits(targetLang);

  const root = el('div', { className: 'path-view' });

  // Page heading
  root.appendChild(el('div', { className: 'page-header' },
    el('div', null,
      el('h1', null, t('pathTitle', uiLang, uzScript)),
      el('p', { className: 'page-subtitle' },
        targetLang === 'he' ? t('pathSubtitleHe', uiLang, uzScript) : t('pathSubtitleUz', uiLang, uzScript)
      )
    )
  ));

  // Quick display toggle pills (Uzbek Latin/Cyrillic & Hebrew Niqqud)
  const quickRow = el('div', { className: 'quick-toggles' },
    el('button', {
      type: 'button',
      className: 'pill-toggle',
      onClick: () => {
        sfx.tap();
        store.setSetting('uzbekScript', uzScript === 'latin' ? 'cyrillic' : 'latin');
      }
    },
      `${t('scriptLabel', uiLang, uzScript)}: `,
      el('strong', null, uzScript === 'latin' ? t('latin', uiLang, uzScript) : t('cyrillic', uiLang, uzScript))
    )
  );

  if (targetLang === 'he') {
    const nextNiq = niqqudMode === 'auto' ? 'on' : niqqudMode === 'on' ? 'off' : 'auto';
    const labelMap = {
      auto: t('niqqudAuto', uiLang, uzScript),
      on: t('niqqudOn', uiLang, uzScript),
      off: t('niqqudOff', uiLang, uzScript)
    };
    quickRow.appendChild(el('button', {
      type: 'button',
      className: 'pill-toggle',
      onClick: () => {
        sfx.tap();
        store.setSetting('niqqudMode', nextNiq);
      }
    },
      `${t('niqqudLabel', uiLang, uzScript)}: `,
      el('strong', null, labelMap[niqqudMode])
    ));
  }
  root.appendChild(quickRow);

  // Flatten lesson order to compute sequential unlock + active "current" node
  const flatLessons = [];
  units.forEach((u) => {
    u.lessons.forEach((l) => flatLessons.push({ unit: u, lesson: l }));
  });

  const doneCount = flatLessons.filter(({ lesson }) => Boolean(track.completedLessons[lesson.id])).length;

  // Quick Section Jump Bar + Course Progress Pill
  const jumpBar = el('div', { className: 'section-jump-bar' },
    ...COURSE_SECTIONS.map((sec, idx) => el('button', {
      type: 'button',
      className: 'section-jump-btn',
      onClick: () => {
        sfx.tap();
        const target = document.getElementById(`path-section-${sec.id}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, `${idx + 1}. ${localize(sec.title, uiLang, uzScript).split('·')[1]?.trim() || localize(sec.title, uiLang, uzScript)}`)),
    el('span', { className: 'course-progress-pill' }, `${doneCount}/${flatLessons.length} ${t('lessonsCompleted', uiLang, uzScript)}`)
  );
  root.appendChild(jumpBar);

  let firstIncompleteIdx = flatLessons.findIndex(({ lesson }) => !track.completedLessons[lesson.id]);
  if (firstIncompleteIdx === -1) firstIncompleteIdx = flatLessons.length - 1;

  const pathContainer = el('div', { className: 'path-container' });
  let globalIdx = 0;

  units.forEach((unit) => {
    // Render Section Divider Banner at the start of each Duolingo-style course section
    const secStart = COURSE_SECTIONS.find((s) => s.startUnit === unit.index);
    if (secStart) {
      pathContainer.appendChild(el('div', { className: 'section-divider', id: `path-section-${secStart.id}` },
        el('div', { className: 'section-divider-title' }, localize(secStart.title, uiLang, uzScript)),
        el('div', { className: 'section-divider-sub' }, localize(secStart.subtitle, uiLang, uzScript))
      ));
    }

    const section = el('section', { className: 'unit-section' });

    // Unit Banner
    const banner = el('div', { className: `unit-banner theme-${unit.theme}` },
      el('div', { className: 'unit-meta' },
        el('div', { className: 'unit-kicker' }, `${t('unitLabel', uiLang, uzScript)} ${unit.index + 1}`),
        el('h2', { className: 'unit-title' }, localize(unit.title, uiLang, uzScript)),
        el('p', { className: 'unit-desc' }, localize(unit.desc, uiLang, uzScript))
      ),
      el('button', {
        type: 'button',
        className: 'guidebook-btn',
        onClick: () => {
          sfx.tap();
          showGuidebookModal(unit, openModal, courseMeta, uzScript, niqqudMode);
        }
      }, Icons.book(18), t('guidebook', uiLang, uzScript))
    );
    section.appendChild(banner);

    // Winding Nodes
    const nodesWrap = el('div', { className: 'unit-nodes' });
    unit.lessons.forEach((lesson) => {
      const idx = globalIdx++;
      const completed = Boolean(track.completedLessons[lesson.id]);
      const isCurrent = idx === firstIncompleteIdx;
      const isUnlocked = store.state.unlockAll || completed || idx <= firstIncompleteIdx;
      const offsetCls = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];

      const nodeWrap = el('div', { className: `path-node-wrap ${offsetCls}` });

      if (isCurrent) {
        nodeWrap.appendChild(el('div', { className: 'start-callout' },
          completed ? t('practiceAgain', uiLang, uzScript) : t('startHere', uiLang, uzScript)
        ));
      }

      const stateCls = completed
        ? 'state-completed'
        : isCurrent
          ? 'state-current'
          : isUnlocked
            ? ''
            : 'state-locked';

      const iconFn = lesson.type === 'dialogue' ? Icons.story : (Icons[unit.icon] || Icons.star);
      const btn = el('button', {
        type: 'button',
        id: `lesson-node-${lesson.id}`,
        className: `node-btn theme-${unit.theme} ${stateCls}`,
        'aria-label': localize(lesson.title, uiLang, uzScript),
        onClick: () => {
          if (!isUnlocked) {
            sfx.wrong();
            showToast(t('lockedHint', uiLang, uzScript));
            return;
          }
          sfx.tap();
          onStartLesson(lesson, unit.index);
        }
      }, completed ? Icons.check(32) : isUnlocked ? iconFn(28) : Icons.lock(24));

      nodeWrap.appendChild(btn);
      nodeWrap.appendChild(el('div', { className: 'node-label' }, localize(lesson.title, uiLang, uzScript)));
      if (lesson.subtitle) {
        nodeWrap.appendChild(el('div', { className: 'node-sub' }, localize(lesson.subtitle, uiLang, uzScript)));
      }
      if (completed) {
        const best = track.completedLessons[lesson.id].bestAccuracy;
        const stars = best >= 90 ? 3 : best >= 70 ? 2 : 1;
        const starRow = el('div', { className: 'node-stars', 'aria-label': `${stars}/3 stars` });
        for (let s = 0; s < stars; s++) starRow.appendChild(Icons.star(14));
        nodeWrap.appendChild(starRow);
      }

      nodesWrap.appendChild(nodeWrap);
    });

    section.appendChild(nodesWrap);
    pathContainer.appendChild(section);
  });

  root.appendChild(pathContainer);
  return root;
}

function showGuidebookModal(unit, openModal, courseMeta, uzScript, niqqudMode) {
  const { uiLang, targetLang } = courseMeta;
  const content = el('div', null);

  (unit.grammar || []).forEach((tip) => {
    const block = el('div', { className: 'grammar-block' },
      el('h3', null, localize(tip.title, uiLang, uzScript)),
      el('p', null, localize(tip.body, uiLang, uzScript))
    );

    (tip.examples || []).forEach((wordId) => {
      const item = LEXICON_MAP[wordId];
      if (!item) return;
      const targetStr = targetLang === 'he'
        ? formatHebrew(item.he, niqqudMode, unit.index, true)
        : formatUzbek(item.uz, uzScript);
      const nativeStr = uiLang === 'he'
        ? item.he.plain
        : uiLang === 'uz'
          ? formatUzbek(item.uz, uzScript)
          : item.en;

      block.appendChild(el('div', { className: 'grammar-example' },
        el('div', null,
          el('strong', null, langSpan(targetStr, targetLang)),
          el('div', { style: { fontSize: '0.82rem', color: '#52606D' } }, nativeStr)
        ),
        el('button', {
          type: 'button',
          className: 'icon-btn',
          'aria-label': t('listenAudio', uiLang, uzScript),
          onClick: () => playClip(targetLang, item.id, {
            fallbackText: targetLang === 'he' ? item.he.plain : item.uz.lat
          })
        }, Icons.volume(18))
      ));
    });
    content.appendChild(block);
  });

  openModal({
    title: `${t('unitLabel', uiLang, uzScript)} ${unit.index + 1} · ${localize(unit.title, uiLang, uzScript)}`,
    content
  });
}
