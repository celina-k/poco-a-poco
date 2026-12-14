// Prononciation avec la synthèse vocale du navigateur (voix espagnole d'Espagne si disponible).

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
let voice = null;
let current = null; // garde une référence : Chrome peut sinon « oublier » la phrase en cours

function pickVoice() {
  const voices = speechSynthesis.getVoices();
  voice = voices.find(v => v.lang === 'es-ES') || voices.find(v => v.lang?.replace('_', '-').startsWith('es')) || null;
}

if (canSpeak) {
  pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

export function speak(text, rate = 0.9) {
  if (!canSpeak || !text) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES';
  if (voice) u.voice = voice;
  u.rate = rate;
  current = u;
  const go = () => { speechSynthesis.resume(); speechSynthesis.speak(u); };
  // Annuler puis parler tout de suite échoue parfois sur Chrome / Android : petite pause si quelque chose est en cours.
  if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 60); }
  else go();
}
