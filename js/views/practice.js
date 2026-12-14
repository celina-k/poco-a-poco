// Page « Pratique » : tous les sujets au choix (vocabulaire, grammaire, dictée).
// #/pratique affiche tout ; #/pratique/:section n'affiche qu'une catégorie.

import { THEMES, WORDS } from '../data/vocab.js';
import { LINES, LESSONS } from '../data/lessons.js';
import { EXERCISES } from '../data/exercises.js';
import { get } from '../storage.js';
import { esc } from '../grade.js';
import { icon, lineDot } from '../ui.js';
import { lineList } from './lessons.js';

export const SECTIONS = {
  vocabulaire: { n: 'V', c: '--l1', name: 'Vocabulario', desc: 'Choisis un thème pour apprendre de nouveaux mots ou t\'entraîner sur ceux que tu connais.' },
  grammaire: { n: 'G', c: '--l2', name: 'Gramática', desc: 'Des exercices sur chaque point de cours. Une station est validée à partir de 60 %.' },
  dictee: { n: 'D', c: '--l5', name: 'Dictado', desc: 'Écoute un mot et écris-le. Choisis un thème ou tes mots déjà appris.' },
};

function themeCounts(themeId) {
  const words = get().words;
  const list = WORDS.filter(w => w.theme === themeId);
  return { learned: list.filter(w => words[w.id]).length, total: list.length };
}

function vocabulary() {
  const learned = Object.keys(get().words).length;
  const best = get().tests?.general?.best;
  return `
    <div class="chips">
      <a class="chip-card" href="#/examen">
        ${lineDot('--l6', 'E')}
        <span class="grow"><b>Examen general</b><small>20 mots appris, tous thèmes${best != null ? ` · meilleur : ${Math.round(best * 100)} %` : ''}</small></span>
        <span class="chip-count">${learned}</span>
      </a>
      ${THEMES.map(t => {
        const { learned, total } = themeCounts(t.id);
        return `
          <a class="chip-card" href="#/cartes/${t.id}">
            ${lineDot(t.c, t.n)}
            <span class="grow"><b>${esc(t.name)}</b><small>${esc(t.fr)}</small></span>
            <span class="chip-count" aria-label="${learned} mots appris sur ${total}">${learned}/${total}</span>
          </a>`;
      }).join('')}
    </div>`;
}

function grammar() {
  const meta = (id, p) => p?.best != null ? `${Math.round(p.best * 100)} %` : `${EXERCISES[id]?.length || 0} ex.`;
  return LINES.map(l => `
    <section class="block">
      <div class="line-head">${lineDot(l.c, l.n)}<b>Línea ${l.n} · ${esc(l.name)}</b></div>
      ${lineList(l, { base: '#/exercices/', meta })}
    </section>`).join('');
}

function dictation() {
  const learned = Object.keys(get().words).length;
  return `
    <div class="chips">
      ${learned ? `
        <a class="chip-card" href="#/dictee/mes-mots">
          ${lineDot('--l5', icon('i-headphones', 'icon mini'))}
          <span class="grow"><b>Mes mots appris</b><small>${learned} mots</small></span>
        </a>` : ''}
      ${THEMES.map(t => `
        <a class="chip-card" href="#/dictee/${t.id}">
          ${lineDot(t.c, t.n)}
          <span class="grow"><b>${esc(t.name)}</b><small>${esc(t.fr)}</small></span>
        </a>`).join('')}
    </div>`;
}

const RENDER = { vocabulaire: vocabulary, grammaire: grammar, dictee: dictation };

export function practiceView(root, section) {
  if (section && !SECTIONS[section]) { location.replace('#/pratique'); return; }

  if (section) {
    const s = SECTIONS[section];
    root.innerHTML = `
      <div class="page">
        <a class="back" href="#/pratique">${icon('i-back')}Práctica</a>
        <div class="page-title">${lineDot(s.c, s.n)}<h1>${s.name}</h1></div>
        ${RENDER[section]()}
      </div>`;
    return;
  }

  const st = stats();
  root.innerHTML = `
    <div class="page">
      <div class="page-title"><h1>Práctica</h1></div>
      <div class="big-cards">
        ${Object.entries(SECTIONS).map(([key, s]) => `
          <a class="big-card" href="#/pratique/${key}" style="--c:var(${s.c})">
            ${lineDot(s.c, s.n)}
            <span class="grow">
              <span class="big-card-name">${s.name}</span>
              <span class="big-card-stat">${st[key]}</span>
            </span>
            ${icon('i-chev')}
          </a>`).join('')}
      </div>
    </div>`;
}

function stats() {
  const learned = Object.keys(get().words).length;
  const done = Object.values(get().lessons).filter(l => l.done).length;
  const totalLessons = LINES.reduce((n, l) => n + l.lessons.length, 0);
  return {
    vocabulaire: `${learned}/${WORDS.length} mots appris`,
    grammaire: `${done}/${totalLessons} estaciones`,
    dictee: `${THEMES.length} thèmes`,
  };
}

/** Tuiles de l'accueil vers chaque catégorie. */
export function practiceTiles() {
  const st = stats();
  const sub = {
    vocabulaire: st.vocabulaire.replace(' appris', ''),
    grammaire: st.grammaire,
    dictee: st.dictee,
  };
  return `
    <div class="tiles">
      ${Object.entries(SECTIONS).map(([key, s]) => `
        <a class="tile" href="#/pratique/${key}">
          ${lineDot(s.c, s.n)}
          <b>${s.name}</b>
          <small>${sub[key]}</small>
        </a>`).join('')}
    </div>`;
}
