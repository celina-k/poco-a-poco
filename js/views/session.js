// Session de cartes : on lit le mot (ou on l'écoute), on tape la réponse, la carte se retourne et corrige.
// Modes : 'review' (révision du jour), 'practice' (entraînement libre), 'learn' (découverte : on recopie),
// 'copy' (recopier librement), 'test' (examen : pas de correction avant la fin), 'dictee' (on écoute).

import { grade, diffHtml, esc, VERDICT } from '../grade.js';
import { speak, canSpeak } from '../speech.js';
import { icon, lineDot } from '../ui.js';
import { THEME_BY_ID } from '../data/vocab.js';
import { get } from '../storage.js';

const verdictHtml = state => `${icon(VERDICT[state][0])}${VERDICT[state][1]}`;

/**
 * @param {HTMLElement} root
 * @param {{ items: object[], mode: string, exitHref: string,
 *           onAnswer?: (word, state, firstTry) => void,
 *           done: (stats) => { title?: string, text: string, actions: string } }} opts
 */
export function cardSession(root, opts) {
  document.body.classList.add('in-session');
  const { mode } = opts;
  const copying = mode === 'learn' || mode === 'copy';
  const testing = mode === 'test';
  const mistakes = [];
  const queue = opts.items.map(w => ({ w, retry: false }));
  const stats = { correct: 0, total: 0 };
  let pos = 0, checked = false;

  root.innerHTML = `
    <div class="session">
      <div class="session-top">
        <a class="icon-btn" href="${opts.exitHref}" aria-label="Quitter">${icon('i-x')}</a>
        <div class="track"><i></i></div>
        <span class="count"></span>
      </div>
      <form class="session-body" autocomplete="off" novalidate>
        <div class="deck"><div class="card"><div class="face front"></div><div class="face back"></div></div></div>
        <input class="field" id="answer" type="text" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" enterkeyhint="done"
          aria-label="${copying ? 'Recopie le mot en espagnol' : 'Ta réponse en espagnol'}" placeholder="${copying ? 'Recopie le mot…' : 'En espagnol…'}">
        <div class="actions${copying ? ' single' : ''}">
          ${copying ? '' : '<button class="btn btn-quiet dunno" type="button">Je ne sais pas</button>'}
          <button class="btn btn-primary submit" type="submit" disabled></button>
        </div>
      </form>
    </div>`;

  const $ = sel => root.querySelector(sel);
  const form = $('form'), input = $('#answer'), submit = $('.submit'), actions = $('.actions');
  const card = $('.card'), front = $('.front'), back = $('.back'), deck = $('.deck');

  function setButton(label) { submit.innerHTML = `${label} <span class="kbd">Entrée</span>`; }

  function render() {
    const { w } = queue[pos];
    const theme = THEME_BY_ID[w.theme];
    const tag = `<span class="tag">${lineDot(theme.c, theme.n)}<span>${esc(theme.name)}</span></span>`;
    const listen = canSpeak ? `<button class="speak-mini" type="button" data-say="${esc(w.es)}" aria-label="Écouter">${icon('i-sound')}</button>` : '';
    $('.count').textContent = `${pos + 1}/${queue.length}`;
    $('.track i').style.width = `${(pos / queue.length) * 100}%`;

    card.style.transition = 'none';
    card.classList.remove('flipped');
    void card.offsetWidth;
    card.style.transition = '';
    back.innerHTML = '';

    if (copying) {
      front.innerHTML = `
        <div class="corner">${tag}${listen}</div>
        <div class="word es">${esc(w.es)}</div>
        <div class="word-sub">${esc(w.fr)}</div>
        ${w.note ? `<div class="note">${esc(w.note)}</div>` : ''}
        ${w.ex ? `<div class="example"><p>${esc(w.ex)}</p><small>${esc(w.exfr)}</small></div>` : ''}
        <div class="verdict"></div>`;
      speak(w.es);
    } else if (mode === 'dictee') {
      front.innerHTML = `
        <div class="corner">${tag}</div>
        <button class="say big" type="button" data-say="${esc(w.es)}">${icon('i-sound')}Écouter</button>
        <button class="say" type="button" data-say="${esc(w.es)}" data-rate="0.6">Plus lentement</button>
        <div class="hint">Écris ce que tu entends</div>`;
      setTimeout(() => speak(w.es), 250);
    } else {
      front.innerHTML = `
        <div class="corner">${tag}</div>
        <div class="word">${esc(w.fr)}</div>
        <div class="hint">${testing ? 'Examen · pas de correction avant la fin' : 'Écris-le en espagnol'}</div>`;
    }

    deck.classList.remove('enter'); void deck.offsetWidth; deck.classList.add('enter');
    input.value = ''; input.className = 'field';
    actions.classList.remove('checked');
    setButton(testing ? (pos + 1 < queue.length ? 'Suivant' : 'Terminer') : 'Vérifier'); submit.disabled = true;
    checked = false;
    input.focus({ preventScroll: true });
  }

  function check(given) {
    const item = queue[pos], { w } = item;
    const r = given === null ? { state: 'ko', g: '' } : grade(given, w.answers, { strictAccents: get().settings.strictAccents });

    let detail = '';
    if (r.why === 'accent') detail = `Attention à l'accent : ${diffHtml(r.g, r.a)}`;
    else if (r.state === 'almost') detail = `N'oublie pas l'article : <b>${esc(w.es)}</b>`;
    else if (r.state === 'ko' && r.g) detail = `Tu as écrit : <del>${esc(r.g)}</del>`;

    if (testing) {
      // Examen : on note sans montrer la correction, et on passe directement au mot suivant.
      stats.total++;
      if (r.state !== 'ko') stats.correct++;
      if (r.state !== 'ok') mistakes.push({ w, given: given || '', state: r.state });
      opts.onAnswer?.(w, r.state, true);
      pos++;
      if (pos < queue.length) render(); else finish();
      return;
    }

    if (copying) {
      const v = front.querySelector('.verdict');
      v.className = 'verdict ' + r.state;
      v.innerHTML = verdictHtml(r.state);
    } else {
      back.innerHTML = `
        <div class="corner"><span class="tag">${lineDot(THEME_BY_ID[w.theme].c, THEME_BY_ID[w.theme].n)}<span>${esc(THEME_BY_ID[w.theme].name)}</span></span>
          ${canSpeak ? `<button class="speak-mini" type="button" data-say="${esc(w.es)}" aria-label="Écouter">${icon('i-sound')}</button>` : ''}</div>
        <div class="word es">${esc(w.es)}</div>
        <div class="word-sub">${esc(w.fr)}</div>
        ${w.note ? `<div class="note">${esc(w.note)}</div>` : ''}
        <div class="typed">${detail}</div>
        ${w.ex ? `<div class="example"><p>${esc(w.ex)}</p><small>${esc(w.exfr)}</small></div>` : ''}
        <div class="verdict ${r.state}">${verdictHtml(r.state)}</div>`;
      card.classList.add('flipped');
    }

    if (!item.retry) {
      stats.total++;
      if (r.state !== 'ko') stats.correct++;
    }
    opts.onAnswer?.(w, r.state, !item.retry);
    // Une carte ratée revient une fois en fin de session.
    if (r.state === 'ko' && !item.retry && mode !== 'dictee') queue.push({ w, retry: true });
    if (r.state === 'ko') navigator.vibrate?.([10, 40, 10]);

    // Le champ garde le focus : le clavier du téléphone reste ouvert, Entrée passe à la suite.
    input.className = 'field ' + r.state;
    lockedValue = input.value;
    actions.classList.add('checked');
    setButton('Continuer'); submit.disabled = false;
    checked = true;
    input.focus({ preventScroll: true });
  }

  function finish() {
    $('.track i').style.width = '100%';
    $('.count').textContent = `${queue.length}/${queue.length}`;
    const d = opts.done(stats, mistakes);
    form.outerHTML = `
      <div class="done-state">
        <div class="big" aria-hidden="true"></div>
        <h2>${d.title || '¡Hecho!'}</h2>
        <p>${d.text}</p>
        ${d.extra || ''}
        ${d.actions}
      </div>`;
    root.querySelector('.done-state .btn')?.focus();
  }

  let lockedValue = '';
  input.addEventListener('input', () => {
    if (checked) input.value = lockedValue; // réponse figée après correction
    else submit.disabled = !input.value.trim();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (checked) {
      pos++;
      if (pos < queue.length) render(); else finish();
    } else if (input.value.trim()) {
      check(input.value);
    }
  });
  $('.dunno')?.addEventListener('click', () => { if (!checked) check(null); });
  root.firstElementChild.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); speak(b.dataset.say, b.dataset.rate ? Number(b.dataset.rate) : 0.9); }
  });

  render();
  return () => { window.speechSynthesis?.cancel(); };
}
