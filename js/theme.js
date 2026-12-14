import { get } from './storage.js';

/** Applique le thème choisi (auto = suit le réglage du système). */
export function applyTheme() {
  const t = get().settings.theme;
  const root = document.documentElement;
  if (t === 'light' || t === 'dark') root.dataset.theme = t;
  else delete root.dataset.theme;
  const dark = t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#5C0000' : '#780000');
}
