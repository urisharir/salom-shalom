/**
 * Course Switcher, Script/Niqqud Preferences & Local Progress Backup/Restore.
 */
import { el } from '../dom.js';
import { sfx } from '../audio.js';
import { t } from '../i18n.js';
import { store } from '../state.js';

export function renderSettingsView({ openModal, closeModal, showToast }) {
  const courseMeta = store.getCourseMeta();
  const { uiLang } = courseMeta;
  const uzScript = store.state.uzbekScript;

  const root = el('div', { className: 'settings-view' });

  root.appendChild(el('div', { className: 'page-header' },
    el('div', null,
      el('h1', null, t('settingsTitle', uiLang, uzScript)),
      el('p', { className: 'page-subtitle' }, t('settingsSub', uiLang, uzScript))
    )
  ));

  // Course Switcher Cards
  root.appendChild(el('h2', { style: { fontSize: '1.02rem', fontWeight: 800, margin: '0 0 10px' } }, t('chooseCourse', uiLang, uzScript)));
  const courseCards = [
    { id: 'uz-from-he', badge: 'עב → UZ', title: 'ללמוד אוזבקית', sub: 'ממשק בעברית → אוזבקית' },
    { id: 'uz-from-en', badge: 'EN → UZ', title: 'Learn Uzbek', sub: 'English UI → Uzbek' },
    { id: 'he-from-uz', badge: 'UZ → עב', title: uzScript === 'cyrillic' ? 'Иброний тилини ўрганиш' : 'Ibroniy tilini oʻrganish', sub: uzScript === 'cyrillic' ? 'Ўзбекча → Ибронийча' : 'Oʻzbekcha → Ibroniycha' }
  ];

  const courseGrid = el('div', { className: 'course-grid' });
  courseCards.forEach((c) => {
    const active = store.state.activeCourse === c.id;
    courseGrid.appendChild(el('button', {
      type: 'button',
      className: `course-option ${active ? 'active' : ''}`,
      onClick: () => {
        sfx.tap();
        store.setSetting('activeCourse', c.id);
      }
    },
      el('span', { className: 'course-flag-pill', style: { alignSelf: 'flex-start' } }, c.badge),
      el('div', { className: 'course-option-title' }, c.title),
      el('div', { className: 'course-option-sub' }, c.sub)
    ));
  });
  root.appendChild(courseGrid);

  // Display & Learning Preferences Card
  const prefsCard = el('div', { className: 'card', style: { marginBottom: '16px' } },
    // Uzbek Script
    el('div', { className: 'setting-row' },
      el('div', null,
        el('div', { className: 'setting-label' }, t('scriptLabel', uiLang, uzScript)),
        el('div', { className: 'setting-desc' }, 'Oʻzbekcha (Latin) ↔ Ўзбекча (Cyrillic)')
      ),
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

    // Hebrew Niqqud Mode
    el('div', { className: 'setting-row' },
      el('div', null,
        el('div', { className: 'setting-label' }, t('niqqudLabel', uiLang, uzScript)),
        el('div', { className: 'setting-desc' }, 'שָׁלוֹם → שלום')
      ),
      el('div', { className: 'segmented' },
        ['auto', 'on', 'off'].map((mode) => {
          const label = mode === 'auto' ? t('niqqudAuto', uiLang, uzScript)
            : mode === 'on' ? t('niqqudOn', uiLang, uzScript)
              : t('niqqudOff', uiLang, uzScript);
          return el('button', {
            type: 'button',
            className: `segmented-btn ${store.state.niqqudMode === mode ? 'active' : ''}`,
            onClick: () => { sfx.tap(); store.setSetting('niqqudMode', mode); }
          }, label);
        })
      )
    ),

    // Hebrew Tracing Style
    el('div', { className: 'setting-row' },
      el('div', null,
        el('div', { className: 'setting-label' }, t('hebrewStyleLabel', uiLang, uzScript)),
        el('div', { className: 'setting-desc' }, 'Print (דפוס) / Cursive (כתב יד)')
      ),
      el('div', { className: 'segmented' },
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
    ),

    // Sound Effects
    el('div', { className: 'setting-row' },
      el('div', null,
        el('div', { className: 'setting-label' }, t('soundEffects', uiLang, uzScript)),
        el('div', { className: 'setting-desc' }, t('soundEffectsDesc', uiLang, uzScript))
      ),
      el('div', { className: 'segmented' },
        el('button', {
          type: 'button',
          className: `segmented-btn ${store.state.sfxEnabled ? 'active' : ''}`,
          onClick: () => { store.setSetting('sfxEnabled', true); sfx.tap(); }
        }, 'ON'),
        el('button', {
          type: 'button',
          className: `segmented-btn ${!store.state.sfxEnabled ? 'active' : ''}`,
          onClick: () => store.setSetting('sfxEnabled', false)
        }, 'OFF')
      )
    ),

    // Free Explore Mode
    el('div', { className: 'setting-row' },
      el('div', null,
        el('div', { className: 'setting-label' }, t('unlockAll', uiLang, uzScript)),
        el('div', { className: 'setting-desc' }, t('unlockAllDesc', uiLang, uzScript))
      ),
      el('div', { className: 'segmented' },
        el('button', {
          type: 'button',
          className: `segmented-btn ${store.state.unlockAll ? 'active' : ''}`,
          onClick: () => { sfx.tap(); store.setSetting('unlockAll', true); }
        }, 'ON'),
        el('button', {
          type: 'button',
          className: `segmented-btn ${!store.state.unlockAll ? 'active' : ''}`,
          onClick: () => { sfx.tap(); store.setSetting('unlockAll', false); }
        }, 'OFF')
      )
    )
  );
  root.appendChild(prefsCard);

  // Backup / Restore / Reset Card
  const fileInput = el('input', {
    type: 'file',
    accept: 'application/json,.json',
    className: 'sr-only',
    onChange: (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 250000) {
        showToast(t('invalidImportToast', uiLang, uzScript));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const ok = store.importJson(String(reader.result || ''));
        showToast(ok ? t('importedToast', uiLang, uzScript) : t('invalidImportToast', uiLang, uzScript));
      };
      reader.readAsText(file);
    }
  });

  const backupCard = el('div', { className: 'card' },
    el('div', { className: 'card-title' }, t('backupTitle', uiLang, uzScript)),
    el('p', { className: 'setting-desc', style: { marginBottom: '14px' } }, t('backupDesc', uiLang, uzScript)),
    fileInput,
    el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '10px' } },
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: () => {
          const blob = new Blob([store.exportJson()], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'salom-shalom-progress.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      }, t('exportBtn', uiLang, uzScript)),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: () => fileInput.click()
      }, t('importBtn', uiLang, uzScript)),
      el('button', {
        type: 'button',
        className: 'btn btn-coral btn-sm',
        onClick: () => {
          openModal({
            title: t('resetConfirmTitle', uiLang, uzScript),
            content: el('div', null,
              el('p', { style: { margin: '0 0 18px', color: '#52606D', lineHeight: 1.5 } }, t('resetConfirmBody', uiLang, uzScript)),
              el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'flex-end' } },
                el('button', { type: 'button', className: 'btn btn-secondary btn-sm', onClick: closeModal }, t('cancel', uiLang, uzScript)),
                el('button', {
                  type: 'button',
                  className: 'btn btn-coral btn-sm',
                  onClick: () => {
                    store.resetCurrentCourse();
                    closeModal();
                  }
                }, t('confirmReset', uiLang, uzScript))
              )
            )
          });
        }
      }, t('resetBtn', uiLang, uzScript))
    )
  );
  root.appendChild(backupCard);

  return root;
}
