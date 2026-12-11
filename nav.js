(() => {
  const btn = document.querySelector('.nav-toggle');
  if (!btn) return;
  const nav = document.getElementById(btn.getAttribute('aria-controls'));
  if (!nav) return;

  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.toggleAttribute('data-open', open);
  };

  btn.addEventListener('click', () => {
    set(btn.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a,button')) set(false);
  });

  document.addEventListener('click', (e) => {
    if (!nav.hasAttribute('data-open')) return;
    if (nav.contains(e.target) || btn.contains(e.target)) return;
    set(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') set(false);
  });

  const desktop = matchMedia('(min-width: 621px)');
  desktop.addEventListener('change', (e) => {
    if (e.matches) set(false);
  });
})();
