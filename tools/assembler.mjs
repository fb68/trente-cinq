// Réunit questions/*.js dans dist/questions.js.
// Format d’une question : [énoncé, propositions, bonnes lettres, explication, image].
//   Une proposition qui commence par « # » est une sous-question, sans lettre.
//   Image : ["s",{...}] vue du volant, ["c",{...}] carrefour, ["v","nom"] voyant, ["o","nom",option] objet, ["m","panneau",...] panneaux.
// L’identifiant vient de la position : toujours ajouter à la fin d’un fichier, ne jamais supprimer ni réordonner.
import { writeFileSync } from "node:fs";
const tout = [];
for (const t of "LCRUDAPMSE") {
  const { default: l } = await import(`../questions/${t}.js`);
  l.forEach(([q, o, b, e, i], n) => tout.push({ id: t + (n + 1), t, q, o, b, e, i }));
}
writeFileSync(new URL("../dist/questions.js", import.meta.url), "window.QUESTIONS=" + JSON.stringify(tout) + ";\n");
console.log(tout.length + " questions");
