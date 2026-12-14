// Petits utilitaires d'interface partagés.

export const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

export const lineDot = (c, n) => `<span class="line-dot" style="--c:var(${c})" aria-hidden="true">${n}</span>`;

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let toastTimer;
export function toast(message) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 2600);
}

export const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

/** Les boutons [data-say] prononcent leur texte en espagnol.
 *  L'écouteur va sur la page affichée (pas sur #app, qui reste entre deux pages : sinon les écouteurs s'empilent). */
export function bindSpeak(root, speak) {
  (root.firstElementChild || root).addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); speak(b.dataset.say); }
  });
}
