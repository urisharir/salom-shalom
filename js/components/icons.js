/**
 * Clean geometric SVG icons constructed via document.createElementNS (zero innerHTML).
 */
import { svg } from '../dom.js';

function makeIcon(paths, size = 24, viewBox = '0 0 24 24') {
  return svg(
    'svg',
    {
      width: size,
      height: size,
      viewBox,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2.2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    },
    ...paths
  );
}

export const Icons = {
  path: (s = 24) => makeIcon([
    svg('circle', { cx: '6', cy: '18', r: '3' }),
    svg('circle', { cx: '18', cy: '6', r: '3' }),
    svg('path', { d: 'M9 18h5a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h5' })
  ], s),

  alphabet: (s = 24) => makeIcon([
    svg('path', { d: 'M4 19h5' }),
    svg('path', { d: 'M6.5 5 3 19' }),
    svg('path', { d: 'M6.5 5 10 19' }),
    svg('path', { d: 'M4.5 14h4' }),
    svg('path', { d: 'M14 7h6v12' }),
    svg('path', { d: 'M14 13h6' })
  ], s),

  book: (s = 24) => makeIcon([
    svg('path', { d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z' }),
    svg('path', { d: 'M8 7h8' }),
    svg('path', { d: 'M8 11h6' })
  ], s),

  settings: (s = 24) => makeIcon([
    svg('circle', { cx: '12', cy: '12', r: '3.2' }),
    svg('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' })
  ], s),

  volume: (s = 22) => makeIcon([
    svg('polygon', { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5', fill: 'currentColor' }),
    svg('path', { d: 'M15.54 8.46a5 5 0 0 1 0 7.07' }),
    svg('path', { d: 'M19.07 4.93a10 10 0 0 1 0 14.14' })
  ], s),

  slow: (s = 20) => makeIcon([
    svg('path', { d: 'M4 15c0-4.5 3.6-8 8-8s8 3.5 8 8H4z' }),
    svg('path', { d: 'M7 15v3' }),
    svg('path', { d: 'M17 15v3' }),
    svg('circle', { cx: '20.5', cy: '13', r: '1.5' })
  ], s),

  mic: (s = 22) => makeIcon([
    svg('rect', { x: '9', y: '2', width: '6', height: '12', rx: '3' }),
    svg('path', { d: 'M5 10a7 7 0 0 0 14 0' }),
    svg('path', { d: 'M12 17v5' }),
    svg('path', { d: 'M8 22h8' })
  ], s),

  flame: (s = 20) => makeIcon([
    svg('path', { d: 'M12 2c.5 4.2-3 6-3 10a5 5 0 0 0 10 0c0-3.2-2-5.4-3-7-.5 1.6-1.8 2.4-2.5 2.4.7-2.2.2-4.2-1.5-5.4z', fill: 'currentColor', stroke: 'none' })
  ], s),

  star: (s = 20) => makeIcon([
    svg('polygon', { points: '12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2', fill: 'currentColor', stroke: 'none' })
  ], s),

  heart: (s = 20) => makeIcon([
    svg('path', { d: 'M12 21s-7-4.7-9.2-9C1.1 8.6 3.1 4.5 7 4.5c2.2 0 3.9 1.2 5 2.7 1.1-1.5 2.8-2.7 5-2.7 3.9 0 5.9 4.1 4.2 7.5C19 16.3 12 21 12 21z', fill: 'currentColor', stroke: 'none' })
  ], s),

  check: (s = 22) => makeIcon([
    svg('polyline', { points: '4 12.5 9.5 18 20 6', 'stroke-width': '3' })
  ], s),

  close: (s = 22) => makeIcon([
    svg('line', { x1: '6', y1: '6', x2: '18', y2: '18', 'stroke-width': '2.6' }),
    svg('line', { x1: '18', y1: '6', x2: '6', y2: '18', 'stroke-width': '2.6' })
  ], s),

  pen: (s = 24) => makeIcon([
    svg('path', { d: 'M12 20h9' }),
    svg('path', { d: 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z' })
  ], s),

  chat: (s = 24) => makeIcon([
    svg('path', { d: 'M21 12a8 8 0 0 1-11.7 7.1L4 20l1.1-4.8A8 8 0 1 1 21 12z' })
  ], s),

  coins: (s = 24) => makeIcon([
    svg('circle', { cx: '9', cy: '10', r: '6' }),
    svg('path', { d: 'M14.7 11.4a6 6 0 1 1-4.1 6.4' })
  ], s),

  cart: (s = 24) => makeIcon([
    svg('circle', { cx: '9', cy: '20', r: '1.5' }),
    svg('circle', { cx: '18', cy: '20', r: '1.5' }),
    svg('path', { d: 'M2 3h3l2.6 12h10.8l2-8H6.5' })
  ], s),

  pharmacy: (s = 24) => makeIcon([
    svg('rect', { x: '3', y: '3', width: '18', height: '18', rx: '4' }),
    svg('path', { d: 'M12 8v8' }),
    svg('path', { d: 'M8 12h8' })
  ], s),

  mail: (s = 24) => makeIcon([
    svg('rect', { x: '3', y: '5', width: '18', height: '14', rx: '2.5' }),
    svg('polyline', { points: '3.5 6.5 12 13 20.5 6.5' })
  ], s),

  lock: (s = 22) => makeIcon([
    svg('rect', { x: '5', y: '11', width: '14', height: '10', rx: '2.5' }),
    svg('path', { d: 'M8 11V7a4 4 0 0 1 8 0v4' })
  ], s),

  replay: (s = 18) => makeIcon([
    svg('polyline', { points: '1 4 1 10 7 10' }),
    svg('path', { d: 'M3.51 15a9 9 0 1 0 2.13-9.36L1 10' })
  ], s),

  expand: (s = 18) => makeIcon([
    svg('polyline', { points: '15 3 21 3 21 9' }),
    svg('polyline', { points: '9 21 3 21 3 15' }),
    svg('line', { x1: '21', y1: '3', x2: '14', y2: '10' }),
    svg('line', { x1: '3', y1: '21', x2: '10', y2: '14' })
  ], s),

  spark: (s = 22) => makeIcon([
    svg('path', { d: 'M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z' })
  ], s)
};
