// Écrans du vocabulaire : liste des thèmes, un thème, découverte, entraînement, révision du jour, dictée.

import { THEMES, THEME_BY_ID, WORDS, WORD_BY_ID } from '../data/vocab.js';
import { get, save, markActivity } from '../storage.js';
import { dueIds, learn, record } from '../srs.js';
import { speak, canSpeak } from '../speech.js';
import { esc } from '../grade.js';
import { icon, lineDot, shuffle, plural, bindSpeak } from '../ui.js';
import { cardSession } from './session.js';

const NEW_PER_SESSION = 8;

function themeStats(theme) {
  const words = get().words;
  const list = WORDS.filter(w => w.theme === theme.id);
  const learned = list.filter(w => words[w.id]);
  const mastered = learned.filter(w => words[w.id].box >= 4);
  return { list, learned, mastered, fresh: list.filter(w => !words[w.id]) };
}

/* ---------- #/cartes ---------- */
export function cardsView(root) {
  const due = dueIds().length;
  root.innerHTML = `
    <div class="page">
      <div class="page-title"><h1>Cartes</h1></div>
      ${due ? `<a class="btn btn-primary" href="#/revision">Réviser les ${plural(due, 'carte du jour', 'cartes du jour')}</a>` : ''}
      <div class="rows">
        ${THEMES.map(t => {
          const s = themeStats(t);
          const pct = Math.round((s.learned.length / s.list.length) * 100);
          return `
            <a class="row" href="#/cartes/${t.id}">
              ${lineDot(t.c, t.n)}
              <span class="grow">
                <b>${esc(t.name)}</b>
                <small>${esc(t.fr)} · ${s.learned.length}/${s.list.length} appris${s.mastered.length ? ` · ${s.mastered.length} bien sus` : ''}</small>
                <span class="meter" style="--c:var(${t.c})"><i style="width:${pct}%"></i></span>
              </span>
              ${icon('i-chev')}
            </a>`;
        }).join('')}
      </div>
    </div>`;
}

/* ---------- #/cartes/:id ---------- */
export function themeView(root, id) {
  const t = THEME_BY_ID[id];
  if (!t) { location.replace('#/cartes'); return; }
  const s = themeStats(t);
  const words = get().words;
  const nextNew = Math.min(NEW_PER_SESSION, s.fresh.length);

  root.innerHTML = `
    <div class="page">
      <a class="back" href="#/cartes">${icon('i-back')}Cartes</a>
      <div class="page-title">${lineDot(t.c, t.n)}<h1>${esc(t.name)}</h1></div>
      <p class="subtitle">${esc(t.fr)} · ${s.learned.length}/${s.list.length}</p>
      <div class="btn-row">
        ${nextNew ? `<a class="btn btn-primary" href="#/cartes/${t.id}/apprendre">Apprendre ${plural(nextNew, 'nouveau mot', 'nouveaux mots')}</a>` : ''}
        ${s.learned.length ? `<a class="btn btn-quiet" href="#/cartes/${t.id}/pratique">S'entraîner sur ce thème</a>` : ''}
      </div>
      <section class="block">
        <h2>Les mots</h2>
        <div class="words">
          ${s.list.map(w => {
            const st = words[w.id];
            const box = st ? st.box : 0;
            return `
              <div class="word-row${st ? '' : ' new'}">
                ${canSpeak ? `<button class="speak-mini" type="button" data-say="${esc(w.es)}" aria-label="Écouter ${esc(w.es)}">${icon('i-sound')}</button>` : ''}
                <div class="grow"><div class="es">${esc(w.es)}</div><div class="fr">${esc(w.fr)}</div></div>
                <div class="boxes" title="${st ? `Boîte ${box} sur 5` : 'Pas encore appris'}" aria-label="${st ? `Niveau ${box} sur 5` : 'Pas encore appris'}">
                  ${[1, 2, 3, 4, 5].map(i => `<i class="${i <= box ? 'on' : ''}"></i>`).join('')}
                </div>
              </div>`;
          }).join('')}
        </div>
      </section>
    </div>`;
  bindSpeak(root, speak);
}

/* ---------- #/cartes/:id/apprendre et /pratique ---------- */
export function themeSessionView(root, id, kind) {
  const t = THEME_BY_ID[id];
  if (!t) { location.replace('#/cartes'); return; }
  const s = themeStats(t);
  const back = `#/cartes/${t.id}`;

  if (kind === 'apprendre') {
    const items = s.fresh.slice(0, NEW_PER_SESSION);
    if (!items.length) { location.replace(back); return; }
    return cardSession(root, {
      items, mode: 'learn', exitHref: back,
      onAnswer: (w, state, first) => { if (first) learn(w.id); },
      done: () => {
        const left = themeStats(t).fresh.length;
        return {
          text: `${plural(items.length, 'nouveau mot appris', 'nouveaux mots appris')}. Ils reviendront demain dans ta révision du jour.`,
          actions: `
            ${left ? `<a class="btn btn-primary" href="#/cartes/${t.id}/apprendre" data-reload>Apprendre la suite (${Math.min(NEW_PER_SESSION, left)})</a>` : ''}
            <a class="btn btn-quiet" href="#/">Retour à l'accueil</a>`,
        };
      },
    });
  }

  const items = shuffle(s.learned).slice(0, 15);
  if (!items.length) { location.replace(back); return; }
  return cardSession(root, {
    items, mode: 'practice', exitHref: back,
    onAnswer: (w, state, first) => { if (first) { markActivity(); save(); } },
    done: st => ({
      text: `${st.correct} sur ${st.total} trouvés du premier coup. L'entraînement libre ne change pas ton planning de révision.`,
      actions: `<a class="btn btn-primary" href="${back}">Retour au thème</a><a class="btn btn-quiet" href="#/">Accueil</a>`,
    }),
  });
}

