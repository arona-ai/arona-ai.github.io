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

import('./fx.js');
