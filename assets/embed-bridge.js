// AccuGPS embed bridge (child side). Loaded by pages embedded on www.accugps.com.
// Reports the real content height (bottom of the AccuGPS footer) so the shared
// Wix Custom Code "AccuGPS embed height (all pages)" can size the section and
// remove the blank gap. The inner page only stops scrolling after the parent
// confirms it resized the section, so nothing gets cut off if that code is absent.
// No visitor data, no network access.
(() => {
  'use strict';
  if (window.parent === window) return;
  const allowed = new Set(['https://www.accugps.com', 'https://accugps.com']);
  const send = msg => allowed.forEach(o => { try { window.parent.postMessage(msg, o); } catch (_) {} });

  // Bottom of the shared footer; on pages without it (product pages), the lowest
  // bottom edge among the body's visible children. Never the viewport height, so
  // the section can shrink as well as grow.
  const measure = () => {
    const footer = document.querySelector('.accugps-site-footer');
    const els = footer ? [footer] : [...document.body.children].filter(el =>
      !['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE'].includes(el.tagName) &&
      getComputedStyle(el).display !== 'none' && getComputedStyle(el).position !== 'fixed');
    const bottom = els.reduce((max, el) => Math.max(max, el.getBoundingClientRect().bottom), 0);
    return bottom > 0 ? Math.ceil(bottom + window.scrollY) + 1 : 0;
  };
  let lastSent = 0;
  const report = force => {
    const h = measure();
    if (!h || (!force && h === lastSent)) return;
    lastSent = h;
    send({action: 'accugpsEmbedHeight', height: h});
  };

  let clipped = false;
  window.addEventListener('message', e => {
    if (e.source !== window.parent || !allowed.has(e.origin)) return;
    const action = (e.data || {}).action;
    if (action === 'accugpsEmbedRequestHeight') report(true);
    else if (action === 'accugpsEmbedSized' && !clipped) {
      clipped = true;
      const css = document.createElement('style');
      css.textContent = 'html,body{overflow-y:clip!important}';
      document.head.append(css);
    }
  });

  const start = () => {
    new ResizeObserver(() => report(false)).observe(document.body);
    report(true);
    if (document.fonts) document.fonts.ready.then(() => report(true));
    window.addEventListener('load', () => report(true));
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
