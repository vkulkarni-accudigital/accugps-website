// Embedded pages use the Wix document as their only vertical scroll surface.
// Keep standalone review pages scrollable. Wix section heights must contain all
// content at every breakpoint, including expanded FAQs, before deploying this.
(() => {
  if (window.parent === window) return;
  document.documentElement.classList.add('wix-embedded');
  const css = document.createElement('style');
  css.textContent = `
    html.wix-embedded, html.wix-embedded body { overflow: clip; }
    html.wix-embedded dialog { position: absolute; inset: auto 0; margin: 0 auto; max-height: 620px; }
    html.wix-embedded .dialogimage { max-height: 520px; }
    html.wix-embedded .dialogimage img { max-height: 500px; }
  `;
  document.head.append(css);
  const parentOrigin = 'https://www.accugps.com';
  const reportHeight = () => {
    const main = document.querySelector('main');
    if (!main) return;
    window.parent.postMessage({
      action: 'magneticContentHeight',
      height: Math.ceil(main.getBoundingClientRect().bottom + window.scrollY) + 1
    }, parentOrigin);
  };
  document.addEventListener('DOMContentLoaded', () => {
    new ResizeObserver(reportHeight).observe(document.querySelector('main'));
    reportHeight();
    document.fonts.ready.then(reportHeight);
  });
  window.addEventListener('message', event => {
    if (event.source === window.parent && event.origin === parentOrigin &&
        event.data?.action === 'magneticRequestHeight') reportHeight();
  });
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const target = document.getElementById(anchor.hash.slice(1));
      if (target) {
        event.preventDefault();
        window.parent.postMessage({ action: 'scrollTo', top: Math.max(0, target.getBoundingClientRect().top + window.scrollY) }, '*');
      }
    }
    const zoom = event.target.closest('[data-zoom]');
    const dialog = document.getElementById('image-dialog');
    if (zoom && dialog) dialog.style.top = Math.max(12, zoom.getBoundingClientRect().top + window.scrollY) + 'px';
  }, true);
})();
