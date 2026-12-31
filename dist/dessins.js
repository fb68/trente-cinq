// Tous les dessins du site : panneaux, vues depuis le volant, carrefours vus du dessus, voyants, objets.
// Aucune image extérieure. Chaque fonction rend du SVG.
(function (g) {
const ROUGE = "#c8202b", BLEU = "#1650a0", NOIR = "#15181c", JAUNE = "#f6c21c", VERT = "#1c8a4b";
/* ---------- Pictogrammes, dans un carré de 100 ---------- */
const trait = (d, c = NOIR, w = 7, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const pictos = {
 pieton: c => `<circle cx="52" cy="22" r="7" fill="${c}"/>` + trait("M52 33 L50 54 L62 80 M50 54 L38 80 M52 35 L66 50 M51 35 L38 50", c, 7),
 enfants: c => `<g transform="translate(-14 8) scale(.92)">${pictos.pieton(c)}</g><g transform="translate(24 24) scale(.74)">${pictos.pieton(c)}</g>`,
 velo: c => trait("M27 62 L42 40 L62 40 L73 62 M42 40 L52 62 L62 40 M52 62 L27 62 M38 34 L46 34 M58 32 L66 32 L62 40", c, 4.5) + `<circle cx="27" cy="62" r="13" fill="none" stroke="${c}" stroke-width="4.5"/><circle cx="73" cy="62" r="13" fill="none" stroke="${c}" stroke-width="4.5"/>`,
 auto: c => `<path d="M24 66 V50 L32 34 Q34 31 38 31 H62 Q66 31 68 34 L76 50 V66 H68 V72 H61 V66 H39 V72 H32 V66 Z" fill="${c}"/><path d="M36 37 H64 L69 48 H31 Z" fill="#fff"/>`,
 camion: c => `<path d="M14 32 H58 V66 H14 Z M61 42 H74 L86 54 V66 H61 Z" fill="${c}"/><circle cx="28" cy="68" r="7" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="72" cy="68" r="7" fill="${c}" stroke="#fff" stroke-width="2"/>`,
 cerf: c => trait("M24 74 L36 56 L30 46 L58 46 L70 34 L78 36 M58 46 L62 60 L76 66 M36 56 L46 74 M70 34 L64 22 M70 34 L74 20 M66 26 L58 20", c, 5.5) + `<path d="M28 44 L60 44 L58 58 L34 58 Z" fill="${c}"/>`,
 vache: c => `<path d="M22 42 H66 L74 34 L84 42 L80 50 L70 52 V74 H63 V60 H36 V74 H29 V56 L22 52 Z" fill="${c}"/>`,
 bus: c => `<rect x="24" y="24" width="52" height="46" rx="6" fill="${c}"/><rect x="30" y="31" width="40" height="17" fill="#fff"/><circle cx="35" cy="60" r="4" fill="#fff"/><circle cx="65" cy="60" r="4" fill="#fff"/><rect x="29" y="70" width="9" height="7" fill="${c}"/><rect x="62" y="70" width="9" height="7" fill="${c}"/>`,
 fleche: (c, r = 0) => `<g transform="rotate(${r} 50 50)"><path d="M43 80 V42 H29 L50 18 L71 42 H57 V80 Z" fill="${c}"/></g>`,
 tourne: (c, s = 1) => `<g transform="translate(50 0) scale(${s} 1) translate(-50 0)"><path d="M36 78 V50 Q36 38 48 38 H56 V26 L76 44 L56 62 V50 H48 V78 Z" fill="${c}"/></g>`,
 train: c => `<path d="M20 68 V46 H28 V30 H52 V46 H62 V34 H70 V46 H80 V68 Z" fill="${c}"/><circle cx="32" cy="70" r="7" fill="${c}"/><circle cx="50" cy="70" r="7" fill="${c}"/><circle cx="68" cy="70" r="7" fill="${c}"/><circle cx="66" cy="24" r="5" fill="${c}"/>`,
 barriere: c => `<path d="M20 44 H80 V50 H20 Z M20 60 H80 V66 H20 Z M26 38 H33 V76 H26 Z M46 38 H53 V76 H46 Z M67 38 H74 V76 H67 Z" fill="${c}"/>`,
 moto: c => `<circle cx="28" cy="66" r="11" fill="none" stroke="${c}" stroke-width="6"/><circle cx="74" cy="66" r="11" fill="none" stroke="${c}" stroke-width="6"/><path d="M28 62 L40 48 H60 L70 62 L52 66 Z" fill="${c}"/><circle cx="52" cy="22" r="7" fill="${c}"/>` + trait("M50 32 L44 48 M50 34 L64 44", c, 7)
};
/* ---------- Panneaux ---------- */
const tri = (d, fond = "#fff") => `<path d="M50 10 L94 86 H6 Z" fill="${fond}" stroke="${ROUGE}" stroke-width="10" stroke-linejoin="round"/><g transform="translate(20 32) scale(.6)">${d}</g>`;
const rond = d => `<circle cx="50" cy="50" r="46" fill="#fff"/><circle cx="50" cy="50" r="41" fill="#fff" stroke="${ROUGE}" stroke-width="10"/>${d}`;
const obl = d => `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${BLEU}"/>${d}`;
const carre = (d, c = BLEU) => `<rect x="3" y="3" width="94" height="94" rx="8" fill="#fff"/><rect x="6" y="6" width="88" height="88" rx="6" fill="${c}"/>${d}`;
const txt = (t, y, s, c = NOIR, x = 50) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="600" font-family="Fredoka,Arial,sans-serif">${t}</text>`;
const barre = `<path d="M22 22 L78 78" stroke="${ROUGE}" stroke-width="9"/>`;
const p60 = (d, k = .62) => `<g transform="translate(${50 - 50 * k} ${50 - 50 * k}) scale(${k})">${d}</g>`;
const fin = d => `<circle cx="50" cy="50" r="46" fill="#fff" stroke="${NOIR}" stroke-width="3"/><g opacity=".55">${d}</g><path d="M16 74 L74 16 M21 79 L79 21 M26 84 L84 26" stroke="${NOIR}" stroke-width="3"/>`;
const autosB3 = (a, b) => `<g transform="translate(2 22) scale(.54)">${pictos.auto(a)}</g><g transform="translate(44 22) scale(.54)">${pictos.auto(b)}</g>`;
const P = {
 // Danger
 virageD: ["Virage à droite", () => tri(trait("M42 84 V62 Q42 50 54 48 Q66 44 66 26", NOIR, 11))],
 virageG: ["Virage à gauche", () => tri(trait("M58 84 V62 Q58 50 46 48 Q34 44 34 26", NOIR, 11))],
 virages: ["Succession de virages dont le premier est à droite", () => tri(trait("M44 86 V74 Q62 66 56 52 Q36 44 46 24", NOIR, 11))],
 cassis: ["Cassis ou dos-d’âne", () => tri(`<path d="M8 76 Q22 76 30 60 Q38 76 50 76 Q62 76 70 60 Q78 76 92 76 V84 H8 Z" fill="${NOIR}"/>`)],
 ralentisseur: ["Ralentisseur de type dos-d’âne", () => tri(`<path d="M8 78 Q30 78 36 62 Q50 44 64 62 Q70 78 92 78 V86 H8 Z" fill="${NOIR}"/>`)],
 retrecie: ["Chaussée rétrécie", () => tri(trait("M26 86 V66 Q38 58 38 46 V24 M74 86 V66 Q62 58 62 46 V24", NOIR, 9))],
 glissante: ["Chaussée particulièrement glissante", () => tri(`<g transform="translate(14 -4) scale(.72)">${pictos.auto(NOIR)}</g>` + trait("M36 58 Q28 66 38 73 Q46 80 34 90 M64 58 Q56 66 66 73 Q74 80 62 90", NOIR, 6))],
 pnBarriere: ["Passage à niveau avec barrières", () => tri(pictos.barriere(NOIR))],
 pnSans: ["Passage à niveau sans barrière", () => tri(pictos.train(NOIR))],
 dangerEnfants: ["Endroit fréquenté par les enfants", () => tri(pictos.enfants(NOIR))],
 dangerPieton: ["Annonce d’un passage pour piétons", () => tri(pictos.pieton(NOIR) + `<path d="M18 86 H30 L26 92 H14 Z M40 86 H52 L52 92 H38 Z M62 86 H74 L78 92 H64 Z" fill="${NOIR}"/>`)],
 danger: ["Autre danger", () => tri(`<path d="M42 16 H58 L55 60 H45 Z" fill="${NOIR}"/><circle cx="50" cy="76" r="8" fill="${NOIR}"/>`)],
 animaux: ["Passage d’animaux sauvages", () => tri(pictos.cerf(NOIR))],
 vaches: ["Passage d’animaux domestiques", () => tri(pictos.vache(NOIR))],
 descente: ["Descente dangereuse", () => tri(`<path d="M6 46 L94 84 H6 Z" fill="${NOIR}"/>` + txt("10%", 46, 36, NOIR, 58))],
 feuxAnnonce: ["Annonce de feux tricolores", () => tri(`<rect x="36" y="14" width="28" height="72" rx="12" fill="${NOIR}"/><circle cx="50" cy="28" r="9" fill="${ROUGE}"/><circle cx="50" cy="50" r="9" fill="${JAUNE}"/><circle cx="50" cy="72" r="9" fill="${VERT}"/>`)],
 doubleSens: ["Circulation dans les deux sens", () => tri(`<path d="M30 84 V44 H20 L35 22 L50 44 H40 V84 Z M60 22 V62 H50 L65 84 L80 62 H70 V22 Z" fill="${NOIR}"/>`)],
 cyclistes: ["Débouché de cyclistes", () => tri(pictos.velo(NOIR))],
 vent: ["Vent latéral", () => tri(`<path d="M24 24 L84 34 V52 L24 62 Z" fill="${NOIR}"/><path d="M40 27 V59 M58 30 V56" stroke="#fff" stroke-width="7"/><path d="M20 18 V90" stroke="${NOIR}" stroke-width="7"/>`)],
 travaux: ["Travaux", () => tri(`<circle cx="44" cy="26" r="8" fill="${NOIR}"/>` + trait("M42 38 L36 58 L46 84 M36 58 L22 84 M42 40 L60 56 L74 74", NOIR, 8) + `<path d="M66 86 Q80 62 94 86 Z" fill="${NOIR}"/>`, JAUNE)],
 // Priorités
 prioDroite: ["Intersection où il faut céder le passage à droite", () => tri(trait("M26 28 L74 80 M74 28 L26 80", NOIR, 13))],
 prioCarrefour: ["Je suis prioritaire à la prochaine intersection", () => tri(`<path d="M42 86 V36 H34 L50 14 L66 36 H58 V86 Z" fill="${NOIR}"/><path d="M22 54 H78 V62 H22 Z" fill="${NOIR}"/>`)],
 giratoire: ["Carrefour à sens giratoire", () => tri([0, 120, 240].map(a => `<g transform="rotate(${a} 50 56)">${trait("M30 44 A24 24 0 0 1 62 35", NOIR, 8)}<path d="M58 22 L76 40 L54 46 Z" fill="${NOIR}"/></g>`).join(""))],
 cedez: ["Cédez le passage", () => `<path d="M50 90 L6 14 H94 Z" fill="#fff" stroke="${ROUGE}" stroke-width="10" stroke-linejoin="round"/>`],
 stop: ["Arrêt obligatoire à l’intersection", () => `<path d="M31 4 H69 L96 31 V69 L69 96 H31 L4 69 V31 Z" fill="#fff"/><path d="M33 8 H67 L92 33 V67 L67 92 H33 L8 67 V33 Z" fill="${ROUGE}"/>` + txt("STOP", 61, 31, "#fff")],
 prioritaire: ["Route à caractère prioritaire", () => `<path d="M50 3 L97 50 L50 97 L3 50 Z" fill="#fff" stroke="#c9ccd1" stroke-width="2"/><path d="M50 20 L80 50 L50 80 L20 50 Z" fill="${JAUNE}"/>`],
 finPrioritaire: ["Fin de route prioritaire", () => P.prioritaire[1]() + `<path d="M22 72 L72 22 M28 78 L78 28" stroke="${NOIR}" stroke-width="4"/>`],
 // Interdictions
 sensInterdit: ["Sens interdit", () => `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="44" fill="${ROUGE}"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>`],
 circulInterdite: ["Circulation interdite dans les deux sens", () => rond("")],
 gaucheInterdit: ["Interdiction de tourner à gauche", () => rond(p60(pictos.tourne(NOIR, -1)) + barre)],
 droiteInterdit: ["Interdiction de tourner à droite", () => rond(p60(pictos.tourne(NOIR)) + `<path d="M78 22 L22 78" stroke="${ROUGE}" stroke-width="9"/>`)],
 demiTour: ["Interdiction de faire demi-tour", () => rond(trait("M62 72 V42 Q62 30 50 30 Q38 30 38 42 V56", NOIR, 8) + `<path d="M26 54 H50 L38 70 Z" fill="${NOIR}"/>` + barre)],
 depasserInterdit: ["Interdiction de dépasser", () => rond(autosB3(ROUGE, NOIR))],
 finDepasser: ["Fin d’interdiction de dépasser", () => fin(autosB3("#777", "#777"))],
 stationInterdit: ["Stationnement interdit", () => `<circle cx="50" cy="50" r="47" fill="#fff"/><circle cx="50" cy="50" r="41" fill="${BLEU}" stroke="${ROUGE}" stroke-width="10"/><path d="M22 22 L78 78" stroke="${ROUGE}" stroke-width="10"/>`],
 arretInterdit: ["Arrêt et stationnement interdits", () => P.stationInterdit[1]() + `<path d="M78 22 L22 78" stroke="${ROUGE}" stroke-width="10"/>`],
 camionInterdit: ["Accès interdit aux véhicules de transport de marchandises", () => rond(p60(pictos.camion(NOIR), .72))],
 pietonInterdit: ["Accès interdit aux piétons", () => rond(p60(pictos.pieton(NOIR), .85))],
 veloInterdit: ["Accès interdit aux cycles", () => rond(p60(pictos.velo(NOIR), .74))],
 hauteur: ["Accès interdit aux véhicules de plus de 3,50 m de haut", () => rond(txt("3,5m", 59, 24) + `<path d="M40 18 H60 L50 30 Z M40 82 H60 L50 70 Z" fill="${NOIR}"/>`)],
 largeur: ["Accès interdit aux véhicules de plus de 2,50 m de large", () => rond(txt("2,5m", 58, 22) + `<path d="M17 40 V60 L25 50 Z M83 40 V60 L75 50 Z" fill="${NOIR}"/>`)],
 poids: ["Accès interdit aux véhicules de plus de 3,5 t", () => rond(txt("3,5t", 60, 28))],
 cederEtroit: ["Je cède le passage à la circulation venant en sens inverse", () => rond(`<path d="M58 78 V44 H50 L63 24 L76 44 H68 V78 Z" fill="${ROUGE}"/><path d="M42 22 V56 H50 L37 76 L24 56 H32 V22 Z" fill="${NOIR}"/>`)],
 distance: ["Interdiction de suivre à moins de 70 m", () => rond(txt("70m", 46, 24) + `<path d="M22 58 L34 50 V66 Z M78 58 L66 50 V66 Z M34 55 H66 V61 H34 Z" fill="${NOIR}"/>`)],
 finInterdictions: ["Fin de toutes les interdictions signalées", () => fin("")],
 // Obligations
 toutDroit: ["Obligation d’aller tout droit", () => obl(p60(pictos.fleche("#fff"), .9))],
 oblDroite: ["Obligation de tourner à droite à la prochaine intersection", () => obl(p60(pictos.tourne("#fff"), .9))],
 contourner: ["Contournement obligatoire par la droite", () => obl(p60(pictos.fleche("#fff", 135), .9))],
 veloOblige: ["Piste ou bande obligatoire pour les cycles", () => obl(p60(pictos.velo("#fff"), .85))],
 pietonOblige: ["Chemin obligatoire pour piétons", () => obl(p60(pictos.pieton("#fff"), .9))],
 busOblige: ["Voie réservée aux bus", () => obl(p60(pictos.bus("#fff").replaceAll('fill="#fff"/><circle', 'fill="' + BLEU + '"/><circle').replace(/r="4" fill="#fff"/g, `r="4" fill="${BLEU}"`), .85))],
 vitesseMini: ["Vitesse minimale obligatoire", () => obl(txt("30", 66, 46, "#fff"))],
 finVitesseMini: ["Fin de vitesse minimale obligatoire", () => obl(txt("30", 66, 46, "#fff") + `<path d="M80 18 L20 82" stroke="${ROUGE}" stroke-width="9"/>`)],
 chaines: ["Chaînes à neige obligatoires", () => obl(`<circle cx="50" cy="50" r="24" fill="none" stroke="#fff" stroke-width="9"/><path d="M28 34 L36 40 M72 34 L64 40 M50 20 V31 M50 69 V80 M28 66 L36 60 M72 66 L64 60" stroke="#fff" stroke-width="6"/>`)],
 // Indications
 parking: ["Lieu aménagé pour le stationnement", () => carre(txt("P", 77, 76, "#fff"))],
 sensUnique: ["Circulation à sens unique", () => carre(p60(pictos.fleche("#fff"), 1.05))],
 impasse: ["Impasse", () => carre(`<path d="M43 84 V44 H57 V84 Z" fill="#fff"/><rect x="24" y="26" width="52" height="16" fill="${ROUGE}" stroke="#fff" stroke-width="3"/>`)],
 passagePieton: ["Passage pour piétons", () => carre(`<path d="M50 16 L88 82 H12 Z" fill="#fff"/><g transform="translate(20 28) scale(.6)">${pictos.pieton(NOIR)}</g>`)],
 prioEtroit: ["Je suis prioritaire sur la circulation venant en sens inverse", () => carre(`<path d="M58 82 V44 H50 L63 20 L76 44 H68 V82 Z" fill="#fff"/><path d="M42 18 V56 H50 L37 80 L24 56 H32 V18 Z" fill="${ROUGE}"/>`)],
 autoroute: ["Début d’autoroute", () => carre(`<path d="M34 86 L45 20 H48 L46 86 Z M66 86 L55 20 H52 L54 86 Z" fill="#fff"/><path d="M20 40 H80 V48 H20 Z" fill="#fff"/><path d="M26 48 V58 M74 48 V58" stroke="#fff" stroke-width="4"/>`)],
 finAutoroute: ["Fin d’autoroute", () => P.autoroute[1]() + `<path d="M12 88 L88 12" stroke="${ROUGE}" stroke-width="8"/>`],
 accesReglemente: ["Route à accès réglementé", () => carre(p60(pictos.auto("#fff").replace('d="M36 37 H64 L69 48 H31 Z" fill="#fff"', `d="M36 37 H64 L69 48 H31 Z" fill="${BLEU}"`), 1.05))],
 urgence: ["Refuge ou emplacement d’arrêt d’urgence", () => carre(`<path d="M30 88 V56 L48 40 V14 H64 V88 Z" fill="#fff"/>` + txt("SOS", 34, 17, "#fff", 26) + `<rect x="51" y="58" width="9" height="16" fill="${ROUGE}"/>`)],
 arretBus: ["Arrêt de bus", () => carre(`<rect x="20" y="20" width="60" height="60" fill="#fff"/>` + p60(pictos.bus(NOIR), .8))],
 veloConseille: ["Piste ou bande conseillée aux cycles", () => carre(p60(pictos.velo("#fff"), .95))],
 zone30: ["Entrée de zone 30", () => `<rect x="4" y="2" width="92" height="96" rx="6" fill="#fff" stroke="${NOIR}" stroke-width="2"/><g transform="translate(19 4) scale(.62)">${rond(txt("30", 67, 48))}</g>` + txt("ZONE", 90, 23)],
 rencontre: ["Entrée de zone de rencontre", () => carre(`<g transform="translate(2 4) scale(.62)">${pictos.pieton("#fff")}</g><g transform="translate(40 34) scale(.52)">${pictos.auto("#fff").replace('d="M36 37 H64 L69 48 H31 Z" fill="#fff"', `d="M36 37 H64 L69 48 H31 Z" fill="${BLEU}"`)}</g><g transform="translate(6 52) scale(.44)">${pictos.velo("#fff")}</g><g transform="translate(60 8) scale(.32)">${rond(txt("20", 67, 48))}</g>`)],
 airePietonne: ["Entrée d’aire piétonne", () => carre(`<g transform="translate(-12 6) scale(.9)">${pictos.pieton("#fff")}</g><g transform="translate(26 26) scale(.7)">${pictos.pieton("#fff")}</g>`)],
 zoneHiver: ["Équipements d’hiver obligatoires", () => `<rect x="3" y="3" width="94" height="94" rx="6" fill="#fff" stroke="${NOIR}" stroke-width="2"/><path d="M14 60 L36 20 L48 40 L58 26 L86 60 Z" fill="${NOIR}"/><path d="M30 31 L36 20 L42 30 L36 36 Z" fill="#fff"/><circle cx="34" cy="78" r="11" fill="none" stroke="${NOIR}" stroke-width="6"/><circle cx="66" cy="78" r="11" fill="none" stroke="${NOIR}" stroke-width="6" stroke-dasharray="5 3"/>`],
 covoiturage: ["Voie réservée, notamment au covoiturage", () => `<rect x="3" y="3" width="94" height="94" rx="6" fill="${NOIR}"/><path d="M50 14 L74 50 L50 86 L26 50 Z" fill="none" stroke="#fff" stroke-width="7"/>`],
 agglo: ["Entrée d’agglomération", () => `<rect x="1" y="26" width="98" height="48" rx="4" fill="#fff" stroke="${ROUGE}" stroke-width="6"/>` + txt("VALMONT", 56, 16.5)],
 finAgglo: ["Sortie d’agglomération", () => P.agglo[1]() + `<path d="M4 72 L96 28" stroke="${ROUGE}" stroke-width="6"/>`],
 // Panonceaux et balises
 dist150: ["Panonceau de distance : le danger est à 150 m", () => `<rect x="2" y="28" width="96" height="44" rx="4" fill="#fff" stroke="${NOIR}" stroke-width="3"/>` + txt("150 m", 61, 29)],
 etendue: ["Panonceau d’étendue : sur 800 m", () => `<rect x="2" y="28" width="96" height="44" rx="4" fill="#fff" stroke="${NOIR}" stroke-width="3"/>` + txt("800", 60, 27) + `<path d="M14 64 V42 L9 48 M14 42 L19 48 M86 64 V42 L81 48 M86 42 L91 48" fill="none" stroke="${NOIR}" stroke-width="4"/>`],
 baliseVirage: ["Balises de virage", () => `<rect x="2" y="24" width="96" height="52" fill="#fff"/><path d="M6 28 H22 L36 50 L22 72 H6 L20 50 Z M36 28 H52 L66 50 L52 72 H36 L50 50 Z M66 28 H82 L96 50 L82 72 H66 L80 50 Z" fill="${BLEU}"/>`],
 baliseJ5: ["Balise de tête d’îlot : passer à droite", () => carre(p60(pictos.fleche("#fff", 135), 1))]
};
[20, 30, 50, 70, 80, 90, 110, 130].forEach(v => {
 P["v" + v] = ["Limitation de vitesse à " + v + " km/h", () => rond(txt(v, v > 99 ? 64 : 67, v > 99 ? 38 : 48))];
 P["fin" + v] = ["Fin de limitation à " + v + " km/h", () => fin(txt(v, 67, v > 99 ? 38 : 48))];
});
const panneau = (n, x = 0, y = 0, t = 100) => `<svg x="${x}" y="${y}" width="${t}" height="${t}" viewBox="0 0 100 100" overflow="visible">${P[n][1]()}</svg>`;
/* ---------- Vue depuis le volant : x en mètres (0 = ma voiture), z = distance devant ---------- */
const F = 430, H = 1.35, CX = 320, HY = 158, n1 = v => +v.toFixed(1);
const X = (x, z) => n1(CX + x * F / z), Y = (z, h = 0) => n1(HY + (H - h) * F / z);
const poly = (pts, c, o = 1) => `<polygon points="${pts.map(p => X(p[0], p[1]) + "," + Y(p[1], p[2] || 0)).join(" ")}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const sol = (x1, x2, z1, z2, c, o) => poly([[x1, z1], [x2, z1], [x2, z2], [x1, z2]], c, o);
const Z0 = 2.6, ZF = 400;
const ligne = (x, plein, vide, l = .14, c = "#fff") => { if (!vide) return sol(x - l / 2, x + l / 2, Z0, ZF, c); let s = ""; for (let z = 3; z < 130; z += plein + vide) s += sol(x - l / 2, x + l / 2, z, z + plein, c); return s; };
const roue = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#17191d"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#a9afb7"/>`;
const COUL = { rouge: "#c9343a", bleu: "#2563b0", vert: "#2f8a57", jaune: "#e9b420", gris: "#8b939d", blanc: "#eceef0", noir: "#33383f", orange: "#e07a26" };
const perso = (c, t = 1, bas = "#2e3a55") => `<g transform="scale(${t})"><path d="M-.13 0 L-.1 -.85 H.1 L.15 0 H.04 L0 -.6 L-.03 0 Z" fill="${bas}"/><path d="M-.22 -.8 Q-.26 -1.45 0 -1.47 Q.26 -1.45 .22 -.8 Z" fill="${c}"/><circle cy="-1.62" r=".135" fill="#d9a27c"/><path d="M-.14 -1.64 A.14 .14 0 0 1 .14 -1.64 Z" fill="#3b2a20"/></g>`;
const O = {
 voiture: (o) => { const c = COUL[o.c || "gris"]; return `<ellipse cy="0" rx="1" ry=".1" fill="#0004"/><rect x="-.82" y="-.32" width=".24" height=".32" fill="#17191d"/><rect x=".58" y="-.32" width=".24" height=".32" fill="#17191d"/><path d="M-.88 -.2 V-.78 Q-.86 -.9 -.74 -.92 L-.58 -1.36 Q-.55 -1.45 -.44 -1.45 H.44 Q.55 -1.45 .58 -1.36 L.74 -.92 Q.86 -.9 .88 -.78 V-.2 Z" fill="${c}"/><path d="M-.6 -.94 L-.48 -1.33 H.48 L.6 -.94 Z" fill="#27323e"/>` + (o.face
  ? `<rect x="-.82" y="-.74" width=".3" height=".17" rx=".06" fill="${o.feux ? "#fffbd0" : "#e6ebf0"}"/><rect x=".52" y="-.74" width=".3" height=".17" rx=".06" fill="${o.feux ? "#fffbd0" : "#e6ebf0"}"/><rect x="-.4" y="-.7" width=".8" height=".13" fill="#22262c"/>`
  : `<rect x="-.85" y="-.78" width=".24" height=".2" fill="${o.stop ? "#ff2a1f" : "#8f1d1d"}"/><rect x=".61" y="-.78" width=".24" height=".2" fill="${o.stop ? "#ff2a1f" : "#8f1d1d"}"/>` + (o.stop ? `<rect x="-.2" y="-1.42" width=".4" height=".05" fill="#ff2a1f"/>` : "") + (o.recul ? `<rect x="-.6" y="-.76" width=".13" height=".13" fill="#fff"/><rect x=".47" y="-.76" width=".13" height=".13" fill="#fff"/>` : "")) +
  `<rect x="-.26" y="-.46" width=".52" height=".13" fill="#fff"/>` + (/[gw]/.test(o.cl || "") ? `<circle cx="-.8" cy="-.68" r=".16" fill="#ff9d0a"/><circle cx="-.8" cy="-.68" r=".3" fill="#ff9d0a" opacity=".35"/>` : "") + (/[dw]/.test(o.cl || "") ? `<circle cx=".8" cy="-.68" r=".16" fill="#ff9d0a"/><circle cx=".8" cy="-.68" r=".3" fill="#ff9d0a" opacity=".35"/>` : "") +
  (o.gyro ? `<rect x="-.3" y="-1.56" width=".6" height=".12" rx=".05" fill="#1d6dff"/><circle cy="-1.5" r=".34" fill="#1d6dff" opacity=".35"/>` : "") + (o.A ? `<circle cx=".32" cy="-.72" r=".15" fill="#fff" stroke="${ROUGE}" stroke-width=".03"/><text x=".32" y="-.63" font-size=".25" text-anchor="middle" fill="${ROUGE}" font-weight="700">A</text>` : ""); },
 cote: o => { const c = COUL[o.c || "rouge"], s = o.d === "g" ? 1 : -1; return `<g transform="scale(${s} 1)"><ellipse rx="2.1" ry=".1" fill="#0004"/><path d="M-2.05 -.3 V-.72 Q-2 -.85 -1.4 -.92 L-.75 -1.38 Q-.6 -1.45 -.4 -1.45 H.8 Q1 -1.45 1.15 -1.35 L1.75 -.92 Q2.05 -.88 2.05 -.7 V-.3 Z" fill="${c}"/><path d="M-1.05 -.93 L-.6 -1.33 H.12 V-.93 Z M.22 -.93 V-1.33 H.8 L1.35 -.93 Z" fill="#27323e"/><rect x="-2.05" y="-.74" width=".2" height=".14" fill="#fff6c4"/><rect x="1.88" y="-.74" width=".17" height=".16" fill="#a51f1f"/>${roue(-1.25, -.32, .32)}${roue(1.25, -.32, .32)}</g>`; },
 camion: o => `<ellipse rx="1.4" ry=".12" fill="#0004"/><rect x="-1.1" y="-.5" width=".35" height=".5" fill="#17191d"/><rect x=".75" y="-.5" width=".35" height=".5" fill="#17191d"/><rect x="-1.25" y="-3.7" width="2.5" height="3.2" fill="${COUL[o.c || "blanc"]}" stroke="#9aa1a9" stroke-width=".04"/>` + (o.face ? `<rect x="-1.1" y="-2.7" width="2.2" height="1.05" fill="#27323e"/><rect x="-1.1" y="-1" width=".4" height=".22" fill="#fff6c4"/><rect x=".7" y="-1" width=".4" height=".22" fill="#fff6c4"/>` : `<path d="M0 -3.6 V-.6" stroke="#9aa1a9" stroke-width=".04"/><rect x="-1.2" y="-.75" width=".35" height=".18" fill="#a51f1f"/><rect x=".85" y="-.75" width=".35" height=".18" fill="#a51f1f"/>`) + (o.cl === "d" ? `<circle cx="1.05" cy="-.66" r=".2" fill="#ff9d0a"/>` : o.cl === "g" ? `<circle cx="-1.05" cy="-.66" r=".2" fill="#ff9d0a"/>` : ""),
 bus: o => `<ellipse rx="1.4" ry=".12" fill="#0004"/><rect x="-1.1" y="-.4" width=".3" height=".4" fill="#17191d"/><rect x=".8" y="-.4" width=".3" height=".4" fill="#17191d"/><rect x="-1.25" y="-3" width="2.5" height="2.7" rx=".15" fill="#2f8a57"/><rect x="-1.05" y="-2.6" width="2.1" height="1" fill="#27323e"/><rect x="-.6" y="-2.93" width="1.2" height=".24" fill="#15181c"/><text y="-2.74" font-size=".2" text-anchor="middle" fill="#ffb52b">${o.enfants ? "ENFANTS" : "LIGNE 4"}</text><rect x="-1.2" y="-.85" width=".25" height=".22" fill="#a51f1f"/><rect x=".95" y="-.85" width=".25" height=".22" fill="#a51f1f"/>` + (o.enfants ? `<rect x="-.35" y="-1.45" width=".7" height=".55" fill="${JAUNE}" stroke="${NOIR}" stroke-width=".04"/>` + `<g transform="translate(-.28 -1.47) scale(.0056)">${pictos.enfants(NOIR)}</g>` : "") + (/[gw]/.test(o.cl || "") ? `<circle cx="-1.08" cy="-.73" r=".2" fill="#ff9d0a"/>` : "") + (/[dw]/.test(o.cl || "") ? `<circle cx="1.08" cy="-.73" r=".2" fill="#ff9d0a"/>` : ""),
 tracteur: () => `<ellipse rx="1.4" ry=".12" fill="#0004"/><rect x="-1.15" y="-1.6" width=".5" height="1.6" rx=".1" fill="#17191d"/><rect x=".65" y="-1.6" width=".5" height="1.6" rx=".1" fill="#17191d"/><rect x="-.65" y="-1.7" width="1.3" height="1.2" fill="#2f8a57"/><rect x="-.7" y="-2.7" width="1.4" height="1.1" fill="#27323e" stroke="#2f8a57" stroke-width=".1"/><circle cx=".4" cy="-2.85" r=".13" fill="#ff9d0a"/>`,
 moto: o => `<ellipse rx=".4" ry=".06" fill="#0004"/><rect x="-.09" y="-.62" width=".18" height=".62" rx=".08" fill="#17191d"/>` + (o.face ? "" : `<rect x="-.12" y="-.8" width=".24" height=".1" fill="#c22"/>`) + `<path d="M-.4 -1.02 H.4" stroke="#17191d" stroke-width=".06"/><path d="M-.3 -.7 Q-.32 -1.4 0 -1.42 Q.32 -1.4 .3 -.7 Z" fill="${COUL[o.c || "noir"]}"/><circle cy="-1.58" r=".17" fill="#c9343a"/>` + (o.face ? `<rect x="-.12" y="-1.62" width=".24" height=".1" fill="#27323e"/><circle cy="-.95" r=".14" fill="#fffbd0"/>` : ""),
 velo: o => `<ellipse rx=".35" ry=".05" fill="#0004"/><rect x="-.035" y="-.7" width=".07" height=".7" rx=".03" fill="#17191d"/><path d="M-.3 -1 H.3" stroke="#17191d" stroke-width=".05"/><path d="M-.12 -.2 L-.16 -.85 H.16 L.12 -.35" stroke="#2e3a55" stroke-width=".12" fill="none"/><path d="M-.22 -.85 Q-.24 -1.42 0 -1.44 Q.24 -1.42 .22 -.85 Z" fill="${COUL[o.c || "jaune"]}"/><circle cy="-1.6" r=".14" fill="${o.casque === 0 ? "#3b2a20" : "#eceef0"}"/><circle cy="-.6" r=".05" fill="#e33"/>` + (o.bras === "g" ? `<path d="M-.18 -1.3 L-.75 -1.28" stroke="${COUL[o.c || "jaune"]}" stroke-width=".12" stroke-linecap="round"/>` : ""),
 trottinette: () => `<ellipse rx=".3" ry=".05" fill="#0004"/><rect x="-.12" y="-.16" width=".24" height=".08" fill="#17191d"/><rect x="-.04" y="-.14" width=".08" height=".14" fill="#17191d"/><g transform="translate(0 -.14)">${perso("#c9343a", .98)}</g><path d="M-.26 -1.1 H.26" stroke="#17191d" stroke-width=".05"/>`,
 pieton: o => perso(COUL[o.c || "orange"]),
 enfant: o => perso(COUL[o.c || "jaune"], .72) + `<rect x="-.13" y="-1" width=".26" height=".32" rx=".05" fill="#2563b0"/>`,
 canne: () => perso(COUL.bleu) + `<path d="M.2 -.95 L.5 0" stroke="#fff" stroke-width=".05"/>`,
 fauteuil: () => `<circle cx="-.02" cy="-.32" r=".32" fill="none" stroke="#17191d" stroke-width=".07"/><g transform="translate(0 .1)">${perso(COUL.vert, .8)}</g>`,
 ballon: () => `<circle cy="-.18" r=".18" fill="#c9343a"/><path d="M-.18 -.18 H.18" stroke="#fff" stroke-width=".05"/>`,
 cone: () => `<path d="M-.22 0 L-.05 -.75 H.05 L.22 0 Z" fill="#e8681c"/><path d="M-.14 -.35 H.14 L.1 -.52 H-.1 Z" fill="#fff"/>`,
 triangle: () => `<path d="M0 -.6 L.36 0 H-.36 Z" fill="none" stroke="#e02424" stroke-width=".12" stroke-linejoin="round"/>`,
 secouriste: () => perso(COUL.jaune) + `<path d="M-.23 -1 H.23 M-.23 -1.2 H.23" stroke="#fff" stroke-width=".06"/>`,
 cerf: () => `<g transform="translate(-1 -1.9) scale(.024)">${pictos.cerf("#7a5230")}</g>`,
 panneau: o => { const t = o.t || 2.1, h = o.h ?? 1.5, l = [].concat(o.n); return `<rect x="-.05" y="${-h - t * l.length}" width=".1" height="${h + t * l.length}" fill="#8d959e"/>` + l.map((n, i) => panneau(n, -t / 2, -h - t * (l.length - i), t)).join(""); },
 feu: o => { const on = (k, c) => o.e.includes(k) ? c : "#3a3f45"; return `<rect x="-.06" y="-2.6" width=".12" height="2.6" fill="#5e666f"/><rect x="-.42" y="-4.6" width=".84" height="2.1" rx=".2" fill="#15181c" stroke="#fff" stroke-width=".05"/><circle cy="-4.22" r=".26" fill="${on("r", "#ff2d20")}"/><circle cy="-3.55" r=".26" fill="${on("o", "#ffa51f")}"/><circle cy="-2.88" r=".26" fill="${on("v", "#25d366")}"/>` + (o.fleche ? `<rect x=".48" y="-3.2" width=".7" height=".64" rx=".1" fill="#15181c" stroke="#fff" stroke-width=".04"/><path d="M.6 -2.88 H.95 M.84 -3.02 L1 -2.88 L.84 -2.74" stroke="#ffa51f" stroke-width=".1" fill="none"/>` : ""); },
 feuRouge: () => `<rect x="-.06" y="-2.4" width=".12" height="2.4" fill="#5e666f"/><path d="M0 -4 L1 -2.3 H-1 Z" fill="#fff" stroke="${ROUGE}" stroke-width=".18"/><rect x="-.4" y="-2.3" width=".8" height=".8" fill="#15181c"/><circle cy="-1.9" r=".28" fill="#ff2d20"/><circle cy="-1.9" r=".5" fill="#ff2d20" opacity=".3"/>`,
 agent: o => perso("#1b2c52", 1, "#1b2c52") + `<rect x="-.16" y="-1.8" width=".32" height=".1" fill="#1b2c52"/>` + (o.g === "leve" ? `<path d="M.18 -1.35 L.34 -2" stroke="#1b2c52" stroke-width=".13" stroke-linecap="round"/><circle cx=".35" cy="-2.08" r=".09" fill="#fff"/>` : o.g === "bras" ? `<path d="M-.75 -1.32 H.75" stroke="#1b2c52" stroke-width=".13" stroke-linecap="round"/><circle cx="-.8" cy="-1.32" r=".08" fill="#fff"/><circle cx=".8" cy="-1.32" r=".08" fill="#fff"/>` : ""),
 arbre: o => `<rect x="-.2" y="-2" width=".4" height="2" fill="#6d4c33"/><ellipse cy="-3.6" rx="1.7" ry="2.1" fill="${o.f || "#4d8a4c"}"/><ellipse cx="-.5" cy="-4" rx=".9" ry="1.1" fill="#ffffff18"/>`,
 barriereT: () => `<rect x="-1.6" y="-1" width="3.2" height=".35" fill="#fff"/><path d="M-1.6 -1 h.5 v.35 h-.5z M-.6 -1 h.5 v.35 h-.5z M.4 -1 h.5 v.35 h-.5z M1.3 -1 h.3 v.35 h-.3z" fill="${ROUGE}"/><path d="M-1.2 0 V-.7 M1.2 0 V-.7" stroke="#777" stroke-width=".08"/>`,
 lampadaire: () => `<path d="M0 0 V-6 Q0 -6.6 -1.2 -6.6" stroke="#5e666f" stroke-width=".14" fill="none"/><rect x="-1.6" y="-6.7" width=".6" height=".16" fill="#dfe3e8"/>`
};
const pose = ([t, x, z, o = {}]) => `<g transform="translate(${X(x, z)} ${Y(z)}) scale(${n1(F / z)})">${O[t](o)}</g>`;
const mur = (x, z1, z2, h, c) => { let s = poly([[x, z1], [x, z2], [x, z2, h], [x, z1, h]], c); for (let e = 1; e + 1.6 < h; e += 2.8) for (let z = z1 + 1; z + 1.4 < z2; z += 2.7) s += poly([[x, z, e], [x, z + 1.2, e], [x, z + 1.2, e + 1.5], [x, z, e + 1.5]], "#4d5a68", .75); return s; };
let no = 0;
function scene(o = {}) {
 const t = o.t || "route", id = "s" + (++no), nuit = o.m === "nuit", obj = [...(o.o || [])];
 const ciel = { nuit: "#0d1730", pluie: "#8d99a6", brouillard: "#cfd4d8", neige: "#c9d3dc", soir: "#f0b27a" }[o.m] || "#a9d0ec";
 const herbe = o.m === "neige" ? "#edf1f4" : nuit ? "#1c2a22" : t === "ville" ? "#b9bdc1" : "#86ab62", route = nuit ? "#25282d" : o.m === "neige" ? "#b7bfc6" : o.m === "pluie" ? "#4a5057" : "#5b6067";
 let s = `<rect width="640" height="400" fill="${ciel}"/>`;
 if (o.m === "soir") s += `<circle cx="330" cy="135" r="30" fill="#fff1c4"/><circle cx="330" cy="135" r="60" fill="#fff1c4" opacity=".4"/>`;
 if (t !== "ville" && !nuit) s += `<path d="M0 158 Q90 118 190 146 T400 138 T640 150 V160 H0 Z" fill="${o.m === "neige" ? "#dfe6eb" : "#6f9a63"}" opacity=".8"/>`;
 s += `<rect y="${HY}" width="640" height="${400 - HY}" fill="${herbe}"/>`;
 let g1, d1; // bords de la chaussée
 if (t === "auto") {
  const n = o.voies || 3, i = o.voie || 0; d1 = 1.75 + 3.5 * i; g1 = d1 - 3.5 * n;
  s += sol(g1 - 1, d1 + 3.1, Z0, ZF, route) + ligne(g1, 1, 0, .22) + ligne(d1, 20, 7, .26);
  for (let k = 1; k < n; k++) s += (o.reservee && k === n - 1) ? ligne(g1 + 3.5, 3, 3.5, .28) : ligne(g1 + 3.5 * k, 3, 9, .16);
  s += poly([[g1 - 1.1, Z0, .5], [g1 - 1.1, ZF, .5], [g1 - 1.1, ZF, .85], [g1 - 1.1, Z0, .85]], "#c4c9cf") + poly([[d1 + 3.5, Z0, .5], [d1 + 3.5, ZF, .5], [d1 + 3.5, ZF, .85], [d1 + 3.5, Z0, .85]], "#c4c9cf");
  if (o.reservee) s += `<g transform="translate(${X(g1 + 1.75, 11)} ${Y(11)}) scale(${n1(F / 11)} ${n1(F / 11 * .28)})"><path d="M0 -2.2 L.8 0 L0 2.2 L-.8 0 Z" fill="none" stroke="#fff" stroke-width=".28"/></g>`;
  if (o.sortie) s += poly([[d1, 7], [d1 + 3.6, 7], [d1 + 17, 46], [d1 + 11, 46], [d1, 24]], route) + poly([[d1 + .1, 24], [d1 + 11, 46], [d1 + 10.6, 46], [d1 - .1, 24]], "#fff");
 } else {
  d1 = 1.75; g1 = o.sens ? -1.75 : -5.25;
  if (t === "ville") s += sol(d1, 5, Z0, ZF, nuit ? "#3a3d42" : "#cfd1d2") + sol(-9, g1, Z0, ZF, nuit ? "#3a3d42" : "#cfd1d2") + sol(d1, d1 + .18, Z0, ZF, "#f1f1ee") + sol(g1 - .18, g1, Z0, ZF, "#f1f1ee");
  s += sol(g1, d1, Z0, ZF, route);
  if (t === "route" && o.rive !== 0) s += ligne(d1 - .15, 3, 3.5, .18) + ligne(g1 + .15, 3, 3.5, .18);
  const a = o.l ?? (o.sens ? "" : "d");
  if (a === "d") s += ligne(-1.75, 3, 9); if (a === "c") s += ligne(-1.75, 1, 0, .16);
  if (a === "a") s += ligne(-1.75, 3, 1.33); // ligne d'avertissement, ou de dissuasion
  if (a === "m") s += ligne(-1.9, 1, 0, .13) + ligne(-1.6, 3, 1.33, .13); // discontinue de mon côté
  if (a === "n") s += ligne(-1.9, 3, 1.33, .13) + ligne(-1.6, 1, 0, .13); // continue de mon côté
  if (o.cycle) s += sol(d1 - 1.3, d1 - 1.18, Z0, ZF, "#fff") + sol(d1 - 1.18, d1, Z0, ZF, "#5f9b74");
 }
 if (o.croix) { const z = o.croix; s += sol(-70, 70, z, z + 6, route) + (t === "ville" ? "" : ""); if (o.l !== "0") s += sol(g1, d1, z, z + 6, route); }
 if (o.pp) for (let x = g1 + .3; x + .5 < d1; x += 1) s += sol(x, x + .5, o.pp, o.pp + 3, "#fff");
 if (o.stop) s += sol(-1.7, d1, o.stop, o.stop + .5, "#fff"); if (o.ced) for (let x = -1.65; x < d1 - .3; x += .75) s += sol(x, x + .5, o.ced, o.ced + .5, "#fff");
 if (o.jaune) s += o.jaune === "c" ? sol(d1 + .02, d1 + .2, Z0, 60, "#f2c21a") : Array.from({ length: 14 }, (_, i) => sol(d1 + .02, d1 + .2, 3 + i * 3, 4.8 + i * 3, "#f2c21a")).join("");
 if (o.zigzag) s += `<path d="${Array.from({ length: 9 }, (_, i) => (i ? "L" : "M") + X(d1 - (i % 2 ? .3 : 1.9), 7 + i * 2) + " " + Y(7 + i * 2)).join(" ")}" stroke="#f2c21a" stroke-width="3" fill="none"/>`;
 if (o.rail) s += sol(-70, 70, o.rail, o.rail + .25, "#c9cdd2") + sol(-70, 70, o.rail + 1.4, o.rail + 1.65, "#c9cdd2");
 if (o.flaque) s += `<ellipse cx="${X(0, 9)}" cy="${Y(9)}" rx="80" ry="11" fill="#9fb4c6" opacity=".8"/>`;
 if (o.tunnel) { const a = g1 - 1, b = d1 + 3.2, h = 5; s += `<rect width="640" height="${HY + 1}" fill="#26292e"/>` + poly([[a, Z0], [a, ZF], [a, ZF, h], [a, Z0, h]], "#6b6f73") + poly([[b, Z0], [b, ZF], [b, ZF, h], [b, Z0, h]], "#777b7f") + poly([[a, Z0, h], [b, Z0, h], [b, ZF, h], [a, ZF, h]], "#3c4045"); for (let z = 5; z < 90; z += 6) s += poly([[a + 3, z, h], [a + 3.7, z, h], [a + 3.7, z + 2.5, h], [a + 3, z + 2.5, h]], "#ffe9a8") + poly([[b - 3.7, z, h], [b - 3, z, h], [b - 3, z + 2.5, h], [b - 3.7, z + 2.5, h]], "#ffe9a8"); s += poly([[b, 13, .3], [b, 16, .3], [b, 16, 2.6], [b, 13, 2.6]], "#1c8a4b") + poly([[b, 13.6, 2.8], [b, 15.4, 2.8], [b, 15.4, 3.5], [b, 13.6, 3.5]], "#dff5e6"); }
 // décor
 let decor = "";
 if (t === "ville") { const cs = nuit ? ["#3b3f4a", "#444351", "#36404a"] : ["#e3cfb0", "#d9b7a0", "#cfd4cc", "#e8dcc4"]; for (let z = 64, i = 0; z > 3; z -= 10, i++) { const h = 6 + (i * 37 % 5), z1 = Math.max(z - 10, 4); if (!(o.croix && z1 < o.croix + 6 && z > o.croix)) decor += mur(5.4, z1, z - .3, h, cs[i % cs.length]) + mur(-9.4, z1, z - .3, h + 1, cs[(i + 1) % cs.length]); } if (o.arbres) obj.push(["arbre", 4.4, 16], ["arbre", 4.4, 26]); }
 else if (o.nu !== 1) { const f = o.m === "neige" ? "#dfe8ee" : nuit ? "#1f3b2c" : "#4d8a4c", dx = d1 + (t === "auto" ? 7 : 6); [[70, 0], [48, 2], [34, 1], [24, 4]].forEach(([z, e]) => { if (!(o.croix && Math.abs(z - o.croix - 3) < 5)) decor += pose(["arbre", dx + e, z, { f }]) + pose(["arbre", g1 - 6 - e, z + 5, { f }]); }); }
 s += decor + obj.sort((a, b) => b[2] - a[2]).map(pose).join("");
 if (o.m === "pluie") { let r = ""; for (let i = 0; i < 90; i++) { const x = i * 97 % 640, y = i * 61 % 340; r += `M${x} ${y}l-5 16`; } s += `<path d="${r}" stroke="#e8f0f6" stroke-width="1.6" opacity=".6"/>`; }
 if (o.m === "neige") for (let i = 0; i < 70; i++) s += `<circle cx="${i * 97 % 640}" cy="${i * 61 % 340}" r="${2 + i % 3}" fill="#fff" opacity=".9"/>`;
 if (o.m === "brouillard") s += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3d8db"/><stop offset=".42" stop-color="#d3d8db"/><stop offset=".56" stop-color="#d3d8db" stop-opacity=".6"/><stop offset="1" stop-color="#d3d8db" stop-opacity=".1"/></linearGradient></defs><rect width="640" height="400" fill="url(#${id})"/>`;
 if (nuit) s += `<defs><radialGradient id="${id}" cx=".5" cy=".72" r="${o.pleins ? .75 : .45}"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".28"/><stop offset=".6" stop-color="#05081a" stop-opacity=".25"/><stop offset="1" stop-color="#05081a" stop-opacity=".72"/></radialGradient></defs><rect width="640" height="400" fill="url(#${id})"/>`;
 if (nuit) for (const [k, x, z, c = {}] of obj) if (/voiture|camion|moto|bus/.test(k)) for (const e of k === "moto" ? [0] : [-.7, .7]) s += `<circle cx="${X(x + e, z)}" cy="${Y(z, .68)}" r="${n1((c.face ? 1.1 : .5) * F / z)}" fill="${c.face ? "#fff3c0" : "#ff3020"}" opacity=".3"/><circle cx="${X(x + e, z)}" cy="${Y(z, .68)}" r="${n1((c.face ? .3 : .15) * F / z)}" fill="${c.face ? "#fffdf0" : "#ff5040"}"/>`;
 // habitacle
 s += `<path d="M0 0 H640 V14 Q320 -4 0 14 Z M0 0 H22 L0 120 Z M640 0 H618 L640 120 Z" fill="#1b1e23"/><path d="M0 400 V352 Q120 326 320 332 Q520 326 640 352 V400 Z" fill="#1b1e23"/><path d="M120 400 Q130 338 225 336 Q320 338 330 400 Z" fill="#2a2e35"/>`;
 s += `<rect x="163" y="349" width="124" height="42" rx="8" fill="#0b0d10"/><text x="225" y="382" font-size="34" font-weight="600" text-anchor="middle" fill="#fff" font-family="Fredoka,Arial,sans-serif">${o.v ?? 0}</text><text x="256" y="382" font-size="11" fill="#aeb6bf" font-family="Fredoka,Arial,sans-serif">km/h</text>`;
 const cl = (x, k, on) => `<path d="M${x} 370 l${14 * k} -11 v7 h${10 * k} v8 h${-10 * k} v7 Z" fill="${on ? "#27d267" : "#3b4149"}"/>`;
 s += cl(140, 1, false).replace("M140", "M136").replace("#3b4149", o.cl === "g" ? "#27d267" : "#3b4149") + cl(314, -1, o.cl === "d");
 s += `<rect x="398" y="350" width="120" height="40" rx="6" fill="#11151a"/><path d="M410 380 L440 362 L470 372 L506 358" stroke="#3d8bfd" stroke-width="4" fill="none"/>`;
 if (o.retro !== undefined) s += `<svg x="430" y="16" width="170" height="56" viewBox="0 0 170 56"><rect width="170" height="56" rx="12" fill="#0b0d10"/><clipPath id="r${id}"><rect x="5" y="5" width="160" height="46" rx="8"/></clipPath><g clip-path="url(#r${id})"><rect width="170" height="26" fill="${nuit ? "#101a30" : "#b9d6ea"}"/><rect y="24" width="170" height="32" fill="${herbe}"/><path d="M60 56 L82 24 H92 L130 56 Z" fill="${route}"/>${o.retro ? `<g transform="translate(${o.retro[1] || 92} 49) scale(${o.retro[2] || 19})">${O[o.retro[0]]({ face: 1, c: o.retro[3] || "rouge", feux: 1, gyro: o.retro[4] })}</g>` : ""}</g></svg>`;
 return `<svg viewBox="0 0 640 400" role="img" aria-label="Vue depuis le volant">${s}</svg>`;
}
/* ---------- Carrefour vu du dessus ---------- */
const DEP = { S: [342, 330, 0], N: [298, 70, 180], E: [476, 178, 270], O: [164, 222, 90] }, SOR = { S: [298, 385], N: [342, 15], E: [625, 222], O: [15, 178] }, PAN = { S: [398, 318], N: [196, 34], E: [440, 96], O: [150, 262] };
const auto2 = (c, t) => t === "velo" ? `<rect x="-2" y="-18" width="4" height="36" rx="2" fill="#17191d"/><ellipse rx="9" ry="7" fill="${c}"/><circle r="5" cy="-2" fill="#fff"/>` : t === "moto" ? `<rect x="-4" y="-20" width="8" height="40" rx="4" fill="#17191d"/><ellipse rx="11" ry="8" fill="${c}"/><circle r="6" cy="-2" fill="#222"/>` : t === "tram" ? `<rect x="-17" y="-40" width="34" height="104" rx="9" fill="${c}"/><rect x="-12" y="-34" width="24" height="12" rx="4" fill="#27323e"/><path d="M-12 -12 H12 M-12 14 H12 M-12 40 H12" stroke="#fff" stroke-width="3"/>` : `<rect x="-14" y="-26" width="28" height="52" rx="8" fill="${c}"/><path d="M-11 -10 Q0 -16 11 -10 L9 0 H-9 Z M-9 14 H9 L10 20 H-10 Z" fill="#27323e"/><rect x="-12" y="-26" width="7" height="4" fill="#fff6c4"/><rect x="5" y="-26" width="7" height="4" fill="#fff6c4"/>` + (t === "gyro" ? `<rect x="-9" y="3" width="18" height="6" rx="2" fill="#1d6dff"/><circle cy="6" r="17" fill="#1d6dff" opacity=".35"/>` : "");
function carrefour(o) {
 const b = o.b || "NSEO", R = "#666b72", rd = o.rond; let s = `<rect width="640" height="400" fill="#a9c48a"/>`;
 const br = { N: [276, 0, 88, 200], S: [276, 200, 88, 200], E: [320, 156, 320, 88], O: [0, 156, 320, 88] };
 for (const k of b) { const [x, y, w, h] = br[k]; s += `<rect x="${x - (h > w ? 8 : 0)}" y="${y - (w > h ? 8 : 0)}" width="${w + (h > w ? 16 : 0)}" height="${h + (w > h ? 16 : 0)}" fill="#d5d7d6"/>`; }
 if (rd) s += `<circle cx="320" cy="200" r="138" fill="#d5d7d6"/>`;
 for (const k of b) { const [x, y, w, h] = br[k]; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${R}"/>`; }
 s += `<rect x="276" y="156" width="88" height="88" fill="${R}"/>`;
 const lim = rd ? 132 : 50, dash = `stroke="#fff" stroke-width="4" stroke-dasharray="16 12"`;
 if (b.includes("N")) s += `<path d="M320 0 V${200 - lim}" ${dash}/>`; if (b.includes("S")) s += `<path d="M320 ${200 + lim} V400" ${dash}/>`; if (b.includes("E")) s += `<path d="M${320 + lim} 200 H640" ${dash}/>`; if (b.includes("O")) s += `<path d="M0 200 H${320 - lim}" ${dash}/>`;
 if (rd) s += `<circle cx="320" cy="200" r="130" fill="${R}"/><circle cx="320" cy="200" r="52" fill="#d5d7d6"/><circle cx="320" cy="200" r="45" fill="#86ab62"/>`;
 const q = rd ? 84 : 0, bar = { S: [324, 246 + q * .97, 38, 6], N: [278, 148 - q * .97, 38, 6], E: [366 + q * .97, 160, 6, 38], O: [268 - q * .97, 204, 6, 38] };
 for (const [k, n] of Object.entries(o.sig || {})) {
  const [x, y, w, h] = bar[k];
  if (n === "stop" || /^feu/.test(n)) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;
  if (n === "cedez" || (rd && n === "giratoire")) s += w > h ? `<path d="M${x} ${y + 3} H${x + w}" stroke="#fff" stroke-width="6" stroke-dasharray="9 5"/>` : `<path d="M${x + 3} ${y} V${y + h}" stroke="#fff" stroke-width="6" stroke-dasharray="9 5"/>`;
  let [px, py] = PAN[k]; if (rd) [px, py] = { S: [402, 330], N: [186, 10], E: [500, 84], O: [96, 262] }[k];
  if (/^feu/.test(n)) { const e = n[3]; s += `<rect x="${px + 8}" y="${py - 8}" width="30" height="74" rx="8" fill="#15181c" stroke="#fff" stroke-width="2"/>` + [["r", "#ff2d20"], ["o", "#ffa51f"], ["v", "#25d366"]].map(([c, f], i) => `<circle cx="${px + 23}" cy="${py + 7 + i * 22}" r="8.5" fill="${e === c ? f : "#3a3f45"}"/>`).join(""); }
  else s += panneau(n, px, py, 56);
 }
 if (o.agent) s += `<circle cx="320" cy="200" r="15" fill="#1b2c52"/><path d="${o.agent === "NS" ? "M320 172 V228" : "M292 200 H348"}" stroke="#1b2c52" stroke-width="9" stroke-linecap="round"/><circle cx="320" cy="200" r="8" fill="#fff"/>`;
 if (o.ppE) for (let y = 160; y < 242; y += 14) s += `<rect x="374" y="${y}" width="26" height="8" fill="#fff"/>`;
 const mobiles = [["S", o.va || "N", "bleu", "", "Moi"], ...(o.a || [])];
 let voit = "", fle = "";
 for (const [d, v, c, t, nom] of mobiles) {
  if (d === "R") { voit += `<g transform="translate(410 200) rotate(0)">${auto2(COUL[c], t)}</g>`; fle += `<path d="M410 168 Q396 118 340 108" stroke="${COUL[c]}" stroke-width="6" fill="none" stroke-dasharray="12 7"/><path d="M344 96 L324 107 L342 120 Z" fill="${COUL[c]}"/>`; continue; }
  let [x, y, r] = DEP[d]; if (rd) [x, y] = { S: [342, 362], N: [298, 38], E: [500, 178], O: [140, 222] }[d];
  if (t === "tram") { const m = { S: [0, 20], N: [0, -20], E: [20, 0], O: [-20, 0] }[d]; x += m[0]; y += m[1]; }
  voit += `<g transform="translate(${x} ${y}) rotate(${r})">${auto2(COUL[c], t)}</g>`;
  if (nom) voit += `<text x="${x + 24}" y="${rd ? y + 6 : y + 38}" font-size="19" font-weight="600" fill="#fff" stroke="#15181c" stroke-width="4" paint-order="stroke" font-family="Fredoka,Arial,sans-serif">${nom}</text>`;
  if (!rd && v) { const k = { S: [0, -1], N: [0, 1], E: [-1, 0], O: [1, 0] }[d], x1 = x + k[0] * 32, y1 = y + k[1] * 32, [ex, ey] = SOR[v], bout = { N: [ex, 88], S: [ex, 312], E: [452, ey], O: [188, ey] }[v];
   const cx = k[0] ? bout[0] : x1, cy = k[0] ? y1 : bout[1], droit = (k[0] && (v === "E" || v === "O")) || (k[1] && (v === "N" || v === "S")), px = k[0] ? (bout[0] === cx ? ex : cx) : x1, py = k[0] ? y1 : ey;
   fle += `<path d="M${x1} ${y1} ${droit ? `L${bout[0]} ${bout[1]}` : `Q${k[0] ? ex : x1} ${k[0] ? y1 : ey} ${bout[0]} ${bout[1]}`}" stroke="${COUL[c]}" stroke-width="6" fill="none" stroke-dasharray="12 7"/>`;
   const a = { N: 0, E: 90, S: 180, O: 270 }[v]; fle += `<path transform="translate(${bout[0]} ${bout[1]}) rotate(${a})" d="M0 -18 L12 3 H-12 Z" fill="${COUL[c]}"/>`; }
 }
 return `<svg viewBox="0 0 640 400" role="img" aria-label="Carrefour vu du dessus">${s}${fle}${voit}</svg>`;
}
/* ---------- Voyants ---------- */
const vt = (d, w = 4) => c => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const phare = (x, r) => `M${x} 18 Q${x + 26 * r} 18 ${x + 26 * r} 32 Q${x + 26 * r} 46 ${x} 46 Z`;
const V = {
 huile: ["rouge", vt("M8 28 L20 28 L24 22 H34 L38 28 L56 22 L42 44 H18 V34 L8 32 M58 30 V36")], batterie: ["rouge", vt("M8 20 H56 V48 H8 Z M16 20 V14 H24 V20 M40 20 V14 H48 V20 M15 33 H25 M39 33 H49 M44 28 V38")],
 temperature: ["rouge", vt("M32 10 V36 M32 12 H40 M32 20 H40 M32 28 H40 M8 46 Q14 40 20 46 T32 46 T44 46 T56 46 M8 54 Q14 48 20 54 T32 54 T44 54 T56 54")], frein: ["rouge", c => vt("M32 12 A20 20 0 1 1 31.9 12 M10 16 A28 28 0 0 0 10 48 M54 16 A28 28 0 0 1 54 48")(c) + `<path d="M29 20 H35 L34 36 H30 Z" fill="${c}"/><circle cx="32" cy="42" r="3" fill="${c}"/>`],
 abs: ["orange", c => vt("M32 12 A20 20 0 1 1 31.9 12 M10 16 A28 28 0 0 0 10 48 M54 16 A28 28 0 0 1 54 48", 3.5)(c) + txt("ABS", 37, 14, c, 32)], moteur: ["orange", vt("M14 24 H22 V18 H40 V24 H46 L52 30 V44 H42 L38 48 H20 L14 42 Z M8 28 V40 M8 34 H14 M31 12 V18 M25 12 H37 M52 34 H57 M57 28 V44")],
 pneu: ["orange", c => vt("M18 50 Q6 28 18 12 M46 50 Q58 28 46 12 M16 52 H48 M20 52 V57 M27 52 V57 M37 52 V57 M44 52 V57")(c) + `<path d="M29 18 H35 L34 36 H30 Z" fill="${c}"/><circle cx="32" cy="43" r="3" fill="${c}"/>`], airbag: ["rouge", c => vt("M20 20 V36 L30 50 H44 M20 36 L16 52 M12 16 L30 44")(c) + `<circle cx="22" cy="13" r="5" fill="${c}"/><circle cx="42" cy="28" r="10" fill="none" stroke="${c}" stroke-width="4"/>`],
 position: ["vert", vt("M28 22 H22 Q12 24 12 32 Q12 40 22 42 H28 Z M36 22 H42 Q52 24 52 32 Q52 40 42 42 H36 Z M6 20 L2 16 M4 32 H0 M6 44 L2 48 M58 20 L62 16 M60 32 H64 M58 44 L62 48")], croisement: ["vert", vt(phare(32, 1) + " M26 20 L8 26 M26 28 L8 34 M26 36 L8 42 M26 44 L8 50")],
 routeV: ["bleu", vt(phare(32, 1) + " M26 20 H8 M26 28 H8 M26 36 H8 M26 44 H8")], brouillardAR: ["orange", vt(phare(30, -1) + " M36 22 H58 M36 32 H58 M36 42 H58 M48 14 Q54 20 48 26 T48 38 T48 50")], brouillardAV: ["vert", vt(phare(34, 1) + " M28 20 L8 26 M28 31 L8 37 M28 42 L8 48 M18 14 Q24 20 18 26 T18 38 T18 52")],
 essence: ["orange", vt("M14 52 V14 H36 V52 Z M10 52 H40 M19 20 H31 V30 H19 Z M36 24 L46 32 V46 Q50 50 52 44 V28 L44 20")], ceinture: ["rouge", c => `<circle cx="32" cy="13" r="6" fill="${c}"/>` + vt("M20 52 V32 Q20 24 32 24 Q44 24 44 32 V52 M22 28 L44 48")(c)], esp: ["orange", vt("M18 28 L22 18 H42 L46 28 V38 H18 Z M24 38 V42 M40 38 V42 M20 46 Q28 50 20 58 M40 46 Q48 50 40 58")], detresse: ["rouge", vt("M32 10 L56 50 H8 Z M32 24 L44 44 H20 Z")]
};
const VC = { rouge: "#ff3b30", orange: "#ffa51f", vert: "#2fd66b", bleu: "#4b9bff" };
const voyant = n => `<svg viewBox="0 0 640 400" role="img" aria-label="Voyant du tableau de bord"><rect width="640" height="400" fill="#14171b"/><path d="M60 330 A200 200 0 0 1 60 90 M580 330 A200 200 0 0 0 580 90" fill="none" stroke="#3a4048" stroke-width="16"/><path d="M70 210 L150 160" stroke="#ff6b3d" stroke-width="6"/><path d="M570 210 L500 150" stroke="#ff6b3d" stroke-width="6"/><svg x="220" y="100" width="200" height="200" viewBox="-2 0 68 64" overflow="visible">${V[n][1](VC[V[n][0]])}</svg></svg>`;
/* ---------- Objets ---------- */
const B = (c, d) => `<svg viewBox="0 0 640 400" role="img" aria-label="Illustration"><rect width="640" height="400" fill="${c}"/>${d}</svg>`;
const T = (t, x, y, s, c = NOIR, a = "middle") => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" font-weight="600" font-family="Fredoka,Arial,sans-serif">${t}</text>`;
const siege = (x, s, d) => `<g transform="translate(${x} 0) scale(${s} 1)"><path d="M-70 300 L-50 150 Q-46 130 -20 134 L0 230 L80 240 Q96 262 78 300 Z" fill="${d}"/><circle cx="14" cy="150" r="30" fill="#e0ad88"/><path d="M-4 184 Q34 176 36 214 L74 222 V240 L0 236 Z" fill="${JAUNE}"/></g>`;
const objets = {
 verres: () => B("#e6ddd0", `<rect y="300" width="640" height="100" fill="#8a6748"/><g fill="#ffffffa0" stroke="#5a6470" stroke-width="4"><path d="M120 120 H200 L190 300 H130 Z"/><path d="M290 130 H370 Q370 220 330 226 Q290 220 290 130 Z M330 226 V296 M300 300 H360"/><path d="M470 200 H530 L525 300 H475 Z"/></g><path d="M124 160 H196 L189 298 H131 Z" fill="#e2a62a"/><path d="M294 170 H366 Q360 216 330 222 Q300 216 294 170 Z" fill="#8d1f3a"/><path d="M473 250 H528 L525 298 H475 Z" fill="#b3702a"/>`),
 telephone: () => B("#d6dde4", `<rect x="230" y="50" width="180" height="310" rx="26" fill="#15181c"/><rect x="242" y="74" width="156" height="262" rx="8" fill="#fff"/><rect x="256" y="96" width="110" height="38" rx="12" fill="#dfe5ec"/><rect x="284" y="146" width="102" height="38" rx="12" fill="#3d8bfd"/><rect x="256" y="196" width="80" height="38" rx="12" fill="#dfe5ec"/><path d="M212 120 Q190 200 212 280 M428 120 Q450 200 428 280" stroke="#8b97a4" stroke-width="8" fill="none"/>`),
 medicament: n => B("#dfe7ea", `<rect x="120" y="90" width="400" height="220" rx="10" fill="#fff" stroke="#9ba7b0" stroke-width="4"/><rect x="120" y="90" width="400" height="46" fill="#3f8f8a"/>` + (n ? `<path d="M320 156 L400 292 H240 Z" fill="${["", "#f6d21c", "#ef8a1d", "#d3232e"][n]}" stroke="${NOIR}" stroke-width="5"/><g transform="translate(278 194) scale(.84)">${pictos.auto(NOIR)}</g>` + T("Niveau " + n, 460, 270, 28) : T("COMPRIMÉS", 320, 230, 44, "#3f8f8a"))),
 fatigue: () => scene({ t: "auto", m: "nuit", v: 118, o: [["voiture", 0, 40, { c: "gris" }]] }),
 pneu: () => B("#dfe3e6", `<circle cx="320" cy="200" r="160" fill="#1d2025"/><circle cx="320" cy="200" r="98" fill="#aeb5bd"/><circle cx="320" cy="200" r="24" fill="#5e666f"/>${[0, 72, 144, 216, 288].map(a => `<rect x="308" y="110" width="24" height="70" fill="#6d757e" transform="rotate(${a} 320 200)"/>`).join("")}<circle cx="320" cy="200" r="148" fill="none" stroke="#3b4048" stroke-width="14" stroke-dasharray="12 9"/>`),
 triangleGilet: () => B("#d9dee2", `<path d="M190 90 L300 290 H80 Z" fill="none" stroke="#d3232e" stroke-width="34" stroke-linejoin="round"/><path d="M400 90 L440 80 Q475 120 510 80 L550 90 V310 H400 Z" fill="#d7ee2a" stroke="#98a817" stroke-width="4"/><path d="M400 200 H550 V222 H400 Z M400 252 H550 V274 H400 Z" fill="#eceff1"/><path d="M475 108 V310" stroke="#98a817" stroke-width="4"/>`),
 constat: () => B("#cfd8df", `<g transform="rotate(-4 320 200)"><rect x="150" y="40" width="340" height="320" fill="#fff" stroke="#9aa6b0" stroke-width="3"/>${T("CONSTAT AMIABLE", 320, 82, 28)}<rect x="170" y="100" width="146" height="180" fill="#dcebfa"/><rect x="324" y="100" width="146" height="180" fill="#fdf3c8"/>${T("A", 243, 132, 26)}${T("B", 397, 132, 26)}<path d="M182 152 H304 M182 176 H304 M182 200 H280 M336 152 H458 M336 176 H458 M336 200 H430" stroke="#8fa0ae" stroke-width="4"/><path d="M190 330 q20 -30 34 0 t40 -6 M360 330 q14 -34 30 0 t44 -8" stroke="#1650a0" stroke-width="4" fill="none"/></g>`),
 pls: () => B("#e4e0d6", `<ellipse cx="320" cy="312" rx="230" ry="16" fill="#0002"/><circle cx="146" cy="262" r="32" fill="#d9a27c"/><path d="M180 246 Q300 214 372 250 L372 296 Q280 300 184 288 Z" fill="#2f8a57"/><path d="M366 250 Q430 236 440 200 L474 212 Q462 280 380 296 Z" fill="#2e3a55"/><path d="M370 272 L530 282 V304 L370 298 Z" fill="#3c4a69"/><path d="M200 266 L236 306 L160 300" stroke="#d9a27c" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 massage: () => B("#e4e0d6", `<ellipse cx="320" cy="322" rx="240" ry="14" fill="#0002"/><circle cx="130" cy="290" r="30" fill="#d9a27c"/><path d="M160 270 H360 V314 H160 Z" fill="#c9343a"/><path d="M360 276 H540 V312 H360 Z" fill="#2e3a55"/><circle cx="286" cy="80" r="32" fill="#b9805b"/><path d="M262 112 Q330 96 352 170 L370 300 H300 L298 200 Z" fill="#2563b0"/><path d="M274 134 L252 262 M300 134 L262 262" stroke="#b9805b" stroke-width="18" stroke-linecap="round"/>`),
 dae: () => B("#dbe6df", `<rect x="190" y="70" width="260" height="260" rx="24" fill="${VERT}"/><path d="M320 280 Q220 210 232 156 Q250 110 296 124 Q314 130 320 148 Q326 130 344 124 Q390 110 408 156 Q420 210 320 280 Z" fill="#fff"/><path d="M334 134 L296 200 H326 L306 256 L354 184 H322 Z" fill="${VERT}"/>${T("DAE", 320, 316, 28, "#fff")}`),
 accident: (v = 0) => scene({ t: "route", v, nu: 0, o: [["cote", -1.5, 15, { c: "rouge", d: "g" }], ["voiture", 2.6, 22, { c: "gris", cl: "w" }], ["secouriste", 1.2, 13]] }),
 siegeDos: () => B("#d5dbe0", `<path d="M0 320 H640 V400 H0 Z" fill="#7d868f"/>${siege(330, -1, "#33383f")}<path d="M470 110 H560" stroke="${BLEU}" stroke-width="10"/><path d="M556 92 L588 110 L556 128 Z" fill="${BLEU}"/>${T("sens de la marche", 520, 84, 22, BLEU)}`),
 siegeFace: () => B("#d5dbe0", `<path d="M0 320 H640 V400 H0 Z" fill="#7d868f"/>${siege(310, 1, "#33383f")}<path d="M470 110 H560" stroke="${BLEU}" stroke-width="10"/><path d="M556 92 L588 110 L556 128 Z" fill="${BLEU}"/>${T("sens de la marche", 520, 84, 22, BLEU)}`),
 bagages: () => B("#bcd3e4", `<path d="M0 320 H640 V400 H0 Z" fill="#5b6067"/><path d="M60 300 V230 Q70 200 150 190 L230 120 H470 Q520 120 540 190 L570 200 V300 Z" fill="${COUL.bleu}"/><path d="M180 188 L240 136 H330 V188 Z M344 188 V136 H460 Q490 140 506 188 Z" fill="#27323e"/>${roue(165, 304, 40)}${roue(470, 304, 40)}<rect x="250" y="84" width="110" height="36" rx="5" fill="#8a5a34"/><rect x="368" y="70" width="90" height="50" rx="5" fill="#c9343a"/><path d="M240 121 H480" stroke="#17191d" stroke-width="6"/>`),
 portiere: () => scene({ t: "ville", v: 0, retro: ["velo", 100, 22, "jaune"], o: [["voiture", 0, 9, { c: "gris" }]] }),
 pompe: () => B("#dfe6da", `<rect x="210" y="60" width="170" height="290" rx="12" fill="${VERT}"/><rect x="232" y="86" width="126" height="76" fill="#15181c"/>${T("SP95-E10", 295, 118, 22, "#fff")}${T("1,00 L", 295, 148, 22, "#fff")}<path d="M380 140 Q450 140 446 230 Q444 300 480 290 V170 L456 146" stroke="#15181c" stroke-width="12" fill="none"/><circle cx="295" cy="230" r="34" fill="#fff"/>${T("E10", 295, 240, 26)}`),
 borne: () => B("#d9e6ee", `<rect x="190" y="70" width="120" height="270" rx="18" fill="#eceff1" stroke="#8b97a4" stroke-width="4"/><path d="M258 110 L222 176 H248 L238 226 L282 152 H254 Z" fill="${VERT}"/><path d="M310 200 Q380 200 380 270 Q380 330 440 300" stroke="#15181c" stroke-width="10" fill="none"/><path d="M430 340 V250 Q440 220 500 214 L540 170 H640 V340 Z" fill="${COUL.blanc}"/>${roue(520, 336, 34)}`),
 critair: () => B("#d9e6ee", `<circle cx="320" cy="200" r="140" fill="#fff" stroke="${VERT}" stroke-width="16"/><circle cx="320" cy="180" r="72" fill="#7a4aa0"/>${T("1", 320, 212, 92, "#fff")}${T("CRIT’AIR", 320, 300, 34, VERT)}`),
 permis: () => B("#dbe0e5", `<rect x="130" y="90" width="380" height="230" rx="18" fill="#f2c9cf" stroke="#c78d97" stroke-width="4"/><rect x="130" y="90" width="380" height="44" rx="18" fill="#d992a0"/>${T("PERMIS DE CONDUIRE", 340, 121, 24, "#4a1a26")}<rect x="154" y="154" width="96" height="124" fill="#fff"/><circle cx="202" cy="200" r="24" fill="#b9805b"/><path d="M164 278 Q166 232 202 232 Q238 232 240 278 Z" fill="#2e3a55"/><path d="M276 170 H470 M276 198 H440 M276 226 H470 M276 254 H400" stroke="#a86a77" stroke-width="7"/>`),
 plaqueA: () => scene({ t: "route", v: 78, o: [["voiture", 0, 8, { c: "rouge", A: 1 }]] }),
 controle: () => scene({ t: "ville", v: 0, o: [["agent", 1.4, 7, { g: "leve" }], ["voiture", 3.2, 13, { gyro: 1, face: 1, c: "blanc" }]] }),
 radar: () => scene({ t: "route", v: 97, o: [["panneau", 3.6, 13, { n: "v80" }]] }),
 carton: () => B("#dbe0e5", `<rect x="190" y="110" width="260" height="190" rx="8" fill="#fff" stroke="#9aa6b0" stroke-width="4"/>${T("CERTIFICAT", 320, 156, 26)}${T("D’IMMATRICULATION", 320, 186, 22)}<path d="M216 214 H424 M216 238 H380 M216 262 H424" stroke="#9aa6b0" stroke-width="6"/>`),
 embouteillage: () => scene({ t: "ville", v: 5, o: [["voiture", 0, 7, { c: "gris", stop: 1 }], ["voiture", 0, 15, { c: "rouge" }], ["voiture", 0, 24, { c: "blanc" }], ["bus", -3.5, 18, {}]] })
};
const montre = (...n) => { const l = n.length, t = l === 1 ? 250 : l === 2 ? 190 : 150, e = 640 / l; return B("#b7cfdf", `<path d="M0 330 H640 V400 H0 Z" fill="#86ab62"/>` + n.map((k, i) => { const x = e * i + e / 2, a = [].concat(k), tt = a.length > 1 ? t * .72 : t, h = tt * a.length, y0 = 195 - h / 2; return `<rect x="${x - 6}" y="${y0 + 20}" width="12" height="${400 - y0}" fill="#8d959e"/>` + a.map((c, j) => panneau(c, x - tt / 2, y0 + j * tt, tt)).join(""); }).join("")); };
g.Dessins = { scene, carrefour, voyant, objets, montre, panneau, P, V };
})(typeof window !== "undefined" ? window : globalThis);
