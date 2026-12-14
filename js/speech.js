// Prononciation avec la synthèse vocale du navigateur (voix espagnole d'Espagne si disponible).
// Sur téléphone (surtout iPhone), la voix n'est autorisée que si speak() est appelé
// directement pendant un toucher : pas de setTimeout entre le clic et speak().

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
let voice = null;
let current = null; // garde une référence : Chrome peut sinon « oublier » la phrase en cours

const isSpanish = v => (v.lang || '').replace('_', '-').toLowerCase().startsWith('es');

function pickVoice() {
  const voices = speechSynthesis.getVoices();
  voice = voices.find(v => v.lang.replace('_', '-') === 'es-ES') || voices.find(isSpanish) || null;
}

if (canSpeak) {
  pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
  // iPhone : le premier toucher « déverrouille » la synthèse vocale pour la suite.
  const unlock = () => {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    speechSynthesis.speak(u);
    document.removeEventListener('pointerdown', unlock, true);
  };
  document.addEventListener('pointerdown', unlock, true);
}

export function speak(text, rate = 0.9) {
  if (!canSpeak || !text) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES';
  if (voice) u.voice = voice;
  u.rate = rate;
  current = u;
  speechSynthesis.cancel();
  speechSynthesis.resume();
  speechSynthesis.speak(u);
}

/** Pour le diagnostic dans les réglages. */
export function voiceInfo() {
  if (!canSpeak) return { ok: false, text: 'Ce navigateur ne propose pas de synthèse vocale.' };
  pickVoice();
  const all = speechSynthesis.getVoices();
  const es = all.filter(isSpanish);
  if (!all.length) return { ok: null, text: 'Aucune voix chargée pour l\'instant. Appuie sur « Tester la voix ».' };
  if (!es.length) return { ok: false, text: `Aucune voix espagnole installée sur cet appareil (${all.length} voix dans d'autres langues).` };
  return { ok: true, text: `Voix utilisée : ${voice.name} (${voice.lang}) · ${es.length} voix espagnole${es.length > 1 ? 's' : ''} disponible${es.length > 1 ? 's' : ''}.` };
}
