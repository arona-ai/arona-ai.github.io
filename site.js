const root = document.documentElement;
const themeButton = document.getElementById('theme');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;

if (themeButton) {
  themeButton.onclick = () => {
    const current = root.dataset.theme || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  };
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  import('https://cdn.jsdelivr.net/npm/ba-click-fx@1.3.15/dist/ba-click-fx.js')
    .then(({ BAClickFX }) => {
      new BAClickFX({
        outputCompositing: 'browser-overlay',
        hostCompositing: 'screen',
        hostCompositingSurface: 'dom-backdrop',
      });
    })
    .catch(() => {});
}