/* ---------- #/revision ---------- */
export function reviewView(root) {
  const ids = dueIds();
  if (!ids.length) {
    root.innerHTML = `
      <div class="session"><div class="done-state">
        <div class="big" aria-hidden="true"></div>
        <h2>Tout est à jour</h2>
        <p>Aucune carte à réviser pour l'instant. Tu peux apprendre de nouveaux mots en attendant.</p>
        <a class="btn btn-primary" href="#/cartes">Apprendre de nouveaux mots</a>
        <a class="btn btn-quiet" href="#/">Accueil</a>
      </div></div>`;
    return;
  }
  const items = shuffle(ids.map(id => WORD_BY_ID[id]).filter(Boolean)).slice(0, 30);
  return cardSession(root, {
    items, mode: 'review', exitHref: '#/',
    onAnswer: (w, state, first) => { if (first) record(w.id, state !== 'ko'); },
    done: st => {
      const left = dueIds().length;
      return {
        text: `${st.correct} sur ${st.total} du premier coup. ${left ? `Il reste ${plural(left, 'carte', 'cartes')} pour aujourd'hui.` : 'Station du jour validée : à demain !'}`,
        actions: left
          ? `<a class="btn btn-primary" href="#/revision" data-reload>Continuer (${left})</a><a class="btn btn-quiet" href="#/">Accueil</a>`
          : `<a class="btn btn-primary" href="#/">Retour à l'accueil</a>`,
      };
    },
  });
}

/* ---------- #/dictee/:theme (ou mes-mots) ---------- */
export function dicteeView(root, themeId = 'mes-mots') {
  const words = get().words;
  let pool;
  if (themeId === 'mes-mots') {
    const learned = WORDS.filter(w => words[w.id]);
    pool = learned.length >= 10 ? learned : [...learned, ...shuffle(WORDS.filter(w => !words[w.id]))].slice(0, 10);
  } else {
    if (!THEME_BY_ID[themeId]) { location.replace('#/pratique/dictee'); return; }
    pool = WORDS.filter(w => w.theme === themeId);
  }
  const items = shuffle(pool).slice(0, 10);
  const back = '#/pratique/dictee';
  return cardSession(root, {
    items, mode: 'dictee', exitHref: back,
    onAnswer: (w, state, first) => { if (first) { markActivity(); save(); } },
    done: st => ({
      text: `${st.correct} sur ${st.total} mots bien écrits.`,
      actions: `<a class="btn btn-primary" href="#/dictee/${themeId}" data-reload>Nouvelle dictée</a><a class="btn btn-quiet" href="${back}">Choisir un autre thème</a>`,
    }),
  });
}
