/**
 * Full Duolingo-Style Lesson Runner:
 * Supports Intro Cards, Interactive Letter Tracing, Listening Multiple Choice,
 * Reading/Reverse Choice, Match Pairs, Word-Bank Sentence Building, Speaking (STT + Record & Compare),
 * Hearts, Mistake Review Queue, Confetti Celebration & XP/Streak recording!
 */
import { el, clear, langSpan } from '../dom.js';
import { Icons } from './icons.js';
import { createLetterTracer } from './tracer.js';
import { playClip, stopCurrentAudio, sfx } from '../audio.js';
import { isSpeechRecognitionSupported, isRecorderSupported, startSpeechRecognition, VoiceRecorder } from '../speech.js';
import { formatHebrew, formatUzbek, isNiqqudHidden, matchSpeech, normalizeForCompare } from '../scriptUtils.js';
import { t, localize } from '../i18n.js';
import { store } from '../state.js';
import { LEXICON, LEXICON_MAP } from '../data/lexicon.js';

export function mountLessonRunner(container, { lesson, unitIndex, exercises, onExit, isReview = false }) {
  const courseMeta = store.getCourseMeta();
  const { uiLang, targetLang } = courseMeta;
  const uzScript = store.state.uzbekScript;
  const niqqudMode = store.state.niqqudMode;

  let queue = exercises.map((ex) => ({ ...ex, isMistakeReview: false }));
  let currentIdx = 0;
  let hearts = 5;
  let totalGraded = 0;
  let correctFirstTry = 0;
  const practicedLetters = new Set();
  const missedWordIds = new Set();
  const nailedWordIds = new Set();

  // Per-exercise state
  let selectedChoice = null;
  let placedTokens = [];
  let bankTokens = [];
  let clozeState = null;
  let dialogueReveal = 1;
  let dialogueShowTrans = false;
  let traceCompleted = false;
  let matchState = null;
  let feedback = null; // null | { ok: boolean, expectedText?: string }
  let revealVowels = false;
  let activeCleanup = null;

  function cleanupActive() {
    stopCurrentAudio();
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function targetText(item, revealOverride = false) {
    if (targetLang === 'he') {
      return formatHebrew(item.he, niqqudMode, unitIndex, revealOverride);
    }
    return formatUzbek(item.uz, uzScript);
  }

  function nativeText(item) {
    if (uiLang === 'he') return item.he.plain;
    if (uiLang === 'uz') return formatUzbek(item.uz, uzScript);
    return item.en;
  }

  function phoneticText(item) {
    return targetLang === 'he' ? item.hePhon : item.uzPhon;
  }

  function letterDisplay(letter) {
    if (targetLang === 'he') return letter.glyph;
    return uzScript === 'cyrillic' ? letter.cyr : letter.lat;
  }

  function letterSound(letter) {
    if (targetLang === 'he') {
      return uiLang === 'uz' ? formatUzbek(letter.soundUz, uzScript) : letter.soundEn;
    }
    return uiLang === 'he' ? letter.soundHe : letter.soundEn;
  }

  function playTargetAudio(item, slow = false) {
    const fallback = targetLang === 'he' ? item.he.plain : item.uz.lat;
    return playClip(targetLang, item.id, { slow, fallbackText: fallback });
  }

  function playLetterAudio(letter, slow = false) {
    return playClip(targetLang, letter.id, { slow, fallbackText: letter.ttsText || letter.sampleWord });
  }

  function resetExerciseState(ex) {
    cleanupActive();
    selectedChoice = null;
    placedTokens = [];
    bankTokens = [];
    clozeState = null;
    dialogueReveal = 1;
    dialogueShowTrans = false;
    traceCompleted = false;
    matchState = null;
    feedback = null;
    revealVowels = false;

    if (ex && ex.type === 'cloze') {
      const targetStr = targetText(ex.item, false);
      const tokens = splitSentenceTokens(targetStr);
      // Prefer a meaningful content word (length >= 2, near middle/end) for the grammar blank
      let blankIdx = tokens.length - 1;
      for (let i = tokens.length - 1; i >= 0; i--) {
        if (tokens[i].length >= 3) { blankIdx = i; break; }
      }
      const answer = tokens[blankIdx] || tokens[0] || targetStr;
      const distractors = [];
      const pool = [...(ex.distractorPool || []), ...shuffle(LEXICON).slice(0, 20)];
      for (const dItem of pool) {
        for (const tok of splitSentenceTokens(targetText(dItem, false))) {
          if (
            normalizeForCompare(tok, targetLang) !== normalizeForCompare(answer, targetLang) &&
            !distractors.some((x) => normalizeForCompare(x, targetLang) === normalizeForCompare(tok, targetLang))
          ) {
            distractors.push(tok);
          }
          if (distractors.length >= 3) break;
        }
        if (distractors.length >= 3) break;
      }
      clozeState = {
        tokens,
        blankIdx,
        answer,
        options: shuffle([answer, ...distractors])
      };
    }

    if (ex && ex.type === 'word_bank') {
      const targetStr = targetText(ex.item, false);
      const correctWords = splitSentenceTokens(targetStr);
      const distractorWords = [];
      for (const dItem of (ex.distractorPool || [])) {
        for (const tok of splitSentenceTokens(targetText(dItem, false))) {
          if (!correctWords.includes(tok) && !distractorWords.includes(tok)) {
            distractorWords.push(tok);
          }
          if (distractorWords.length >= 3) break;
        }
        if (distractorWords.length >= 3) break;
      }
      bankTokens = shuffle([...correctWords, ...distractorWords]).map((text, idx) => ({
        id: `tok_${idx}`,
        text,
        used: false
      }));
    }

    if (ex && (ex.type === 'match_letters' || ex.type === 'match_words')) {
      const pairs = ex.type === 'match_letters'
        ? ex.letters.map((l) => ({
            id: l.id,
            left: letterDisplay(l),
            right: letterSound(l),
            play: () => playLetterAudio(l)
          }))
        : ex.items.map((w) => ({
            id: w.id,
            left: targetText(w, false),
            right: nativeText(w),
            play: () => playTargetAudio(w)
          }));
      matchState = {
        leftList: shuffle(pairs.map((p) => ({ id: p.id, label: p.left, play: p.play }))),
        rightList: shuffle(pairs.map((p) => ({ id: p.id, label: p.right }))),
        selectedLeft: null,
        selectedRight: null,
        matchedIds: new Set(),
        wrongPair: null,
        hadMistake: false
      };
    }
  }

  function handleGrade(isCorrect, expectedText = '', wordId = null, letterId = null) {
    const ex = queue[currentIdx];
    totalGraded += 1;
    if (isCorrect) {
      if (!ex.isMistakeReview) correctFirstTry += 1;
      if (letterId) practicedLetters.add(letterId);
      if (wordId && !missedWordIds.has(wordId)) nailedWordIds.add(wordId);
      sfx.correct();
      feedback = { ok: true, expectedText };
    } else {
      hearts = Math.max(0, hearts - 1);
      if (wordId) missedWordIds.add(wordId);
      // Queue mistake for review at end of lesson (Duolingo style!)
      if (!ex.isMistakeReview) {
        queue.push({ ...ex, isMistakeReview: true });
      }
      sfx.wrong();
      feedback = { ok: false, expectedText };
    }
    render();
  }

  function advanceNext() {
    sfx.tap();
    if (hearts === 0) {
      renderOutOfHearts();
      return;
    }
    currentIdx += 1;
    if (currentIdx >= queue.length) {
      finishLesson();
      return;
    }
    resetExerciseState(queue[currentIdx]);
    render();
    autoPlayExerciseAudio(queue[currentIdx]);
  }

  function autoPlayExerciseAudio(ex) {
    if (!ex) return;
    if (ex.type === 'intro_letter' || ex.type === 'listen_letter') {
      setTimeout(() => playLetterAudio(ex.letter), 180);
    } else if (ex.type === 'intro_word' || ex.type === 'listen_word_choice' || ex.type === 'speak') {
      setTimeout(() => playTargetAudio(ex.item), 180);
    } else if (ex.type === 'dialogue' && ex.dialogue && ex.dialogue.lines && ex.dialogue.lines[0]) {
      setTimeout(() => playTargetAudio(ex.dialogue.lines[0]), 220);
    }
  }

  function finishLesson() {
    cleanupActive();
    const accuracy = totalGraded > 0 ? Math.round((correctFirstTry / Math.max(1, totalGraded)) * 100) : 100;
    const xpGain = isReview ? 15 : 20 + Math.round(accuracy / 10);
    store.recordLessonComplete(
      isReview ? null : lesson.id,
      xpGain,
      accuracy,
      Array.from(practicedLetters),
      Array.from(missedWordIds),
      Array.from(nailedWordIds)
    );
    sfx.complete();
    renderCelebration(xpGain, accuracy);
  }

  // ==================== RENDERING ====================
  function render() {
    clear(container);
    const ex = queue[currentIdx];
    const screen = el('div', { className: 'lesson-screen' });

    // Top Header: Close + Glossy Progress Bar + Hearts
    const pct = Math.min(100, Math.round((currentIdx / Math.max(1, queue.length)) * 100));
    const header = el('header', { className: 'lesson-header' },
      el('button', {
        type: 'button',
        className: 'close-lesson-btn',
        'aria-label': t('close', uiLang, uzScript),
        onClick: () => {
          cleanupActive();
          onExit();
        }
      }, Icons.close(24)),
      el('div', { className: 'progress-track', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 },
        el('div', { className: 'progress-fill', style: { width: `${Math.max(4, pct)}%` } })
      ),
      el('div', { className: 'stat-badge hearts', title: 'Hearts' }, Icons.heart(20), String(hearts))
    );
    screen.appendChild(header);

    // Exercise Body
    const body = el('main', { className: 'lesson-body' });
    if (ex.isMistakeReview) {
      body.appendChild(el('div', { className: 'exercise-kicker review-kicker' }, Icons.replay(15), t('reviewMistake', uiLang, uzScript)));
    } else if (ex.isSpacedReview) {
      body.appendChild(el('div', { className: 'exercise-kicker review-kicker' }, Icons.replay(15), t('spacedReview', uiLang, uzScript)));
    }

    if (ex.type === 'intro_letter') renderIntroLetter(body, ex);
    else if (ex.type === 'intro_word') renderIntroWord(body, ex);
    else if (ex.type === 'trace') renderTraceExercise(body, ex);
    else if (ex.type === 'listen_letter') renderListenLetter(body, ex);
    else if (ex.type === 'listen_word_choice') renderWordChoice(body, ex, 'listen');
    else if (ex.type === 'read_choice') renderWordChoice(body, ex, 'read');
    else if (ex.type === 'reverse_choice') renderWordChoice(body, ex, 'reverse');
    else if (ex.type === 'match_letters' || ex.type === 'match_words') renderMatchExercise(body, ex);
    else if (ex.type === 'cloze') renderClozeExercise(body, ex);
    else if (ex.type === 'word_bank') renderWordBank(body, ex);
    else if (ex.type === 'dialogue') renderDialogueExercise(body, ex);
    else if (ex.type === 'dialogue_q') renderDialogueQuestion(body, ex);
    else if (ex.type === 'speak') renderSpeakExercise(body, ex);

    screen.appendChild(body);
    screen.appendChild(renderFooter(ex));
    container.appendChild(screen);
  }

  function renderIntroLetter(body, ex) {
    const { letter } = ex;
    practicedLetters.add(letter.id);
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.spark(15), t('newLetter', uiLang, uzScript)));
    const tipText = localize(letter.tip, uiLang, uzScript);
    const sampleItem = letter.sampleWordId ? LEXICON_MAP[letter.sampleWordId] : null;
    const nameLabel = targetLang === 'he'
      ? localize(letter.name, uiLang, uzScript)
      : (letter.letterName ? `“${letter.letterName}”` : '');
    const card = el('div', { className: 'intro-card' },
      el('div', { className: 'intro-big-glyph' }, langSpan(letterDisplay(letter), targetLang)),
      nameLabel ? el('div', { className: 'prompt-sub-text' }, nameLabel) : null,
      el('div', { className: 'intro-phonetic' }, letterSound(letter)),
      el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playLetterAudio(letter, false)
        }, Icons.volume(22), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playLetterAudio(letter, true)
        }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
      ),
      sampleItem ? el('button', {
        type: 'button',
        className: 'sample-word-btn',
        onClick: () => playTargetAudio(sampleItem, false)
      },
        Icons.volume(15),
        el('span', { className: 'sample-word-label' }, `${t('inAWord', uiLang, uzScript)}:`),
        langSpan(targetText(sampleItem, true), targetLang),
        el('span', { className: 'sample-word-label' }, `(${nativeText(sampleItem)})`)
      ) : null,
      tipText ? el('div', { className: 'intro-tip' }, tipText) : null
    );
    body.appendChild(card);
  }

  function renderIntroWord(body, ex) {
    const { item } = ex;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.spark(15), t('newWord', uiLang, uzScript)));
    const showPeek = targetLang === 'he' && isNiqqudHidden(item.he, niqqudMode, unitIndex);
    const noteText = item.note ? localize(item.note, uiLang, uzScript) : '';
    const card = el('div', { className: 'intro-card' },
      el('div', { className: 'intro-big-word' }, langSpan(targetText(item, revealVowels), targetLang)),
      showPeek ? el('button', {
        type: 'button', className: 'niqqud-hint-btn',
        onClick: () => { revealVowels = !revealVowels; render(); }
      }, revealVowels ? t('hideVowels', uiLang, uzScript) : t('showVowels', uiLang, uzScript)) : null,
      el('div', { className: 'intro-phonetic' }, phoneticText(item)),
      el('div', { className: 'intro-meaning' }, nativeText(item)),
      el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playTargetAudio(item, false)
        }, Icons.volume(22), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
      ),
      noteText ? el('div', { className: 'intro-tip' }, noteText) : null
    );
    body.appendChild(card);
  }

  function renderTraceExercise(body, ex) {
    const { letter } = ex;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.pen(15), t('traceLetter', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' },
      `${t('traceLetter', uiLang, uzScript)}: `,
      langSpan(letterDisplay(letter), targetLang),
      ` (${letterSound(letter)})`
    ));

    const audioRow = el('div', { className: 'audio-controls', style: { marginBottom: '12px' } },
      el('button', {
        type: 'button', className: 'btn btn-secondary btn-sm',
        onClick: () => playLetterAudio(letter, false)
      }, Icons.volume(16), t('listenAudio', uiLang, uzScript))
    );
    body.appendChild(audioRow);

    const tracer = createLetterTracer({
      letter,
      targetLang,
      uiLang,
      uzbekScript: uzScript,
      onComplete: () => {
        traceCompleted = true;
        totalGraded += 1;
        correctFirstTry += 1;
        practicedLetters.add(letter.id);
        feedback = { ok: true };
        renderFooterOnly(ex);
      }
    });
    activeCleanup = () => tracer.destroy();
    body.appendChild(tracer.element);
  }

  function renderListenLetter(body, ex) {
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.volume(15), t('listenChoose', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, t('listenChoose', uiLang, uzScript)));

    body.appendChild(el('div', { className: 'prompt-card' },
      el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playLetterAudio(ex.letter, false)
        }, Icons.volume(24), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playLetterAudio(ex.letter, true)
        }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
      )
    ));

    const grid = el('div', { className: 'choices-grid' });
    ex.options.forEach((opt) => {
      let stateCls = '';
      if (feedback) {
        if (opt.id === ex.letter.id) stateCls = 'correct';
        else if (selectedChoice === opt.id) stateCls = 'wrong';
      } else if (selectedChoice === opt.id) {
        stateCls = 'selected';
      }
      grid.appendChild(el('button', {
        type: 'button',
        className: `choice-tile ${stateCls}`,
        disabled: Boolean(feedback),
        onClick: () => {
          sfx.tap();
          selectedChoice = opt.id;
          playLetterAudio(opt, false);
          render();
        }
      },
        el('span', { className: 'choice-main glyph' }, langSpan(letterDisplay(opt), targetLang)),
        el('span', { className: 'choice-sub' }, letterSound(opt))
      ));
    });
    body.appendChild(grid);
  }

  function renderWordChoice(body, ex, mode) {
    const { item, options } = ex;
    const isListen = mode === 'listen';
    const isReverse = mode === 'reverse';
    const showPeek = targetLang === 'he' && !isReverse && isNiqqudHidden(item.he, niqqudMode, unitIndex);

    body.appendChild(el('div', { className: 'exercise-kicker' },
      isListen ? Icons.volume(15) : Icons.book(15),
      isListen ? t('listenChoose', uiLang, uzScript) : t('translatePrompt', uiLang, uzScript)
    ));
    body.appendChild(el('h2', { className: 'exercise-prompt' },
      isListen ? t('listenChoose', uiLang, uzScript) : t('translatePrompt', uiLang, uzScript)
    ));

    const promptCard = el('div', { className: 'prompt-card' });
    if (isListen) {
      // Pure ear-training listening exercise (Duolingo style!)
      promptCard.appendChild(el('div', { className: 'audio-controls', style: { width: '100%', justifyContent: 'center' } },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playTargetAudio(item, false)
        }, Icons.volume(24), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
      ));
    } else if (!isReverse) {
      promptCard.appendChild(el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playTargetAudio(item, false)
        }, Icons.volume(22)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(18))
      ));
      const textWrap = el('div', null,
        el('div', { className: 'prompt-main-text' }, langSpan(targetText(item, revealVowels), targetLang)),
        el('div', { className: 'prompt-sub-text' }, phoneticText(item)),
        showPeek ? el('button', {
          type: 'button', className: 'niqqud-hint-btn',
          onClick: () => { revealVowels = !revealVowels; render(); }
        }, revealVowels ? t('hideVowels', uiLang, uzScript) : t('showVowels', uiLang, uzScript)) : null
      );
      promptCard.appendChild(textWrap);
    } else {
      promptCard.appendChild(el('div', null,
        el('div', { className: 'prompt-main-text' }, nativeText(item))
      ));
    }
    body.appendChild(promptCard);

    const grid = el('div', { className: 'choices-grid' });
    options.forEach((opt) => {
      let stateCls = '';
      if (feedback) {
        if (opt.id === item.id) stateCls = 'correct';
        else if (selectedChoice === opt.id) stateCls = 'wrong';
      } else if (selectedChoice === opt.id) {
        stateCls = 'selected';
      }
      const mainLabel = isReverse
        ? langSpan(targetText(opt, revealVowels), targetLang)
        : nativeText(opt);

      grid.appendChild(el('button', {
        type: 'button',
        className: `choice-tile ${stateCls}`,
        disabled: Boolean(feedback),
        onClick: () => {
          sfx.tap();
          selectedChoice = opt.id;
          if (isReverse) playTargetAudio(opt, false);
          render();
        }
      },
        el('span', { className: 'choice-main' }, mainLabel),
        isReverse ? el('span', { className: 'choice-sub' }, phoneticText(opt)) : null
      ));
    });
    body.appendChild(grid);
  }

  function renderMatchExercise(body, ex) {
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.spark(15), t('matchPairs', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, t('matchPairs', uiLang, uzScript)));

    const grid = el('div', { className: 'match-grid' });
    const leftCol = el('div', { className: 'match-col' });
    const rightCol = el('div', { className: 'match-col' });

    const tryMatch = () => {
      if (!matchState.selectedLeft || !matchState.selectedRight) return;
      if (matchState.selectedLeft === matchState.selectedRight) {
        matchState.matchedIds.add(matchState.selectedLeft);
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
        sfx.strokeOk();
        if (matchState.matchedIds.size === matchState.leftList.length) {
          handleGrade(!matchState.hadMistake);
        } else {
          render();
        }
      } else {
        matchState.hadMistake = true;
        matchState.wrongPair = [matchState.selectedLeft, matchState.selectedRight];
        sfx.wrong();
        render();
        setTimeout(() => {
          if (!matchState) return;
          matchState.selectedLeft = null;
          matchState.selectedRight = null;
          matchState.wrongPair = null;
          render();
        }, 420);
      }
    };

    matchState.leftList.forEach((row) => {
      const matched = matchState.matchedIds.has(row.id);
      const selected = matchState.selectedLeft === row.id;
      const wrong = matchState.wrongPair && matchState.wrongPair[0] === row.id;
      leftCol.appendChild(el('button', {
        type: 'button',
        className: `match-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong-flash' : ''}`,
        disabled: matched || Boolean(feedback),
        onClick: () => {
          row.play();
          matchState.selectedLeft = row.id;
          tryMatch();
          if (!matchState.wrongPair) render();
        }
      }, langSpan(row.label, targetLang)));
    });

    matchState.rightList.forEach((row) => {
      const matched = matchState.matchedIds.has(row.id);
      const selected = matchState.selectedRight === row.id;
      const wrong = matchState.wrongPair && matchState.wrongPair[1] === row.id;
      rightCol.appendChild(el('button', {
        type: 'button',
        className: `match-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong-flash' : ''}`,
        disabled: matched || Boolean(feedback),
        onClick: () => {
          sfx.tap();
          matchState.selectedRight = row.id;
          tryMatch();
          if (!matchState.wrongPair) render();
        }
      }, row.label));
    });

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    body.appendChild(grid);
  }

  function renderWordBank(body, ex) {
    const { item } = ex;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.chat(15), t('buildSentence', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, t('buildSentence', uiLang, uzScript)));

    body.appendChild(el('div', { className: 'prompt-card' },
      el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playTargetAudio(item, false)
        }, Icons.volume(20)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(17))
      ),
      el('div', null,
        el('div', { className: 'prompt-main-text' }, nativeText(item))
      )
    ));

    // Answer tray respects target language direction (RTL for Hebrew, LTR for Uzbek)!
    const tray = el('div', {
      className: 'answer-tray',
      dir: targetLang === 'he' ? 'rtl' : 'ltr'
    });
    placedTokens.forEach((tok, idx) => {
      tray.appendChild(el('button', {
        type: 'button',
        className: 'word-chip placed',
        disabled: Boolean(feedback),
        onClick: () => {
          sfx.tap();
          placedTokens.splice(idx, 1);
          tok.used = false;
          render();
        }
      }, langSpan(tok.text, targetLang)));
    });
    body.appendChild(tray);

    const bank = el('div', {
      className: 'word-bank',
      dir: targetLang === 'he' ? 'rtl' : 'ltr'
    });
    bankTokens.forEach((tok) => {
      bank.appendChild(el('button', {
        type: 'button',
        className: `word-chip ${tok.used ? 'used' : ''}`,
        disabled: tok.used || Boolean(feedback),
        onClick: () => {
          sfx.tap();
          tok.used = true;
          placedTokens.push(tok);
          render();
        }
      }, langSpan(tok.text, targetLang)));
    });
    body.appendChild(bank);
  }

  function renderSpeakExercise(body, ex) {
    const { item } = ex;
    const sttOk = isSpeechRecognitionSupported();
    const recOk = isRecorderSupported();
    const recorder = new VoiceRecorder();
    let isListening = false;
    let isRecording = false;
    let hasRecording = false;
    let sttController = null;
    let transcriptStatus = null; // { text, passed }

    activeCleanup = () => {
      if (sttController) sttController.stop();
      recorder.destroy();
    };

    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.mic(15), t('speakPrompt', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, t('speakPrompt', uiLang, uzScript)));

    const card = el('div', { className: 'speak-card' });

    function drawSpeakCard() {
      clear(card);
      card.appendChild(el('div', { className: 'speak-target' }, langSpan(targetText(item, revealVowels), targetLang)));
      card.appendChild(el('div', { className: 'intro-phonetic' }, phoneticText(item)));
      card.appendChild(el('div', { className: 'prompt-sub-text' }, nativeText(item)));

      card.appendChild(el('div', { className: 'audio-controls' },
        el('button', {
          type: 'button', className: 'audio-play-btn',
          onClick: () => playTargetAudio(item, false)
        }, Icons.volume(22), t('listenAudio', uiLang, uzScript)),
        el('button', {
          type: 'button', className: 'audio-slow-btn',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(18), t('slowAudio', uiLang, uzScript))
      ));

      const actions = el('div', { className: 'speak-actions' });

      if (sttOk) {
        actions.appendChild(el('button', {
          type: 'button',
          className: `mic-btn ${isListening ? 'recording' : ''}`,
          disabled: Boolean(feedback),
          onClick: () => {
            if (isListening) {
              if (sttController) sttController.stop();
              return;
            }
            stopCurrentAudio();
            isListening = true;
            transcriptStatus = null;
            drawSpeakCard();
            sttController = startSpeechRecognition(targetLang, {
              onResult: (alts) => {
                const candidates = targetLang === 'he'
                  ? [item.he.plain, item.he.voweled]
                  : [item.uz.lat, item.uz.cyr];
                let best = { passed: false, score: 0 };
                let bestText = alts[0] || '';
                for (const alt of alts) {
                  const res = matchSpeech(alt, candidates, targetLang);
                  if (res.score > best.score) {
                    best = res;
                    bestText = alt;
                  }
                }
                transcriptStatus = { text: bestText, passed: best.passed };
                if (best.passed) {
                  handleGrade(true, targetText(item, true), item.id);
                } else {
                  drawSpeakCard();
                }
              },
              onError: () => {
                isListening = false;
                drawSpeakCard();
              },
              onEnd: () => {
                isListening = false;
                drawSpeakCard();
              }
            });
          }
        }, Icons.mic(22), isListening ? t('listening', uiLang, uzScript) : t('startMic', uiLang, uzScript)));
      } else {
        card.appendChild(el('div', { className: 'prompt-sub-text' }, t('micUnsupported', uiLang, uzScript)));
      }

      if (recOk) {
        actions.appendChild(el('button', {
          type: 'button',
          className: `btn ${isRecording ? 'btn-coral' : 'btn-secondary'}`,
          disabled: Boolean(feedback),
          onClick: async () => {
            if (isRecording) {
              isRecording = false;
              await recorder.stop();
              hasRecording = true;
              drawSpeakCard();
            } else {
              try {
                stopCurrentAudio();
                await recorder.start();
                isRecording = true;
                drawSpeakCard();
              } catch {
                isRecording = false;
                drawSpeakCard();
              }
            }
          }
        }, Icons.mic(18), isRecording ? t('stopRecord', uiLang, uzScript) : t('recordSelf', uiLang, uzScript)));
      }

      card.appendChild(actions);

      if (transcriptStatus) {
        card.appendChild(el('div', { className: `speak-transcript ${transcriptStatus.passed ? 'good' : ''}` },
          `${t('heardYouSay', uiLang, uzScript)} "${transcriptStatus.text}" — `,
          transcriptStatus.passed ? t('speakGreat', uiLang, uzScript) : t('speakTryAgain', uiLang, uzScript)
        ));
      }

      if (hasRecording) {
        card.appendChild(el('div', { className: 'speak-compare-box' },
          el('div', { className: 'audio-controls' },
            el('button', {
              type: 'button', className: 'btn btn-secondary btn-sm',
              onClick: () => recorder.playRecording()
            }, Icons.volume(16), t('playMine', uiLang, uzScript)),
            el('button', {
              type: 'button', className: 'btn btn-cobalt btn-sm',
              onClick: async () => {
                await playTargetAudio(item, false);
                setTimeout(() => recorder.playRecording(), 280);
              }
            }, Icons.replay(16), t('compareVoices', uiLang, uzScript)),
            !feedback ? el('button', {
              type: 'button', className: 'btn btn-primary btn-sm',
              onClick: () => handleGrade(true, targetText(item, true), item.id)
            }, Icons.check(16), t('markPracticed', uiLang, uzScript)) : null
          )
        ));
      }
    }

    drawSpeakCard();
    body.appendChild(card);
  }

  function renderClozeExercise(body, ex) {
    const { item } = ex;
    const cs = clozeState;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.spark(15), t('fillBlank', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, nativeText(item)));

    const sentenceRow = el('div', { className: 'cloze-sentence', dir: targetLang === 'he' ? 'rtl' : 'ltr' });
    cs.tokens.forEach((tok, idx) => {
      if (idx === cs.blankIdx) {
        const filled = selectedChoice !== null ? selectedChoice : '_____';
        sentenceRow.appendChild(el('span', {
          className: `cloze-blank ${selectedChoice !== null ? 'filled' : ''}`
        }, langSpan(filled, targetLang)));
      } else {
        sentenceRow.appendChild(el('span', { className: 'cloze-word' }, langSpan(tok, targetLang)));
      }
    });

    const card = el('div', { className: 'prompt-card cloze-card' },
      sentenceRow,
      el('div', { className: 'audio-controls', style: { marginTop: '8px' } },
        el('button', {
          type: 'button', className: 'btn btn-secondary btn-sm',
          onClick: () => playTargetAudio(item, true)
        }, Icons.slow(16), t('slowAudio', uiLang, uzScript))
      )
    );
    body.appendChild(card);

    const grid = el('div', { className: 'choices-grid' });
    cs.options.forEach((optTok) => {
      let stateCls = '';
      if (feedback) {
        if (optTok === cs.answer) stateCls = 'correct';
        else if (selectedChoice === optTok) stateCls = 'wrong';
      } else if (selectedChoice === optTok) {
        stateCls = 'selected';
      }
      grid.appendChild(el('button', {
        type: 'button',
        className: `choice-tile ${stateCls}`,
        disabled: Boolean(feedback),
        onClick: () => {
          sfx.tap();
          selectedChoice = optTok;
          render();
        }
      }, el('span', { className: 'choice-main' }, langSpan(optTok, targetLang))));
    });
    body.appendChild(grid);
  }

  function renderDialogueExercise(body, ex) {
    const { dialogue } = ex;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.story(15), t('dialogueKicker', uiLang, uzScript)));
    body.appendChild(el('div', { className: 'dialogue-top-row' },
      el('div', null,
        el('h2', { className: 'exercise-prompt', style: { marginBottom: '4px' } }, localize(dialogue.title, uiLang, uzScript)),
        el('div', { className: 'prompt-sub-text', style: { marginTop: 0 } }, localize(dialogue.setting, uiLang, uzScript))
      ),
      el('button', {
        type: 'button',
        className: 'niqqud-hint-btn',
        onClick: () => {
          sfx.tap();
          dialogueShowTrans = !dialogueShowTrans;
          render();
        }
      }, dialogueShowTrans ? t('hideTranslation', uiLang, uzScript) : t('showTranslation', uiLang, uzScript))
    ));

    const feed = el('div', { className: 'dialogue-feed' });
    const visibleLines = dialogue.lines.slice(0, dialogueReveal);
    visibleLines.forEach((line, idx) => {
      const sideCls = idx % 2 === 0 ? 'speaker-a' : 'speaker-b';
      const lineTarget = targetLang === 'he'
        ? formatHebrew(line.he, niqqudMode, unitIndex, false)
        : formatUzbek(line.uz, uzScript);
      const lineNative = uiLang === 'he'
        ? line.he.plain
        : uiLang === 'uz'
          ? formatUzbek(line.uz, uzScript)
          : line.en;
      const linePhon = targetLang === 'he' ? line.hePhon : line.uzPhon;

      feed.appendChild(el('div', { className: `dialogue-bubble ${sideCls}` },
        el('div', { className: 'dialogue-bubble-head' },
          el('span', { className: 'dialogue-speaker' }, localize(line.speaker, uiLang, uzScript)),
          el('div', { style: { display: 'flex', gap: '6px' } },
            el('button', {
              type: 'button',
              className: 'dialogue-play-mini',
              'aria-label': t('listenAudio', uiLang, uzScript),
              onClick: () => playTargetAudio(line, false)
            }, Icons.volume(15)),
            el('button', {
              type: 'button',
              className: 'dialogue-play-mini',
              'aria-label': t('slowAudio', uiLang, uzScript),
              onClick: () => playTargetAudio(line, true)
            }, Icons.slow(14))
          )
        ),
        el('div', { className: 'dialogue-line-target' }, langSpan(lineTarget, targetLang)),
        el('div', { className: 'dialogue-line-phon' }, linePhon),
        dialogueShowTrans ? el('div', { className: 'dialogue-line-trans' }, lineNative) : null
      ));
    });
    body.appendChild(feed);
  }

  function renderDialogueQuestion(body, ex) {
    const { dialogue, question } = ex;
    body.appendChild(el('div', { className: 'exercise-kicker' }, Icons.story(15), t('dialogueQuiz', uiLang, uzScript)));
    body.appendChild(el('h2', { className: 'exercise-prompt' }, localize(question.prompt, uiLang, uzScript)));

    // Compact replay strip for the dialogue lines
    const replayRow = el('div', { className: 'dialogue-replay-strip' },
      ...dialogue.lines.map((line, i) => el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: () => playTargetAudio(line, false)
      }, Icons.volume(14), `${i + 1}. ${localize(line.speaker, uiLang, uzScript)}`))
    );
    body.appendChild(replayRow);

    const grid = el('div', { className: 'choices-grid single-col' });
    question.options.forEach((opt, idx) => {
      let stateCls = '';
      if (feedback) {
        if (idx === question.correctIndex) stateCls = 'correct';
        else if (selectedChoice === idx) stateCls = 'wrong';
      } else if (selectedChoice === idx) {
        stateCls = 'selected';
      }
      grid.appendChild(el('button', {
        type: 'button',
        className: `choice-tile ${stateCls}`,
        disabled: Boolean(feedback),
        onClick: () => {
          sfx.tap();
          selectedChoice = idx;
          render();
        }
      }, el('span', { className: 'choice-main' }, localize(opt, uiLang, uzScript))));
    });
    body.appendChild(grid);
  }

  function renderFooter(ex) {
    const footerCls = feedback
      ? `lesson-footer ${feedback.ok ? 'feedback-correct' : 'feedback-wrong'}`
      : 'lesson-footer';
    const footer = el('footer', { className: footerCls, id: 'lesson-footer' });
    const inner = el('div', { className: 'lesson-footer-inner' });

    if (feedback) {
      inner.classList.add('has-feedback');
      inner.appendChild(el('div', { className: 'feedback-msg' },
        el('div', { className: 'feedback-icon' }, feedback.ok ? Icons.check(20) : Icons.close(20)),
        el('div', null,
          el('div', { className: 'feedback-title' },
            feedback.ok ? t('correctPraise', uiLang, uzScript) : t('wrongHeading', uiLang, uzScript)
          ),
          feedback.expectedText
            ? el('div', { className: 'feedback-detail' }, feedback.expectedText)
            : null
        )
      ));
      inner.appendChild(el('button', {
        type: 'button',
        className: `btn ${feedback.ok ? 'btn-primary' : 'btn-coral'}`,
        onClick: advanceNext
      }, t('continueBtn', uiLang, uzScript)));
    } else if (ex.type === 'intro_letter' || ex.type === 'intro_word') {
      inner.classList.add('single-action');
      inner.appendChild(el('div', { className: 'footer-spacer' }));
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-primary',
        onClick: advanceNext
      }, t('gotIt', uiLang, uzScript)));
    } else if (ex.type === 'trace') {
      inner.appendChild(el('div', { className: 'prompt-sub-text', style: { flex: '1', minWidth: '0' } }, t('traceTip', uiLang, uzScript)));
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: advanceNext
      }, t('continueBtn', uiLang, uzScript)));
    } else if (ex.type === 'speak') {
      inner.classList.add('dual-action');
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-ghost',
        onClick: advanceNext
      }, t('skipSpeak', uiLang, uzScript)));
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-primary',
        onClick: () => handleGrade(true, targetText(ex.item, true), ex.item.id)
      }, t('markPracticed', uiLang, uzScript)));
    } else if (ex.type === 'dialogue') {
      const totalLines = ex.dialogue.lines.length;
      const hasMore = dialogueReveal < totalLines;
      inner.classList.add('single-action');
      inner.appendChild(el('div', { className: 'footer-spacer' }));
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-primary',
        onClick: () => {
          if (hasMore) {
            sfx.tap();
            const nextLine = ex.dialogue.lines[dialogueReveal];
            dialogueReveal += 1;
            render();
            // Scroll newly revealed dialogue bubble into view cleanly
            const bodyEl = container.querySelector('.lesson-body');
            if (bodyEl) bodyEl.scrollTop = bodyEl.scrollHeight;
            if (nextLine) setTimeout(() => playTargetAudio(nextLine, false), 120);
          } else {
            advanceNext();
          }
        }
      }, hasMore ? `${t('nextLine', uiLang, uzScript)} (${dialogueReveal}/${totalLines})` : t('startQuiz', uiLang, uzScript)));
    } else if (ex.type === 'match_letters' || ex.type === 'match_words') {
      inner.appendChild(el('div', { className: 'prompt-sub-text' },
        `${matchState.matchedIds.size} / ${matchState.leftList.length}`
      ));
    } else {
      // Check button for choice, cloze, dialogue_q & word_bank exercises
      const canCheck = ex.type === 'word_bank' ? placedTokens.length > 0 : selectedChoice !== null;
      inner.classList.add('single-action');
      inner.appendChild(el('div', { className: 'footer-spacer' }));
      inner.appendChild(el('button', {
        type: 'button',
        className: 'btn btn-primary',
        disabled: !canCheck,
        onClick: () => checkAnswer(ex)
      }, t('check', uiLang, uzScript)));
    }

    footer.appendChild(inner);
    return footer;
  }

  function renderFooterOnly(ex) {
    const oldFooter = document.getElementById('lesson-footer');
    if (oldFooter && oldFooter.parentNode) {
      oldFooter.parentNode.replaceChild(renderFooter(ex), oldFooter);
    }
  }

  function checkAnswer(ex) {
    if (ex.type === 'listen_letter') {
      const ok = selectedChoice === ex.letter.id;
      handleGrade(ok, `${letterDisplay(ex.letter)} (${letterSound(ex.letter)})`, null, ex.letter.id);
    } else if (ex.type === 'listen_word_choice') {
      const ok = selectedChoice === ex.item.id;
      handleGrade(ok, `${targetText(ex.item, true)} — ${nativeText(ex.item)}`, ex.item.id);
    } else if (ex.type === 'read_choice') {
      const ok = selectedChoice === ex.item.id;
      handleGrade(ok, nativeText(ex.item), ex.item.id);
    } else if (ex.type === 'reverse_choice') {
      const ok = selectedChoice === ex.item.id;
      handleGrade(ok, targetText(ex.item, true), ex.item.id);
    } else if (ex.type === 'word_bank') {
      const built = placedTokens.map((x) => x.text).join(' ');
      const expected = targetText(ex.item, false);
      const ok = normalizeForCompare(built, targetLang) === normalizeForCompare(expected, targetLang);
      handleGrade(ok, targetText(ex.item, true), ex.item.id);
    } else if (ex.type === 'cloze') {
      const ok = normalizeForCompare(selectedChoice, targetLang) === normalizeForCompare(clozeState.answer, targetLang);
      playTargetAudio(ex.item, false);
      handleGrade(ok, targetText(ex.item, true), ex.item.id);
    } else if (ex.type === 'dialogue_q') {
      const ok = selectedChoice === ex.question.correctIndex;
      const expectedOpt = localize(ex.question.options[ex.question.correctIndex], uiLang, uzScript);
      handleGrade(ok, expectedOpt);
    }
  }

  function renderOutOfHearts() {
    clear(container);
    const card = el('div', { className: 'celebration-card' },
      el('div', { className: 'celebration-badge', style: { borderColor: '#EF4E4E', background: '#FEECEC', color: '#C23232' } }, Icons.heart(38)),
      el('h1', { style: { margin: '0 0 8px', fontSize: '1.45rem' } }, t('outOfHeartsTitle', uiLang, uzScript)),
      el('p', { className: 'page-subtitle', style: { marginBottom: '22px' } }, t('outOfHeartsBody', uiLang, uzScript)),
      el('button', {
        type: 'button',
        className: 'btn btn-primary btn-block',
        onClick: () => {
          hearts = 5;
          advanceNext();
        }
      }, t('refillAndContinue', uiLang, uzScript)),
      el('button', {
        type: 'button',
        className: 'btn btn-ghost btn-block',
        style: { marginTop: '8px' },
        onClick: onExit
      }, t('backToPath', uiLang, uzScript))
    );
    container.appendChild(el('div', { className: 'lesson-screen lesson-screen-scroll', style: { justifyContent: 'center', padding: '18px' } }, card));
  }

  function renderCelebration(xpGain, accuracy) {
    clear(container);
    const track = store.getTrack();
    const screen = el('div', { className: 'lesson-screen lesson-screen-scroll', style: { justifyContent: 'center', padding: '18px' } });

    // Confetti shower
    const confetti = el('div', { className: 'confetti-layer' });
    const palette = ['#0EA5A4', '#22B55A', '#F5A623', '#EF4E4E', '#2B7DE9', '#D96B43'];
    for (let i = 0; i < 36; i++) {
      confetti.appendChild(el('span', {
        className: 'confetti-piece',
        style: {
          left: `${Math.random() * 100}%`,
          background: palette[i % palette.length],
          'animation-delay': `${(Math.random() * 0.7).toFixed(2)}s`,
          'animation-duration': `${(1.8 + Math.random() * 1.1).toFixed(2)}s`
        }
      }));
    }
    screen.appendChild(confetti);

    const card = el('div', { className: 'celebration-card' },
      el('div', { className: 'celebration-badge' }, Icons.star(42)),
      el('h1', { style: { margin: '0 0 6px', fontSize: '1.6rem' } }, t('lessonComplete', uiLang, uzScript)),
      el('p', { className: 'page-subtitle' }, t('lessonCompleteSub', uiLang, uzScript)),
      el('div', { className: 'celebration-stats' },
        el('div', { className: 'cel-stat' },
          el('div', { className: 'cel-stat-val' }, `+${xpGain}`),
          el('div', { className: 'cel-stat-lbl' }, t('xpEarned', uiLang, uzScript))
        ),
        el('div', { className: 'cel-stat' },
          el('div', { className: 'cel-stat-val' }, `${accuracy}%`),
          el('div', { className: 'cel-stat-lbl' }, t('accuracy', uiLang, uzScript))
        ),
        el('div', { className: 'cel-stat' },
          el('div', { className: 'cel-stat-val' }, String(track.streak)),
          el('div', { className: 'cel-stat-lbl' }, t('streakDays', uiLang, uzScript))
        )
      ),
      el('button', {
        type: 'button',
        className: 'btn btn-primary btn-block',
        onClick: onExit
      }, t('backToPath', uiLang, uzScript))
    );

    screen.appendChild(card);
    container.appendChild(screen);
  }

  function handleKeyDown(e) {
    if (e.key !== 'Enter') return;
    const ex = queue[currentIdx];
    if (!ex) return;
    if (feedback || ex.type === 'intro_letter' || ex.type === 'intro_word') {
      e.preventDefault();
      advanceNext();
    } else if (ex.type === 'dialogue') {
      e.preventDefault();
      if (dialogueReveal < ex.dialogue.lines.length) {
        const nextLine = ex.dialogue.lines[dialogueReveal];
        dialogueReveal += 1;
        render();
        if (nextLine) setTimeout(() => playTargetAudio(nextLine, false), 120);
      } else {
        advanceNext();
      }
    } else if ((ex.type === 'word_bank' && placedTokens.length > 0) || selectedChoice !== null) {
      e.preventDefault();
      checkAnswer(ex);
    }
  }
  window.addEventListener('keydown', handleKeyDown);

  // Kick off exercise 0
  resetExerciseState(queue[0]);
  render();
  autoPlayExerciseAudio(queue[0]);

  return {
    destroy() {
      window.removeEventListener('keydown', handleKeyDown);
      cleanupActive();
    }
  };
}

function splitSentenceTokens(str) {
  return String(str || '')
    .replace(/[?.!,]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
