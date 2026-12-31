# Trente-cinq

Site d'entraînement au code de la route (permis B). Il s'installe sur le téléphone et marche sans internet.

**En ligne : https://trente-cinq.chartreuse-bank-0f4.workers.dev**

![Écrans](captures/ecrans.png)

## Ce qu'on peut faire

- Passer un examen blanc : 40 questions, 35 bonnes réponses pour réussir, 20 secondes par question
- S'entraîner par thème, avec la correction tout de suite
- Apprendre les panneaux
- Reprendre ses erreurs : une question sort de la liste après deux bonnes réponses de suite
- Suivre ses résultats avec une courbe

Il y a 246 questions, chacune avec une image et une explication. Les images sont dessinées en SVG.

Les résultats restent dans le téléphone, il n'y a ni compte ni serveur.

## Organisation

- `questions/` : les questions, un fichier par thème
- `dist/` : le site
- `dist/moteur.js` : tirage des examens, correction et suivi
- `tools/assembler.mjs` : réunit les questions dans un seul fichier

## Lancer les tests

```
npm test
```

## Limite

Les questions n'ont pas été relues par un enseignant de la conduite. Ce ne sont pas celles de l'examen officiel.

## Outils

JavaScript, HTML, CSS, Node.js pour les tests, Cloudflare Workers
