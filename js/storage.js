// Progression stockée dans le navigateur (localStorage).
// Chaque élément porte un horodatage `u` pour permettre plus tard la synchronisation entre appareils.

const KEY = 'pocoapoco:v1';
const listeners = new Set();

function blank() {
  return { v: 1, words: {}, lessons: {}, days: {}, settings: { theme: 'auto', strictAccents: false }, u: 0 };
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && data.v === 1) return { ...blank(), ...data, settings: { ...blank().settings, ...data.settings } };
  } catch { /* données illisibles : on repart de zéro */ }
  return blank();
}

let state = load();

export const get = () => state;

export function save() {
  state.u = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* stockage plein ou désactivé */ }
  listeners.forEach(fn => fn(state));
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

/** Date locale au format AAAA-MM-JJ. */
export function today(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}

export function addDays(iso, n) {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return today(d);
}

/** Note qu'on a travaillé aujourd'hui (pour la ligne de la semaine). */
export function markActivity() {
  const t = today();
  state.days[t] = (state.days[t] || 0) + 1;
}

export function setSetting(key, value) {
  state.settings[key] = value;
  save();
}

export function exportJSON() { return JSON.stringify(state, null, 2); }

export function importJSON(text) {
  const data = JSON.parse(text);
  if (!data || data.v !== 1 || typeof data.words !== 'object') throw new Error('Fichier invalide');
  state = { ...blank(), ...data, settings: { ...blank().settings, ...data.settings } };
  save();
}

export function reset() {
  const theme = state.settings.theme;
  state = blank();
  state.settings.theme = theme;
  save();
}
