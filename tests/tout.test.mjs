import { test } from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs";
globalThis.window = globalThis;
for (const f of ["dessins", "questions", "cours", "moteur"]) (0, eval)(readFileSync(new URL(`../dist/${f}.js`, import.meta.url), "utf8"));
const { QUOTA, THEMES, examen, lettres, presente, juste, note, erreurs, maitrise, suite } = Moteur, D = Dessins;
const image = ([k, ...a]) => k === "s" ? D.scene(a[0]) : k === "c" ? D.carrefour(a[0]) : k === "v" ? D.voyant(a[0]) : k === "o" ? D.objets[a[0]](a[1]) : D.montre(...a);
test("chaque question est complète et son image se dessine", () => {
  const ids = new Set(), textes = new Set();
  for (const q of QUESTIONS) {
    const L = lettres(q.o).filter(Boolean); assert.ok(!ids.has(q.id)); ids.add(q.id);
    assert.ok(L.length >= 2 && L.length <= 4, q.id + " nombre de propositions"); assert.ok(q.b.length && [...q.b].every(l => L.includes(l)), q.id + " bonnes réponses");
    assert.ok(q.b.length < L.length, q.id + " doit avoir une proposition fausse"); assert.ok(q.e.length > 20, q.id + " explication");
    const cle = q.q + q.o.join() + JSON.stringify(q.i); assert.ok(!textes.has(cle), q.id + " en double"); textes.add(cle);
    assert.doesNotMatch(image(q.i), /undefined|NaN/, q.id + " image");
  }
});
test("six examens de 40 questions sans aucune répétition", () => {
  const vu = {}, deja = new Set();
  for (let n = 0; n < 6; n++) { const l = examen(QUESTIONS, vu); assert.equal(l.length, 40); for (const [t, k] of Object.entries(QUOTA)) assert.equal(l.filter(i => i[0] === t).length, k); for (const i of l) { assert.ok(!deja.has(i)); deja.add(i); note(vu, i, true); } }
});
test("le mélange des propositions garde les bonnes réponses", () => {
  for (const q of QUESTIONS) for (let i = 0; i < 5; i++) { const p = presente(q), t = (o, b) => { const L = lettres(o); return o.filter((x, i) => L[i] && b.includes(L[i])).sort().join("|"); }; assert.equal(t(p.o, p.b), t(q.o, q.b), q.id); }
});
test("il faut toutes les bonnes réponses, et rien de plus", () => { assert.ok(juste("AC", "CA")); assert.ok(!juste("AC", "A")); assert.ok(!juste("A", "AB")); assert.ok(!juste("A", "")); });
test("une erreur reste à revoir jusqu’à deux réussites de suite", () => {
  const vu = {}, q = [{ id: "a" }]; note(vu, "a", false); assert.equal(erreurs(q, vu).length, 1); note(vu, "a", true); assert.equal(erreurs(q, vu).length, 1); assert.equal(maitrise(q, vu), 50); note(vu, "a", true); assert.equal(erreurs(q, vu).length, 0); assert.equal(maitrise(q, vu), 100);
});
test("trois examens réussis de suite", () => { assert.equal(suite([{ n: 36 }, { n: 34 }, { n: 35 }, { n: 40 }]), 2); assert.equal(suite([]), 0); });
test("cours et panneaux complets", () => { for (const t in THEMES) { assert.ok(COURS[t].length); for (const [, , i] of COURS[t]) if (i) assert.doesNotMatch(image(i), /undefined|NaN/); } for (const [, l] of FAMILLES) for (const p of l) assert.ok(D.P[p], p); });
