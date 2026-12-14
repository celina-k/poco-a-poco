// Correction des réponses tapées au clavier.
// - Réponse exacte : « ok »
// - Seuls les accents diffèrent (á, é, ñ…) : « almost », ou « ko » si les accents sont obligatoires (réglage)
// - Article oublié (manzana au lieu de la manzana) : « almost »
// - Sinon : « ko »
// La ponctuation (¿ ? ¡ ! . ,) et les majuscules sont ignorées.

export const stripAccents = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => s.toLowerCase().replace(/[¿?¡!.,;:«»"()…]/g, ' ').replace(/\s+/g, ' ').trim();
const ARTICLE = /^(el|la|los|las|un|una|unos|unas)\s+/;

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Surligne dans la bonne réponse les lettres qui diffèrent de ce qui a été tapé. */
export function diffHtml(given, right) {
  let out = '';
  for (let i = 0; i < right.length; i++) out += given[i] === right[i] ? esc(right[i]) : `<mark>${esc(right[i])}</mark>`;
  return out;
}

/**
 * @param {string} given réponse tapée
 * @param {string|string[]} answers réponse(s) acceptée(s)
 * @param {{ strictAccents?: boolean }} opts accents obligatoires : un accent oublié devient une erreur
 */
export function grade(given, answers, opts = {}) {
  const list = [].concat(answers);
  const g = clean(given);
  for (const a of list) if (clean(a) === g) return { state: 'ok', g, a };
  for (const a of list) if (stripAccents(clean(a)) === stripAccents(g)) return { state: opts.strictAccents ? 'ko' : 'almost', why: 'accent', g, a: clean(a) };
  for (const a of list) {
    const full = clean(a), bare = full.replace(ARTICLE, '');
    if (bare !== full && stripAccents(bare) === stripAccents(g)) return { state: 'almost', why: 'article', g, a };
  }
  return { state: 'ko', g, a: list[0] };
}

export const VERDICT = {
  ok: ['i-check', 'Correct'],
  almost: ['i-alert', 'Presque'],
  ko: ['i-alert', 'À revoir'],
};
