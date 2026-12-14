// Accueil : la semaine en stations, la révision du jour, le cours en cours, les raccourcis.

import { get, today, addDays } from '../storage.js';
import { dueIds, difficulty } from '../srs.js';
import { LINES } from '../data/lessons.js';
import { icon, lineDot, plural } from '../ui.js';
import { esc } from '../grade.js';
import { currentLesson, lineList } from './lessons.js';
import { practiceTiles } from './practice.js';

const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

function weekStations() {
  const s = get(), t = today();
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  const monday = addDays(t, -todayIdx);
  const firstDay = Object.keys(s.days).sort()[0] || t;
  let count = 0;
  const html = DAYS.map((d, i) => {
    const date = addDays(monday, i);
    const active = !!s.days[date];
    if (active) count++;
    let cls;
    if (date === t) cls = active ? 'today done' : 'today';
    else if (date > t || date < firstDay) cls = 'future';
    else cls = active ? 'done' : 'missed';
    return `<div class="st ${cls}"><i></i>${d}</div>`;
  }).join('');
  return { html, count, todayIdx };
}

export function homeView(root) {
  const s = get();
  const now = new Date();
  const weekday = now.toLocaleDateString('es-ES', { weekday: 'long' });
  const dayMonth = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
  const h = now.getHours();
  const greet = h < 12 ? 'Buenos días.' : h < 20 ? 'Buenas tardes.' : 'Buenas noches.';
  const week = weekStations();

  const due = dueIds();
  const diff = difficulty(due);
  const learned = Object.keys(s.words).length;
  const tomorrow = addDays(today(), 1);
  const dueTomorrow = Object.values(s.words).filter(w => w.due === tomorrow).length;

  let review;
  if (due.length) {
    const minutes = Math.max(1, Math.round(due.length * 15 / 60));
    review = `
      <span class="label">Repaso del día</span>
      <div class="review-num"><strong>${due.length}</strong><span>${due.length > 1 ? 'cartes à revoir' : 'carte à revoir'}<br>≈ ${minutes} min</span></div>
      <div class="mix" aria-hidden="true">
        ${diff.hard ? `<i style="flex:${diff.hard};background:var(--ko)"></i>` : ''}
        ${diff.mid ? `<i style="flex:${diff.mid};background:var(--warn)"></i>` : ''}
        ${diff.easy ? `<i style="flex:${diff.easy};background:var(--ok)"></i>` : ''}
      </div>
      <div class="legend">
        ${diff.hard ? `<span style="--c:var(--ko)">${diff.hard} à consolider</span>` : ''}
        ${diff.mid ? `<span style="--c:var(--warn)">${diff.mid} en cours</span>` : ''}
        ${diff.easy ? `<span style="--c:var(--ok)">${diff.easy} presque sues</span>` : ''}
      </div>
      <a class="btn btn-primary" href="#/revision">Commencer la révision</a>`;
  } else if (!learned) {
    review = `
      <span class="label">Bienvenido</span>
      <h2 style="margin:8px 0 16px">Commence par tes premiers mots</h2>
      <a class="btn btn-primary" href="#/cartes/saludos/apprendre">Apprendre mes 8 premiers mots</a>`;
  } else {
    review = `
      <span class="label">Repaso del día</span>
      <div class="review-num"><strong>0</strong><span>carte à revoir<br>Tout est à jour</span></div>
      <p class="intro" style="margin-bottom:16px">${dueTomorrow ? `Demain : ${plural(dueTomorrow, 'carte', 'cartes')}.` : 'Rien de prévu demain.'}</p>
      <a class="btn btn-quiet" href="#/cartes">Apprendre de nouveaux mots</a>`;
  }

  const cur = currentLesson();
  const line = cur ? cur.line : LINES[LINES.length - 1];

  root.innerHTML = `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-top">
          <div class="date-big">${weekday}<span>${dayMonth}</span></div>
          <a class="icon-btn" href="#/reglages" aria-label="Réglages">${icon('i-gear')}</a>
        </div>
        <p class="greet">${greet}</p>
        <div class="rail-wrap">
          <div class="rail"></div>
          <div class="rail-fill" style="width:calc((100% - 100% / 7) * ${week.todayIdx / 6})"></div>
          <div class="stations">${week.html}</div>
        </div>
        <div class="week-meta"><span>Tu semana</span><span>${week.count} de 7 días</span></div>
      </div>
    </section>
    <div class="page">
      <section class="block">${review}</section>
      <section class="block">
        <div class="line-head">${lineDot(line.c, line.n)}<b>Línea ${line.n} · ${esc(line.name)}</b></div>
        ${lineList(line, { resume: true })}
        ${cur ? '' : '<p class="intro" style="margin-top:10px">Toutes les stations sont validées. ¡Enhorabuena!</p>'}
      </section>
      <div class="sub-head"><span>S'entraîner</span></div>
      ${practiceTiles()}
    </div>`;
}
