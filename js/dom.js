/**
 * Safe DOM & SVG construction utilities.
 * Uses only createElement, createElementNS, textContent, and replaceChildren
 * so untrusted HTML parsing sinks are completely avoided by construction.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Safely creates an HTML element with attributes, event listeners, and children.
 * String/number children are always inserted as Text nodes.
 */
export function el(tag, props = null, ...children) {
  const node = document.createElement(tag);
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'className' || key === 'class') {
        node.className = String(value);
      } else if (key === 'style' && typeof value === 'object') {
        for (const [sKey, sVal] of Object.entries(value)) {
          if (sVal !== null && sVal !== undefined) {
            node.style.setProperty(sKey, String(sVal));
          }
        }
      } else if (key === 'dataset' && typeof value === 'object') {
        for (const [dKey, dVal] of Object.entries(value)) {
          if (dVal !== null && dVal !== undefined) {
            node.dataset[dKey] = String(dVal);
          }
        }
      } else if (key.startsWith('on') && typeof value === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'checked' || key === 'disabled' || key === 'selected' || key === 'value') {
        node[key] = value;
      } else if (value === true) {
        node.setAttribute(key, '');
      } else {
        node.setAttribute(key, String(value));
      }
    }
  }
  appendChildren(node, children);
  return node;
}

/**
 * Safely creates an SVG element using createElementNS.
 */
export function svg(tag, props = null, ...children) {
  const node = document.createElementNS(SVG_NS, tag);
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'className' || key === 'class') {
        node.setAttribute('class', String(value));
      } else {
        node.setAttribute(key, String(value));
      }
    }
  }
  appendChildren(node, children);
  return node;
}

function appendChildren(parent, children) {
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    if (Array.isArray(child)) {
      appendChildren(parent, child);
    } else if (child instanceof Node) {
      parent.appendChild(child);
    } else {
      parent.appendChild(document.createTextNode(String(child)));
    }
  }
}

/**
 * Safely clears a container using replaceChildren().
 */
export function clear(node) {
  if (node) node.replaceChildren();
}

/**
 * Creates a language-isolated text span so mixed RTL (Hebrew) and LTR (Uzbek/English)
 * never reorder punctuation or words unexpectedly.
 */
export function langSpan(text, lang, className = '') {
  const dir = lang === 'he' ? 'rtl' : 'ltr';
  const classes = ['lang-isolate', lang === 'he' ? 'script-he' : 'script-uz', className]
    .filter(Boolean)
    .join(' ');
  return el('span', { lang, dir, className: classes }, text);
}
