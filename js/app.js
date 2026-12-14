// Point d'entrée : routeur par hash (#/…), thème, service worker.

import { applyTheme } from './theme.js';
import { homeView } from './views/home.js';
import { cardsView, themeView, themeSessionView, reviewView, dicteeView, examView } from './views/vocab.js';
import { lessonsView, lessonView } from './views/lessons.js';
import { exerciseSessionView } from './views/exercises.js';
import { practiceView } from './views/practice.js';
import { settingsView } from './views/settings.js';

const ROUTES = [
  [/^#\/$/, homeView, 'home'],
  [/^#\/cartes$/, cardsView, 'cartes'],
  [/^#\/cartes\/([\w-]+)$/, themeView, 'cartes'],
  [/^#\/cartes\/([\w-]+)\/(apprendre|copier|pratique|examen)$/, themeSessionView, 'cartes'],
  [/^#\/revision$/, reviewView, 'home'],
  [/^#\/examen$/, examView, 'pratique'],
  [/^#\/pratique$/, practiceView, 'pratique'],
  [/^#\/pratique\/([\w-]+)$/, practiceView, 'pratique'],
  [/^#\/dictee$/, dicteeView, 'pratique'],
  [/^#\/dictee\/([\w-]+)$/, dicteeView, 'pratique'],
  [/^#\/cours$/, lessonsView, 'cours'],
  [/^#\/cours\/([\w-]+)$/, lessonView, 'cours'],
  [/^#\/exercices$/, root => practiceView(root, 'grammaire'), 'pratique'],
  [/^#\/exercices\/([\w-]+)$/, exerciseSessionView, 'pratique'],
  [/^#\/reglages$/, settingsView, 'home'],
];

const app = document.getElementById('app');
let cleanup = null;

function router() {
  const hash = location.hash || '#/';
  for (const [re, view, tab] of ROUTES) {
    const m = hash.match(re);
    if (!m) continue;
    cleanup?.();
    cleanup = null;
    document.body.classList.remove('in-session');
    app.innerHTML = '';
    window.scrollTo(0, 0);
    cleanup = view(app, ...m.slice(1)) || null;
    document.querySelectorAll('#tabbar [data-tab]').forEach(a => {
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (!document.body.classList.contains('in-session')) app.focus({ preventScroll: true });
    return;
  }
  location.replace('#/');
}

// Un lien vers la page déjà affichée (« Recommencer ») relance la vue.
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-reload]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); router(); }
});

window.addEventListener('hashchange', router);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
applyTheme();
router();

// Hors ligne + installation (uniquement en https ou en local).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
