// Blue Archive click effect: same config as before, loaded after the page is idle.
// Add ?nofx to any URL to turn it off and compare performance.
const allowed =
  !new URLSearchParams(location.search).has('nofx') &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  matchMedia('(hover: hover) and (pointer: fine)').matches;

const start = () =>
  import('https://cdn.jsdelivr.net/npm/ba-click-fx@1.3.15/dist/ba-click-fx.js')
    .then(({ BAClickFX }) => {
      new BAClickFX({
        outputCompositing: 'browser-overlay',
        hostCompositing: 'screen',
        hostCompositingSurface: 'dom-backdrop',
      });
    })
    .catch(() => {});

const whenIdle = () =>
  window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 200);

if (allowed) {
  if (document.readyState === 'complete') whenIdle();
  else addEventListener('load', whenIdle, { once: true });
}
