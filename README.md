# Poco a Poco

Appli web pour apprendre l'espagnol (niveau A1-A2, espagnol d'Espagne) : cartes de vocabulaire avec répétition espacée, cours de grammaire, exercices et dictée. On répond toujours en écrivant au clavier.

## Lancer en local

Les modules JavaScript ne fonctionnent pas en ouvrant `index.html` directement : il faut un petit serveur.

```sh
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Organisation

| Dossier / fichier | Rôle |
|---|---|
| `js/data/vocab.js` | Vocabulaire par thème : `[français, espagnol, note, exemple, traduction]` |
| `js/data/lessons.js` | Cours (lignes et stations) |
| `js/data/exercises.js` | Exercices par cours |
| `js/views/` | Écrans (accueil, cartes, cours, exercices, réglages) |
| `js/srs.js` | Répétition espacée (Leitner, 5 boîtes : 1, 2, 4, 8, 16 jours) |
| `js/grade.js` | Correction (accent oublié ou article oublié = « presque ») |
| `js/storage.js` | Progression dans le navigateur (localStorage) |
| `sw.js` | Hors ligne. Incrémenter `VERSION` quand on ajoute un fichier. |

Pour ajouter du contenu, il suffit de modifier les fichiers de `js/data/`.

## À venir

- Synchronisation de la progression entre téléphone et ordinateur (Supabase)
- Publication sur GitHub Pages
