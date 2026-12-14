// Répétition espacée : système de Leitner à 5 boîtes.
// Boîte 1 = à revoir demain, 2 = dans 2 jours, 3 = 4 jours, 4 = 8 jours, 5 = 16 jours.
// Bonne réponse : on monte d'une boîte. Mauvaise réponse : retour en boîte 1.

import { get, save, today, addDays, markActivity } from './storage.js';

export const INTERVALS = [0, 1, 2, 4, 8, 16];

export const wordState = id => get().words[id];
export const isLearned = id => !!get().words[id];

/** Un mot découvert entre dans la boîte 1 : première révision demain. */
export function learn(id) {
  const words = get().words;
  if (!words[id]) words[id] = { box: 1, due: addDays(today(), 1), right: 0, wrong: 0, u: Date.now() };
  markActivity();
  save();
}

/** Enregistre une réponse en révision. */
export function record(id, ok) {
  const words = get().words;
  const w = words[id] || (words[id] = { box: 1, due: today(), right: 0, wrong: 0 });
  if (ok) {
    w.box = Math.min(5, w.box + 1);
    w.right++;
  } else {
    w.box = 1;
    w.wrong++;
  }
  w.due = addDays(today(), INTERVALS[w.box]);
  w.u = Date.now();
  markActivity();
  save();
}

/** Identifiants des mots à réviser aujourd'hui (ou en retard). */
export function dueIds() {
  const t = today();
  return Object.entries(get().words).filter(([, w]) => w.due <= t).map(([id]) => id);
}

/** Répartition des mots par difficulté : boîte 1, boîtes 2-3, boîtes 4-5. */
export function difficulty(ids) {
  const words = get().words;
  const out = { hard: 0, mid: 0, easy: 0 };
  for (const id of ids) {
    const b = words[id]?.box || 1;
    if (b <= 1) out.hard++; else if (b <= 3) out.mid++; else out.easy++;
  }
  return out;
}
