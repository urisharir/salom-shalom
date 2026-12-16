/**
 * Interactive Touch/Mouse Letter Tracing Canvas Component.
 * - Supports Uzbek Latin & Cyrillic strokes AND Hebrew Print (דפוס) & Cursive (כתב יד) strokes.
 * - Renders warm ruled writing guides, ghost letter strokes, pulsing start dot, directional arrow,
 *   and an animated pen-demo showing exact stroke order!
 * - Validates user strokes progressively with touch-friendly checkpoint tolerance.
 */
import { el, clear } from '../dom.js';
import { Icons } from './icons.js';
import { sfx } from '../audio.js';
import { t } from '../i18n.js';
import { store } from '../state.js';

export function createLetterTracer({
  letter,
  targetLang,
  uiLang,
  uzbekScript,
  onComplete
}) {
  let heStyle = store.state.hebrewTraceStyle || 'print';
  let currentStrokeIdx = 0;
  let completedStrokes = [];
  let userPoints = [];
  let isDrawing = false;
  let finished = false;
  let demoFrameId = null;
  let demoProgress = null; // { strokeIdx, t }

  const wrapper = el('div', { className: 'tracer-wrapper' });

  function getStrokes() {
    if (targetLang === 'he') {
      return heStyle === 'cursive' ? letter.strokesCursive : letter.strokesPrint;
    }
    return uzbekScript === 'cyrillic' ? letter.strokesCyr : letter.strokesLat;
  }

  function getDisplayGlyph() {
    if (targetLang === 'he') return letter.glyph;
    return uzbekScript === 'cyrillic' ? letter.cyrCap : letter.latCap;
  }

  // Toolbar: Stroke controls + Print/Cursive toggle for Hebrew
  const toolbar = el('div', { className: 'tracer-toolbar' });
  const dotsRow = el('div', { className: 'tracer-stroke-dots' });
  const stageBox = el('div', { className: 'tracer-stage' });
  const canvas = el('canvas', { className: 'tracer-canvas', width: 320, height: 320 });
  const hintLabel = el('div', { className: 'tracer-hint' });
  stageBox.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // HiDPI canvas scaling
  const CANVAS_SIZE = 320;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = CANVAS_SIZE * dpr;
  canvas.height = CANVAS_SIZE * dpr;
  ctx.scale(dpr, dpr);

  function toPx(pt) {
    return [pt[0] * (CANVAS_SIZE / 100), pt[1] * (CANVAS_SIZE / 100)];
  }

  function toNorm(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return [
      ((clientX - rect.left) / rect.width) * 100,
      ((clientY - rect.top) / rect.height) * 100
    ];
  }

  function renderToolbar() {
    clear(toolbar);
    const leftBtns = el('div', { style: { display: 'flex', gap: '8px' } },
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: () => runDemo()
      }, Icons.replay(16), t('replayDemo', uiLang, uzbekScript)),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        onClick: () => resetAll()
      }, t('clearCanvas', uiLang, uzbekScript))
    );
    toolbar.appendChild(leftBtns);

    if (targetLang === 'he') {
      const seg = el('div', { className: 'segmented' },
        el('button', {
          type: 'button',
          className: `segmented-btn ${heStyle === 'print' ? 'active' : ''}`,
          onClick: () => {
            heStyle = 'print';
            store.setSetting('hebrewTraceStyle', 'print');
            resetAll(true);
          }
        }, t('printStyle', uiLang, uzbekScript)),
        el('button', {
          type: 'button',
          className: `segmented-btn ${heStyle === 'cursive' ? 'active' : ''}`,
          onClick: () => {
            heStyle = 'cursive';
            store.setSetting('hebrewTraceStyle', 'cursive');
            resetAll(true);
          }
        }, t('cursiveStyle', uiLang, uzbekScript))
      );
      toolbar.appendChild(seg);
    }
  }

  function renderDots() {
    clear(dotsRow);
    const strokes = getStrokes();
    strokes.forEach((_, idx) => {
      const cls = idx < currentStrokeIdx || finished
        ? 'stroke-dot done'
        : idx === currentStrokeIdx
          ? 'stroke-dot active'
          : 'stroke-dot';
      dotsRow.appendChild(el('span', { className: cls }, idx < currentStrokeIdx || finished ? '✓' : String(idx + 1)));
    });

    if (finished) {
      hintLabel.textContent = t('traceDone', uiLang, uzbekScript);
      stageBox.classList.add('complete');
    } else {
      hintLabel.textContent = `${t('strokeStep', uiLang, uzbekScript)} ${currentStrokeIdx + 1} ${t('strokeOf', uiLang, uzbekScript)} ${strokes.length}`;
      stageBox.classList.remove('complete');
    }
  }

  function drawPolyline(pts, strokeStyle, lineWidth, dashed = false) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.beginPath();
    const [sx, sy] = toPx(pts[0]);
    ctx.moveTo(sx, sy);
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = toPx(pts[i]);
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (dashed) ctx.setLineDash([7, 7]);
    ctx.stroke();
    ctx.restore();
  }

  function drawArrowHead(fromPt, toPt, color) {
    const [x1, y1] = toPx(fromPt);
    const [x2, y2] = toPx(toPt);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = 11;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(angle - Math.PI / 6), y2 - len * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - len * Math.cos(angle + Math.PI / 6), y2 - len * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    const strokes = getStrokes();

    // 1. Notebook ruled guidelines (cap line y=22, dashed midline y=52, baseline y=80)
    ctx.save();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = '#ECE5D8';
    [22, 80].forEach((yNorm) => {
      const y = yNorm * (CANVAS_SIZE / 100);
      ctx.beginPath();
      ctx.moveTo(18, y);
      ctx.lineTo(CANVAS_SIZE - 18, y);
      ctx.stroke();
    });
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = '#E5DCCB';
    const midY = 52 * (CANVAS_SIZE / 100);
    ctx.beginPath();
    ctx.moveTo(18, midY);
    ctx.lineTo(CANVAS_SIZE - 18, midY);
    ctx.stroke();
    ctx.restore();

    // Subtle watermark character in top corner for reference
    ctx.save();
    ctx.font = '700 22px Rubik, sans-serif';
    ctx.fillStyle = 'rgba(11, 126, 125, 0.25)';
    ctx.fillText(getDisplayGlyph(), 16, 30);
    ctx.restore();

    // 2. Ghost silhouette of all strokes
    strokes.forEach((pts, idx) => {
      const color = idx < currentStrokeIdx ? 'rgba(34, 181, 90, 0.20)' : 'rgba(212, 204, 188, 0.55)';
      drawPolyline(pts, color, 20, false);
    });

    // 3. Completed user strokes (crisp emerald ink)
    completedStrokes.forEach((pts) => {
      drawPolyline(pts, '#188B43', 13, false);
    });

    // 4. Active stroke guide (dashed cobalt line + numbered start dot + direction arrow)
    if (!finished && strokes[currentStrokeIdx]) {
      const active = strokes[currentStrokeIdx];
      drawPolyline(active, '#2B7DE9', 3, true);
      if (active.length >= 2) {
        const last = active[active.length - 1];
        const prev = active[active.length - 2];
        drawArrowHead(prev, last, '#2B7DE9');
      }
      const [sx, sy] = toPx(active[0]);
      // Soft halo
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, 15, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(43, 125, 233, 0.20)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#2B7DE9';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 11px Rubik, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(currentStrokeIdx + 1), sx, sy + 0.5);
      ctx.restore();
    }

    // 5. Current in-progress user ink
    if (userPoints.length > 1) {
      drawPolyline(userPoints, '#0EA5A4', 13, false);
    }

    // 6. Animated demo pen (when playing stroke-order preview)
    if (demoProgress !== null && strokes[demoProgress.strokeIdx]) {
      const pts = strokes[demoProgress.strokeIdx];
      const pos = samplePolyline(pts, demoProgress.t);
      const [dx, dy] = toPx(pos);
      ctx.save();
      ctx.beginPath();
      ctx.arc(dx, dy, 13, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245, 166, 35, 0.35)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dx, dy, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#E39317';
      ctx.fill();
      ctx.restore();
    }
  }

  function samplePolyline(pts, tNorm) {
    if (pts.length === 1) return pts[0];
    const segLengths = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segLengths.push(d);
      total += d;
    }
    let dist = tNorm * total;
    for (let i = 0; i < segLengths.length; i++) {
      if (dist <= segLengths[i] || i === segLengths.length - 1) {
        const ratio = segLengths[i] > 0 ? Math.min(1, dist / segLengths[i]) : 0;
        return [
          pts[i][0] + (pts[i + 1][0] - pts[i][0]) * ratio,
          pts[i][1] + (pts[i + 1][1] - pts[i][1]) * ratio
        ];
      }
      dist -= segLengths[i];
    }
    return pts[pts.length - 1];
  }

  function stopDemo() {
    if (demoFrameId) {
      cancelAnimationFrame(demoFrameId);
      demoFrameId = null;
    }
    demoProgress = null;
  }

  function runDemo() {
    stopDemo();
    const strokes = getStrokes();
    if (!strokes.length) return;
    let sIdx = 0;
    let startTime = performance.now();
    const strokeMs = 680;

    function tick(now) {
      const elapsed = now - startTime;
      const frac = Math.min(1, elapsed / strokeMs);
      demoProgress = { strokeIdx: sIdx, t: frac };
      draw();
      if (frac < 1) {
        demoFrameId = requestAnimationFrame(tick);
      } else if (sIdx + 1 < strokes.length) {
        sIdx += 1;
        startTime = now + 120;
        demoFrameId = requestAnimationFrame(tick);
      } else {
        demoProgress = null;
        demoFrameId = null;
        draw();
      }
    }
    demoFrameId = requestAnimationFrame(tick);
  }

  /**
   * Forgiving touch-friendly stroke validation:
   * Samples dense checkpoints along the expected stroke and checks if the user's drawn stroke
   * passes near >= 72% of checkpoints (including start & end proximity) without straying wildly.
   */
  function evaluateUserStroke(drawn, targetPts) {
    if (drawn.length < 2) return false;
    const SAMPLES = 16;
    const TOLERANCE = 21; // normalized canvas units (generous for phone fingers!)
    let hits = 0;
    for (let i = 0; i <= SAMPLES; i++) {
      const target = samplePolyline(targetPts, i / SAMPLES);
      let minDist = Infinity;
      for (const p of drawn) {
        const d = Math.hypot(p[0] - target[0], p[1] - target[1]);
        if (d < minDist) minDist = d;
      }
      if (minDist <= TOLERANCE) hits++;
    }
    const coverage = hits / (SAMPLES + 1);
    // Also ensure drawn stroke stayed reasonably close to guide
    let stray = 0;
    for (const p of drawn) {
      let minD = Infinity;
      for (let i = 0; i <= SAMPLES; i++) {
        const target = samplePolyline(targetPts, i / SAMPLES);
        const d = Math.hypot(p[0] - target[0], p[1] - target[1]);
        if (d < minD) minD = d;
      }
      if (minD > TOLERANCE + 14) stray++;
    }
    const strayRatio = stray / drawn.length;
    return coverage >= 0.7 && strayRatio < 0.35;
  }

  function handleDown(e) {
    if (finished) return;
    stopDemo();
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    userPoints = [toNorm(e.clientX, e.clientY)];
    draw();
  }

  function handleMove(e) {
    if (!isDrawing || finished) return;
    e.preventDefault();
    const pt = toNorm(e.clientX, e.clientY);
    const prev = userPoints[userPoints.length - 1];
    if (!prev || Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) > 1.2) {
      userPoints.push(pt);
      draw();
    }
  }

  function handleUp() {
    if (!isDrawing || finished) return;
    isDrawing = false;
    const strokes = getStrokes();
    const expected = strokes[currentStrokeIdx];
    if (expected && evaluateUserStroke(userPoints, expected)) {
      completedStrokes.push(expected); // Snap smoothly to clean calligraphic stroke!
      userPoints = [];
      currentStrokeIdx += 1;
      if (currentStrokeIdx >= strokes.length) {
        finished = true;
        sfx.correct();
        renderDots();
        draw();
        if (onComplete) onComplete();
      } else {
        sfx.strokeOk();
        renderDots();
        draw();
      }
    } else {
      // Gentle reset of just this stroke so the learner can try smoothly
      userPoints = [];
      draw();
    }
  }

  canvas.addEventListener('pointerdown', handleDown);
  canvas.addEventListener('pointermove', handleMove);
  canvas.addEventListener('pointerup', handleUp);
  canvas.addEventListener('pointercancel', handleUp);

  function resetAll(playPreview = false) {
    stopDemo();
    currentStrokeIdx = 0;
    completedStrokes = [];
    userPoints = [];
    finished = false;
    renderToolbar();
    renderDots();
    draw();
    if (playPreview) runDemo();
  }

  wrapper.appendChild(toolbar);
  wrapper.appendChild(stageBox);
  wrapper.appendChild(dotsRow);
  wrapper.appendChild(hintLabel);

  renderToolbar();
  renderDots();
  draw();
  // Auto-play stroke order demo once on mount so the learner sees how to draw it!
  setTimeout(() => runDemo(), 220);

  return {
    element: wrapper,
    destroy() {
      stopDemo();
    }
  };
}
