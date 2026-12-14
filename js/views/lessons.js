// Écrans des cours : les lignes (liste des cours) et un cours.

import { LINES, LESSONS } from '../data/lessons.js';
import { EXERCISES } from '../data/exercises.js';
import { get } from '../storage.js';
import { speak, canSpeak } from '../speech.js';
import { esc } from '../grade.js';
import { icon, lineDot, bindSpeak } from '../ui.js';

const ORDER = LINES.flatMap(l => l.lessons.map(id => ({ id, line: l })));

/** Premier cours pas encore terminé (la « station actuelle »). */
export function currentLesson() {
  const done = get().lessons;
  return ORDER.find(o => !done[o.id]?.done) || null;
}

/**
 * Toutes les stations d'une ligne.
 * `resume` : bouton « Reprendre » sur la station actuelle.
 * `base` : début du lien de chaque station (cours ou exercices).
 * `meta` : texte affiché à droite de chaque station.
 */
export function lineList(line, { resume = false, base = '#/cours/', meta: metaFn } = {}) {
  const prog = get().lessons;
  const cur = currentLesson();
  return `
    <ul class="line-list" style="--c:var(${line.c})">
      ${line.lessons.map(id => {
        const p = prog[id];
        const n = line.lessons.indexOf(id) + 1;
        const cls = p?.done ? 'done' : cur?.id === id ? 'current' : '';
        const meta = metaFn ? metaFn(id, p) : p?.best != null ? `${Math.round(p.best * 100)} %` : '';
        return `
          <li class="${cls}">
            <a href="${base}${id}">
              <span class="node"><i></i></span>
              <span class="name">${String(n).padStart(2, '0')} · ${esc(LESSONS[id].title)}</span>
              ${cls === 'current' && resume ? '<span class="pill">Reprendre</span>' : `<span class="meta">${meta}</span>`}
            </a>
          </li>`;
      }).join('')}
    </ul>`;
}

/* ---------- #/cours ---------- */
export function lessonsView(root) {
  root.innerHTML = `
    <div class="page">
      <div class="page-title"><h1>Cours</h1></div>
      ${LINES.map(l => `
        <section class="block">
          <div class="line-head">${lineDot(l.c, l.n)}<b>Línea ${l.n} · ${esc(l.name)}</b></div>
          ${lineList(l)}
        </section>`).join('')}
    </div>`;
}

/* ---------- #/cours/:id ---------- */
export function lessonView(root, id) {
  const lesson = LESSONS[id];
  if (!lesson) { location.replace('#/cours'); return; }
  const idx = ORDER.findIndex(o => o.id === id);
  const { line } = ORDER[idx];
  const next = ORDER[idx + 1];
  const n = line.lessons.indexOf(id) + 1;
  const exCount = EXERCISES[id]?.length || 0;

  const examples = ex => `
    <ul class="examples">
      ${ex.map(([es, fr]) => `
        <li>
          ${canSpeak ? `<button class="speak-mini" type="button" data-say="${esc(es)}" aria-label="Écouter">${icon('i-sound')}</button>` : ''}
          <div><div class="es">${esc(es)}</div><div class="fr">${esc(fr)}</div></div>
        </li>`).join('')}
    </ul>`;

  const table = rows => `
    <div class="table-wrap"><table>
      <thead><tr>${rows[0].map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;

  root.innerHTML = `
    <article class="page lesson">
      <a class="back" href="#/cours">${icon('i-back')}Cours</a>
      <span class="label">Línea ${line.n} · estación ${String(n).padStart(2, '0')}</span>
      <div class="page-title"><h1>${esc(lesson.title)}</h1></div>
      ${lesson.fr ? `<p class="subtitle">${esc(lesson.fr)}</p>` : ''}
      <p class="intro">${lesson.intro}</p>
      ${lesson.sections.map(s => s.tip && !s.h
        ? `<div class="tip"><span class="label">Astuce</span>${s.tip}</div>`
        : `<section class="block">
            ${s.h ? `<h2>${s.h}</h2>` : ''}
            ${s.p ? `<p>${s.p}</p>` : ''}
            ${s.table ? table(s.table) : ''}
            ${s.ex ? examples(s.ex) : ''}
          </section>`).join('')}
      ${exCount ? `<a class="btn btn-primary" href="#/exercices/${id}">Faire les exercices (${exCount})</a>` : ''}
      ${next ? `<a class="btn btn-quiet" href="#/cours/${next.id}">Cours suivant : ${esc(LESSONS[next.id].title)}</a>` : ''}
    </article>`;
  bindSpeak(root, speak);
}
