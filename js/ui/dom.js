/*
 * Lights Off: a tiny helper for building DOM and SVG nodes. Text is always inserted as text, never parsed as HTML.
 */
(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.ui = SL.ui || {};
  const SVG = 'http://www.w3.org/2000/svg';

  // Attributes; keys starting with "on" become event listeners. null, undefined and false are skipped.
  function set(el, props) {
    for (const [key, value] of Object.entries(props || {})) {
      if (value === null || value === undefined || value === false) continue;
      if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? '' : String(value));
    }
    return el;
  }

  function append(el, children) {
    for (const child of children.flat(Infinity)) {
      if (child === null || child === undefined || child === false) continue;
      el.append(child instanceof Node ? child : String(child));
    }
    return el;
  }

  // h('button', { class: 'btn', onclick: play }, 'Play') → <button class="btn">Play</button>
  function h(tag, props, ...children) {
    return append(set(document.createElement(tag), props), children);
  }

  function s(tag, props, ...children) {
    return append(set(document.createElementNS(SVG, tag), props), children);
  }

  SL.ui.dom = { h, s };
})(window);
