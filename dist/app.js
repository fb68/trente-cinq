/* Trente-cinq : écrans et déroulement */
const { THEMES, QUOTA, examen, lettres, presente, juste, note, erreurs, maitrise, serie, suite, melange } = Moteur, D = Dessins, QS = window.QUESTIONS;
const PARID = Object.fromEntries(QS.map(q => [q.id, q])), CLE = "trente-cinq-1", $ = s => document.querySelector(s), app = $("#app");
let etat = { vu: {}, ex: [], voix: true, exam: null };
try { etat = { ...etat, ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch {}
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch {} };
const h = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const image = ([k, ...a]) => k === "s" ? D.scene(a[0]) : k === "c" ? D.carrefour(a[0]) : k === "v" ? D.voyant(a[0]) : k === "o" ? D.objets[a[0]](a[1]) : D.montre(...a);
// Questions de panneaux, créées à partir de la liste
const familleDe = n => FAMILLES.find(f => f[1].includes(n));
const quizPanneaux = () => FAMILLES.flatMap(f => f[1]).map(n => ({ id: "X" + n, t: "X", q: "Que signifie ce panneau ?", i: ["m", n], e: D.P[n][0] + ".", n }));
const TOUT = [...QS, ...quizPanneaux()];
const completer = q => { if (q.o) return q; const f = familleDe(q.n)[1].filter(x => x !== q.n), autres = melange(f.length > 5 ? f : FAMILLES.flatMap(x => x[1]).filter(x => x !== q.n)).slice(0, 2); return { ...q, o: [q.n, ...autres].map(x => D.P[x][0]), b: "A" }; };
/* ---------- Voix ---------- */
const parle = "speechSynthesis" in window; let jeton = 0;
function lire(texte, fin) {
  const j = ++jeton, fini = () => { if (j === jeton) { jeton++; fin(); } };
  if (!etat.voix || !parle) { setTimeout(fini, 1000 + texte.length * 55); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texte); u.lang = "fr-FR"; u.rate = 1.05;
  const v = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === "fr-FR"); if (v) u.voice = v;
  u.onend = u.onerror = fini; setTimeout(fini, 5000 + texte.length * 95); // si la voix du téléphone ne répond pas
  speechSynthesis.speak(u);
}
const silence = () => { jeton++; if (parle) speechSynthesis.cancel(); };
/* ---------- Écrans ---------- */
let S = null, tic = 0; // séance en cours
const NAV = [["", "Accueil", "M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z"], ["cours", "Cours", "M4 5 H11 L12 6 L13 5 H20 V19 H13 L12 20 L11 19 H4 Z M12 6 V20"], ["panneaux", "Panneaux", "M12 3 L21 19 H3 Z M12 9 V13 M12 15.5 V16"], ["progres", "Progrès", "M4 20 V4 M4 20 H20 M7 16 L11 11 L14 13 L19 6"]];
const nav = p => { $("nav").innerHTML = NAV.map(([u, n, d]) => `<a href="#/${u}"${u === p ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" width="25" height="25"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>${n}</a>`).join(""); };
const peint = (html, page, plein) => { document.body.classList.toggle("plein", !!plein); app.innerHTML = html; if (!plein) nav(page); scrollTo(0, 0); };
const surIphone = /iPhone|iPad/.test(navigator.userAgent), installe = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
function accueil() {
  const e = erreurs(TOUT, etat.vu).length, d = etat.ex.at(-1), c = etat.exam;
  peint(`<div class="marque"><img src="icon.svg" width="58" height="58" alt=""><h1>Trente-cinq</h1></div>
  ${c ? `<button class="pan jaune" data-a="reprendre"><b>Reprendre l’examen</b><small>Question ${c.r.length + 1} sur 40</small></button>` : ""}
  <button class="pan bleu grand" data-a="consigne"><b>Examen blanc</b><small>40 questions, 35 bonnes réponses</small></button>
  <a class="pan vert" href="#/themes"><b>M’entraîner</b><small>Par thème, avec la correction</small></a>
  ${e ? `<button class="pan jaune" data-a="erreurs"><b>Revoir mes erreurs</b><small>${e} question${e > 1 ? "s" : ""}</small></button>` : ""}
  ${d ? `<a class="pan blanc" href="#/progres"><b>Dernier examen : ${d.n}/40</b><small>${d.n >= 35 ? "Réussi" : "Il manquait " + (35 - d.n) + " point" + (35 - d.n > 1 ? "s" : "")}</small></a>` : ""}
  ${surIphone && !installe ? `<div class="astuce"><b>L’avoir comme une application</b><p>Dans Safari, touche le bouton Partager, puis « Sur l’écran d’accueil ». Tes résultats seront mieux conservés et le site marchera sans internet.</p></div>` : ""}`, "");
}
function consigne() {
  peint(`<a class="retour" href="#/">Retour</a><h1>Examen blanc</h1><ul class="regles"><li>40 questions, tirées des 10 thèmes.</li><li>20 secondes pour répondre, après la lecture.</li><li>Le bandeau dit s’il y a une ou plusieurs réponses. Il faut toutes les bonnes.</li><li>Pas de retour en arrière. La correction vient à la fin.</li><li>35 bonnes réponses pour réussir.</li></ul>
  <label class="case"><input type="checkbox" id="voix"${etat.voix ? " checked" : ""}>Lire les questions à voix haute, comme au centre d’examen</label>
  ${etat.exam ? `<p class="alerte">Un examen est déjà commencé. En lancer un nouveau l’efface.</p>` : ""}
  <button class="pan bleu centre" data-a="examen"><b>Commencer</b></button>`, "", true);
}
const demarre = (mode, liste, titre) => { S = { mode, liste, titre, r: [], i: 0 }; question(); };
function lanceExamen() { etat.voix = $("#voix")?.checked ?? etat.voix; etat.exam = { l: examen(QS, etat.vu), r: [] }; garde(); reprend(); }
function reprend() { S = { mode: "examen", liste: etat.exam.l.map(id => PARID[id]), r: etat.exam.r, i: etat.exam.r.length }; question(); }
function question() {
  arrete(); const brut = completer(S.liste[S.i]), p = presente(brut), L = lettres(p.o), ex = S.mode === "examen", un = p.b.length === 1;
  S.q = { ...brut, ...p, choix: new Set() }; S.fait = false;
  peint(`<div class="haut"><button class="croix" data-a="quitter" aria-label="Quitter"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button><span>${S.i + 1} / ${S.liste.length}</span>${ex ? `<span id="temps" role="timer">Lecture</span>` : `<span class="theme">${h(S.titre)}</span>`}</div>
  ${ex ? `<div class="jauge"><i></i></div>` : ""}
  <div class="vue${brut.i[0] === "m" ? " pancartes" : ""}">${image(brut.i)}</div>
  <p class="bandeau ${un ? "" : "plusieurs"}">${un ? "Une seule réponse" : "Plusieurs réponses"}</p>
  <h2 id="enonce" tabindex="-1">${h(brut.q)}</h2>
  <div class="choix">${p.o.map((o, i) => L[i] ? `<button data-l="${L[i]}" aria-pressed="false"><b>${L[i]}</b><span>${h(maj(o))}</span></button>` : `<h3>${h(o.slice(2))}</h3>`).join("")}</div>
  <div id="correction" aria-live="polite"></div>
  <div class="pied"><button class="pan bleu centre" data-a="valider"${ex ? "" : " disabled"}><b>Valider</b></button></div>`, "", true);
  $("#enonce").focus({ preventScroll: true });
  if (ex) lire(brut.q + ". " + p.o.map((o, i) => L[i] ? L[i] + ", " + o + "." : o.slice(2) + ".").join(" "), chrono);
}
const maj = s => s[0].toUpperCase() + s.slice(1);
function chrono() {
  const fin = Date.now() + 20000, t = $("#temps"), j = $(".jauge i");
  tic = setInterval(() => { const r = Math.max(0, fin - Date.now()); t.textContent = Math.ceil(r / 1000) + " s"; j.style.width = r / 200 + "%"; t.classList.toggle("presse", r < 5000); j.classList.toggle("presse", r < 5000); if (!r) valide(); }, 100);
}
const arrete = () => { clearInterval(tic); silence(); };
function choisit(b) {
  if (S.fait) return; const l = b.dataset.l, c = S.q.choix;
  if (c.has(l)) c.delete(l); else { if (S.q.b.length === 1) c.clear(); c.add(l); }
  document.querySelectorAll(".choix button").forEach(x => x.setAttribute("aria-pressed", c.has(x.dataset.l)));
  if (S.mode !== "examen") $("[data-a=valider]").disabled = !c.size;
}
function valide() {
  if (S.fait) return suivante(); S.fait = true; arrete();
  const r = [...S.q.choix].sort().join(""), ok = juste(S.q.b, r); note(etat.vu, S.q.id, ok);
  // On garde les propositions telles qu’elles étaient affichées, pour la correction finale.
  S.r.push({ id: S.q.id, ok, r, o: S.q.o, b: S.q.b }); garde();
  if (S.mode === "examen") return suivante();
  document.querySelectorAll(".choix button").forEach(b => { const l = b.dataset.l; b.classList.add(S.q.b.includes(l) ? "bon" : r.includes(l) ? "faux" : "neutre"); });
  $("#correction").innerHTML = `<div class="verdict ${ok ? "ok" : "ko"}"><b>${ok ? "Bonne réponse" : "Faux. Réponse " + [...S.q.b].join(", ").replace(/, (.)$/, " et $1")}</b><p>${h(S.q.e)}</p></div>`;
  $("[data-a=valider] b").textContent = S.i + 1 < S.liste.length ? "Question suivante" : "Voir le résultat";
  $("#correction").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function suivante() { S.i++; if (S.i < S.liste.length) return question(); arrete(); S.mode === "examen" ? finExamen() : finSerie(); }
const ligneCorr = x => { const q = TOUT.find(q => q.id === x.id), L = lettres(x.o); return `<details><summary><span class="signe ${x.ok ? "ok" : "ko"}">${x.ok ? "✓" : "✗"}</span><span>${h(q.q)}</span></summary><div class="vue">${image(q.i)}</div><ul class="rappel">${x.o.map((o, i) => L[i] ? `<li class="${x.b.includes(L[i]) ? "bon" : x.r.includes(L[i]) ? "faux" : ""}"><b>${L[i]}</b><span>${h(maj(o))}${x.r.includes(L[i]) ? " <em>(ton choix)</em>" : ""}</span></li>` : `<li class="sous">${h(o.slice(2))}</li>`).join("")}</ul><p>${x.r ? "" : "Tu n’as rien répondu. "}${h(q.e)}</p></details>`; };
function finExamen() {
  const n = S.r.filter(x => x.ok).length, t = {}; for (const x of S.r) { const k = x.id[0]; (t[k] ||= [0, 0])[1]++; if (x.ok) t[k][0]++; }
  etat.ex.push({ d: Date.now(), n, t }); etat.ex = etat.ex.slice(-60); etat.exam = null; garde();
  const faux = S.r.filter(x => !x.ok), bons = S.r.filter(x => x.ok);
  peint(`<div class="score ${n >= 35 ? "ok" : "ko"}"><strong>${n}<small>/40</small></strong><b>${n >= 35 ? "Examen réussi" : "Pas encore"}</b><p>${n >= 35 ? `${40 - n} faute${40 - n > 1 ? "s" : ""}, 5 au maximum.` : `Il manque ${35 - n} bonne${35 - n > 1 ? "s" : ""} réponse${35 - n > 1 ? "s" : ""}.`}</p></div>
  <h2>Par thème</h2><div class="liste">${Object.keys(QUOTA).map(k => `<div class="rang"><span>${THEMES[k]}</span><b class="${t[k][0] === t[k][1] ? "tok" : t[k][0] / t[k][1] < .7 ? "tko" : ""}">${t[k][0]}/${t[k][1]}</b></div>`).join("")}</div>
  ${faux.length ? `<h2>Tes erreurs</h2><div class="liste">${faux.map(ligneCorr).join("")}</div>` : ""}
  <h2>Tes bonnes réponses</h2><div class="liste">${bons.map(ligneCorr).join("")}</div>
  ${faux.length ? `<button class="pan jaune centre" data-a="erreurs"><b>Revoir mes erreurs</b></button>` : ""}<a class="pan bleu centre" href="#/"><b>Accueil</b></a>`, "", true); S = null;
}
function finSerie() {
  const n = S.r.filter(x => x.ok).length, faux = S.r.filter(x => !x.ok);
  peint(`<div class="score neutre"><strong>${n}<small>/${S.r.length}</small></strong><b>${h(S.titre)}</b></div>${faux.length ? `<h2>À revoir</h2><div class="liste">${faux.map(ligneCorr).join("")}</div>` : ""}
  <button class="pan vert centre" data-a="encore"><b>Encore une série</b></button><a class="pan bleu centre" href="#/"><b>Accueil</b></a>`, "", true);
}
const serieTheme = t => t === "X" ? demarre("serie", serie(quizPanneaux(), etat.vu), "Panneaux") : t === "?" ? demarre("serie", serie(QS, etat.vu, 20), "Tous les thèmes") : demarre("serie", serie(QS.filter(q => q.t === t), etat.vu), THEMES[t]);
function lanceErreurs() { const l = erreurs(TOUT, etat.vu).slice(0, 20); l.length ? demarre("erreurs", l, "Mes erreurs") : location.hash = "#/"; }
const pc = t => maitrise(t === "X" ? quizPanneaux() : QS.filter(q => q.t === t), etat.vu);
function themes() {
  peint(`<a class="retour" href="#/">Retour</a><h1>M’entraîner</h1><button class="pan vert" data-t="?"><b>Tous les thèmes</b><small>20 questions mélangées</small></button><div class="liste">${[["X", "Reconnaître les panneaux"], ...Object.entries(THEMES)].map(([k, n]) => `<button class="rang" data-t="${k}"><span>${n}</span><b>${pc(k)} %</b></button>`).join("")}</div><p class="note">Le pourcentage monte quand tu réponds juste deux fois de suite à une question.</p>`, "");
}
function cours(k) {
  if (!COURS[k]) return peint(`<h1>Cours</h1><div class="liste">${Object.entries(THEMES).map(([k, n]) => `<a class="rang" href="#/cours/${k}"><span>${n}</span></a>`).join("")}</div>`, "cours");
  peint(`<a class="retour" href="#/cours">Tous les cours</a><h1>${THEMES[k]}</h1>${COURS[k].map(([t, l, i]) => `<section><h2>${h(t)}</h2>${i ? `<div class="vue">${image(i)}</div>` : ""}<ul>${l.map(x => `<li>${h(x)}</li>`).join("")}</ul></section>`).join("")}<button class="pan vert centre" data-t="${k}"><b>S’entraîner sur ce thème</b></button>`, "cours");
}
let cache = false;
function panneaux() {
  peint(`<h1>Panneaux</h1><button class="pan vert" data-t="X"><b>Me tester</b><small>10 panneaux à reconnaître</small></button><label class="case"><input type="checkbox" id="cacher"${cache ? " checked" : ""}>Cacher les noms. Je touche un panneau pour vérifier</label>${FAMILLES.map(([n, l]) => `<h2>${n}</h2><div class="grille${cache ? " cache" : ""}">${l.map(p => `<button data-p>${`<svg viewBox="0 0 100 100" aria-hidden="true">${D.P[p][1]()}</svg>`}<span>${h(D.P[p][0])}</span></button>`).join("")}</div>`).join("")}`, "panneaux");
}
function progres() {
  const e = etat.ex.slice(-15), s = suite(etat.ex), W = 340, x = i => e.length < 2 ? W / 2 : 30 + i * (W - 50) / (e.length - 1), y = n => 150 - n * 3.4;
  const courbe = e.length ? `<svg class="courbe" viewBox="0 0 340 170" role="img" aria-label="Notes des derniers examens : ${e.map(v => v.n).join(", ")}"><rect x="26" y="${y(40)}" width="306" height="${y(35) - y(40)}" fill="#d9efe1"/><path d="M26 ${y(35)} H332" stroke="#1c7a45" stroke-width="2" stroke-dasharray="6 4"/><path d="M26 ${y(0)} H332 M26 ${y(20)} H332" stroke="#d5dbe3"/><g font-size="11" fill="#51606f"><text x="2" y="${y(35) + 4}">35</text><text x="2" y="${y(20) + 4}">20</text><text x="8" y="${y(0) + 4}">0</text></g><path d="${e.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v.n)).join(" ")}" fill="none" stroke="#12408a" stroke-width="3" stroke-linejoin="round"/>${e.map((v, i) => `<circle cx="${x(i)}" cy="${y(v.n)}" r="4.5" fill="${v.n >= 35 ? "#1c7a45" : "#c8202b"}" stroke="#fff" stroke-width="1.5"/>`).join("")}</svg>` : `<p class="note">Fais un premier examen blanc pour voir ta courbe.</p>`;
  peint(`<h1>Progrès</h1><section class="cap"><strong>${Math.min(s, 3)}<small>/3</small></strong><p>${s >= 3 ? "Trois examens blancs réussis de suite. Tu peux réserver le vrai." : "Réussis trois examens blancs de suite avant de réserver le vrai."}</p></section><h2>Mes examens blancs</h2>${courbe}<h2>Par thème</h2><div class="liste">${[...Object.entries(THEMES), ["X", "Panneaux"]].map(([k, n]) => `<button class="rang barre" data-t="${k}"><span>${n}<i><u style="width:${pc(k)}%"></u></i></span><b>${pc(k)} %</b></button>`).join("")}</div><button class="lien" data-a="effacer">Effacer mes résultats</button>
  <p class="note">Questions écrites pour cet entraînement à partir des règles officielles vérifiées en décembre 2026. Ce ne sont pas les questions du vrai examen, qui sont secrètes.</p>`, "progres");
}
const demande = (t, oui, f) => { const d = $("dialog"); d.innerHTML = `<p>${t}</p><button class="pan rouge centre" value="oui"><b>${oui}</b></button><button class="pan blanc centre"><b>Annuler</b></button>`; d.onclick = e => { const b = e.target.closest("button"); if (!b) return; d.close(); if (b.value === "oui") f(); }; d.showModal(); };
function route() { arrete(); S = null; const [p, k] = location.hash.replace(/^#\/?/, "").split("/"); ({ themes, panneaux, progres, cours: () => cours(k) }[p] || accueil)(); }
const actions = { consigne, examen: lanceExamen, reprendre: reprend, erreurs: lanceErreurs, valider: valide,
  encore: () => S.mode === "erreurs" ? lanceErreurs() : serieTheme(S.titre === "Panneaux" ? "X" : S.titre === "Tous les thèmes" ? "?" : Object.keys(THEMES).find(k => THEMES[k] === S.titre)),
  quitter: () => S.mode === "examen" ? demande("Quitter l’examen ? Tu pourras le reprendre à cette question.", "Quitter", sort) : sort(),
  effacer: () => demande("Effacer tous tes résultats ? On ne peut pas revenir en arrière.", "Effacer", () => { etat = { vu: {}, ex: [], voix: etat.voix, exam: null }; garde(); progres(); }) };
const sort = () => location.hash.length > 2 ? (location.hash = "#/") : route();
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a],[data-t],[data-l],[data-p]");
  if (!b) { if (e.target.closest('a[href="#/"]') && location.hash.length < 3) { e.preventDefault(); route(); } return; }
  if (b.dataset.a) actions[b.dataset.a](); else if (b.dataset.t) serieTheme(b.dataset.t); else if (b.dataset.l) choisit(b); else b.classList.toggle("vu");
});
document.addEventListener("change", e => { if (e.target.id === "cacher") { cache = e.target.checked; document.querySelectorAll(".grille").forEach(g => g.classList.toggle("cache", cache)); } });
addEventListener("hashchange", route); route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
