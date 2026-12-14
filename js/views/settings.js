// Réglages : thème, sauvegarde (export / import), réinitialisation.

import { get, setSetting, exportJSON, importJSON, reset, today } from '../storage.js';
import { icon, toast, plural } from '../ui.js';
import { applyTheme } from '../theme.js';
import { speak, voiceInfo } from '../speech.js';

export function settingsView(root) {
  const s = get();
  const learned = Object.keys(s.words).length;
  const days = Object.keys(s.days).length;
  const theme = s.settings.theme;

  root.innerHTML = `
    <div class="page">
      <a class="back" href="#/">${icon('i-back')}Accueil</a>
      <div class="page-title"><h1>Réglages</h1></div>

      <section class="block">
        <h2>Apparence</h2>
        <div class="setting">
          <span class="muted">Thème</span>
          <div class="seg" role="group" aria-label="Thème">
            ${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) =>
              `<button type="button" data-theme-choice="${v}" aria-pressed="${theme === v}">${l}</button>`).join('')}
          </div>
        </div>
      </section>

      <section class="block">
        <h2>Correction</h2>
        <div class="setting">
          <span class="muted">Accents</span>
          <div class="seg" role="group" aria-label="Accents">
            <button type="button" data-accents="tolerant" aria-pressed="${!s.settings.strictAccents}">Tolérés</button>
            <button type="button" data-accents="strict" aria-pressed="${!!s.settings.strictAccents}">Obligatoires</button>
          </div>
        </div>
        <p class="intro" id="accents-help" style="margin-top:12px"></p>
      </section>

      <section class="block">
        <h2>Voz</h2>
        <button class="btn btn-quiet" type="button" id="test-voice">${icon('i-sound')}Tester la voix</button>
        <p class="intro" id="voice-info" style="margin-top:12px"></p>
      </section>

      <section class="block">
        <h2>Ma progression</h2>
        <p class="intro">${plural(learned, 'mot appris', 'mots appris')} · ${plural(days, 'jour de travail', 'jours de travail')}.</p>
      </section>

      <section class="block">
        <h2>Sauvegarde</h2>
        <p class="intro" style="margin-bottom:14px">Ta progression est enregistrée dans ce navigateur. Exporte-la de temps en temps pour la garder en sécurité, ou pour la transférer sur un autre appareil.</p>
        <div class="btn-row">
          <button class="btn btn-quiet" type="button" id="export">Exporter ma progression</button>
          <label class="btn btn-quiet" for="import-file">Importer une sauvegarde</label>
          <input class="sr-only" type="file" id="import-file" accept="application/json,.json">
        </div>
      </section>

      <section class="block">
        <h2>Synchronisation</h2>
        <p class="intro">Bientôt : ta progression se synchronisera automatiquement entre ton téléphone et ton ordinateur.</p>
      </section>

      <section class="block">
        <h2>Recommencer à zéro</h2>
        <p class="intro" style="margin-bottom:14px">Efface tous les mots appris, les scores et l'historique. Pense à exporter avant.</p>
        <button class="btn btn-danger" type="button" id="reset">Effacer ma progression</button>
      </section>
    </div>`;

  root.querySelectorAll('[data-theme-choice]').forEach(b => b.addEventListener('click', () => {
    setSetting('theme', b.dataset.themeChoice);
    applyTheme();
    root.querySelectorAll('[data-theme-choice]').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));

  const showVoice = () => { root.querySelector('#voice-info').textContent = voiceInfo().text; };
  showVoice();
  setTimeout(showVoice, 800); // les voix se chargent parfois après coup
  root.querySelector('#test-voice').addEventListener('click', () => {
    speak('Hola, ¿qué tal? Estoy aprendiendo español.');
    showVoice();
  });

  const accentsHelp = () => {
    root.querySelector('#accents-help').textContent = get().settings.strictAccents
      ? 'Un accent oublié (estas au lieu de estás) compte comme une erreur : la carte revient le lendemain.'
      : 'Un accent oublié compte comme « presque » : la réponse est acceptée et la lettre fautive est signalée.';
  };
  accentsHelp();
  root.querySelectorAll('[data-accents]').forEach(b => b.addEventListener('click', () => {
    setSetting('strictAccents', b.dataset.accents === 'strict');
    root.querySelectorAll('[data-accents]').forEach(x => x.setAttribute('aria-pressed', x === b));
    accentsHelp();
  }));

  root.querySelector('#export').addEventListener('click', () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `poco-a-poco-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Sauvegarde téléchargée');
  });

  root.querySelector('#import-file').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      importJSON(await file.text());
      applyTheme();
      toast('Progression importée');
      settingsView(root);
    } catch {
      toast('Ce fichier n\'est pas une sauvegarde valide');
    }
  });

  root.querySelector('#reset').addEventListener('click', () => {
    if (confirm('Effacer toute ta progression ? Cette action est définitive.')) {
      reset();
      toast('Progression effacée');
      settingsView(root);
    }
  });
}
