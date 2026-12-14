// Écrans des exercices : liste et session d'exercices d'un cours.

import { LESSONS } from '../data/lessons.js';
import { EXERCISES, LABELS } from '../data/exercises.js';
import { get, save, markActivity } from '../storage.js';
import { grade, diffHtml, esc, VERDICT } from '../grade.js';
import { speak, canSpeak } from '../speech.js';
import { icon, shuffle } from '../ui.js';

const PASS = 0.6;

/* ---------- #/exercices/:id ---------- */
export function exerciseSessionView(root, id) {
  const lesson = LESSONS[id];
  const all = EXERCISES[id];
  if (!lesson || !all?.length) { location.replace('#/exercices'); return; }
  document.body.classList.add('in-session');

  const items = shuffle(all);
  let pos = 0, checked = false, correct = 0;

  root.innerHTML = `
    <div class="session">
      <div class="session-top">
        <a class="icon-btn" href="#/cours/${id}" aria-label="Quitter">${icon('i-x')}</a>
        <div class="track"><i></i></div>
        <span class="count"></span>
      </div>
      <form class="session-body" autocomplete="off" novalidate>
        <span class="label ex-label"></span>
        <div class="ex-head"></div>
        <label class="label" for="ex-answer">Ta réponse</label>
        <input class="field" id="ex-answer" type="text" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" enterkeyhint="done" placeholder="…">
        <div class="correction" role="status" aria-live="polite"></div>
        <div class="spacer"></div>
        <button class="btn btn-primary submit" type="submit" disabled></button>
      </form>
    </div>`;

  const $ = sel => root.querySelector(sel);
  const form = $('form'), input = $('#ex-answer'), submit = $('.submit'), corr = $('.correction');
  const setButton = label => { submit.innerHTML = `${label} <span class="kbd">Entrée</span>`; };

  function render() {
    const x = items[pos];
    $('.count').textContent = `${pos + 1}/${items.length}`;
    $('.track i').style.width = `${(pos / items.length) * 100}%`;
    $('.ex-label').textContent = x.l || LABELS[x.t];

    let head = '';
    if (x.t === 'dict') {
      head = canSpeak
        ? `<div class="btn-row"><button class="say big" type="button" data-say="${esc(x.a)}">${icon('i-sound')}Écouter</button>
           <button class="say" type="button" data-say="${esc(x.a)}" data-rate="0.6">Plus lentement</button></div>`
        : `<p class="muted">La synthèse vocale n'est pas disponible sur ce navigateur.</p>`;
      setTimeout(() => speak(x.a), 250);
    } else if (x.t === 'fill') {
      head = `
        ${x.h ? `<div class="plate"><b>${esc(x.h)}</b></div>` : ''}
        <p class="prompt">${esc(x.q).replace('___', '<span class="gap">&nbsp;</span>')}</p>
        ${x.tr ? `<div class="translation">${esc(x.tr)}</div>` : ''}`;
    } else {
      head = `<p class="prompt">${esc(x.q)}</p>`;
    }
    $('.ex-head').innerHTML = head;

    input.value = ''; input.className = 'field'; input.readOnly = false;
    corr.className = 'correction'; corr.innerHTML = '';
    setButton('Vérifier'); submit.disabled = true;
    checked = false;
    input.focus({ preventScroll: true });
  }

  function check() {
    const x = items[pos];
    const answers = [].concat(x.a);
    const r = grade(input.value, answers, { strictAccents: get().settings.strictAccents });
    const title = r.why === 'accent'
      ? (r.state === 'ko' ? 'Accent manquant' : 'Presque : attention à l\'accent')
      : { ok: '¡Perfecto!', almost: 'Presque : il manque l\'article', ko: 'Pas tout à fait' }[r.state];
    let body = '';
    if (r.why === 'accent') body += `<span class="diff">${diffHtml(r.g, r.a)}</span>`;
    else if (r.state === 'almost') body += `<span class="diff">${esc(r.a)}</span>`;
    else if (r.state === 'ko') body += `<span class="diff"><del>${esc(r.g)}</del> → ${esc(answers[0])}</span>`;
    if (x.w) body += `<span>${x.w}</span>`;
    if (r.state !== 'ko') correct++; else navigator.vibrate?.([10, 40, 10]);

    input.className = 'field ' + r.state; input.readOnly = true;
    corr.className = 'correction ' + r.state;
    corr.innerHTML = `<span class="title">${icon(VERDICT[r.state][0])}${title}</span>${body}`;
    setButton('Continuer');
    checked = true;
    submit.focus({ preventScroll: true });
  }

  function finish() {
    const score = correct / items.length;
    const s = get();
    const prev = s.lessons[id] || {};
    s.lessons[id] = { done: !!prev.done || score >= PASS, best: Math.max(prev.best ?? 0, score), u: Date.now() };
    markActivity(); save();
    const passed = score >= PASS;
    $('.track i').style.width = '100%';
    form.outerHTML = `
      <div class="done-state">
        <div class="big" aria-hidden="true"></div>
        <h2>${correct}/${items.length}</h2>
        <p>${passed ? 'Station validée ! Tu peux passer au cours suivant.' : 'Encore un effort : relis le cours et réessaie, il faut 60 % pour valider la station.'}</p>
        <a class="btn btn-primary" href="#/exercices/${id}" data-reload>Recommencer</a>
        <a class="btn btn-quiet" href="#/cours/${id}">Revoir le cours</a>
        <a class="btn btn-quiet" href="#/">Accueil</a>
      </div>`;
  }

  input.addEventListener('input', () => { if (!checked) submit.disabled = !input.value.trim(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (checked) { pos++; if (pos < items.length) render(); else finish(); }
    else if (input.value.trim()) check();
  });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); speak(b.dataset.say, b.dataset.rate ? Number(b.dataset.rate) : 0.9); }
  });

  render();
  return () => { window.speechSynthesis?.cancel(); };
}
