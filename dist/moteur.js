// Règles de l’examen et suivi. Fonctions pures, testées dans tests/.
(function (g) {
const THEMES = { L: "Circulation routière", C: "Le conducteur", R: "La route", U: "Les autres usagers", D: "Notions diverses", A: "Premiers secours", P: "Prendre et quitter son véhicule", M: "Mécanique et équipements", S: "Sécurité du passager et du véhicule", E: "Environnement" };
// Répartition la plus souvent citée. La répartition officielle n’est pas publiée.
const QUOTA = { C: 10, U: 5, L: 4, R: 4, M: 4, E: 3, D: 3, S: 3, P: 3, A: 1 };
const melange = (l, h = Math.random) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Les questions les moins vues passent d’abord : six examens complets avant la première répétition.
const examen = (qs, vu = {}, h) => melange(Object.entries(QUOTA).flatMap(([t, n]) => melange(qs.filter(q => q.t === t), h).sort((a, b) => (vu[a.id]?.n || 0) - (vu[b.id]?.n || 0)).slice(0, n)), h).map(q => q.id);
const lettres = o => { let i = 0; return o.map(x => x[0] === "#" ? "" : "ABCDEF"[i++]); };
// Les propositions changent de place, sauf les nombres, oui/non et les questions en deux parties.
const FIXE = /^(#|oui$|non$|\d|environ \d|aucun de|rien de|immédiat)/;
const presente = (q, h) => { if (q.o.some(x => FIXE.test(x))) return { o: q.o, b: q.b }; const l = melange(q.o.map((x, i) => [x, q.b.includes("ABCDEF"[i])]), h); return { o: l.map(x => x[0]), b: l.map((x, i) => x[1] ? "ABCDEF"[i] : "").join("") }; };
const juste = (b, r) => [...b].sort().join("") === [...r].sort().join("");
const note = (vu, id, ok, d = Date.now()) => { const v = vu[id] || { n: 0, s: 0, f: 0 }; vu[id] = { n: v.n + 1, s: ok ? v.s + 1 : 0, f: ok ? (v.s + 1 >= 2 ? 0 : v.f) : 1, d }; return vu; };
// Une question ratée reste à revoir jusqu’à deux bonnes réponses de suite.
const erreurs = (qs, vu) => qs.filter(q => vu[q.id]?.f).sort((a, b) => vu[a.id].d - vu[b.id].d);
const maitrise = (qs, vu) => qs.length ? Math.floor(100 * qs.reduce((s, q) => s + Math.min(vu[q.id]?.s || 0, 2) / 2, 0) / qs.length) : 0;
const serie = (qs, vu, n = 10, h) => { const rang = q => { const v = vu[q.id]; return !v ? 1 : v.f ? 0 : 1 + Math.min(v.s, 3); }; return melange(qs, h).sort((a, b) => rang(a) - rang(b)).slice(0, n); };
const suite = ex => { let n = 0; for (let i = ex.length - 1; i >= 0 && ex[i].n >= 35; i--) n++; return n; };
g.Moteur = { THEMES, QUOTA, melange, examen, lettres, presente, juste, note, erreurs, maitrise, serie, suite };
})(typeof window !== "undefined" ? window : globalThis);
