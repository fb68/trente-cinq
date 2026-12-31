// Fiches de cours : l’essentiel à savoir par thème. [titre, points, image facultative]
window.COURS = {
L: [
 ["Qui passe en premier ?", ["Aucun panneau, aucun feu : je cède à droite.", "Stop : arrêt complet, puis je cède à droite et à gauche.", "Cédez le passage : je cède, l’arrêt n’est obligatoire que si quelqu’un arrive.", "Losange jaune : je suis prioritaire jusqu’au panneau de fin.", "Sens giratoire : les véhicules déjà sur l’anneau passent avant moi.", "Je tourne à gauche : je laisse passer ceux d’en face."], ["c",{va:"N",a:[["E","O","rouge"]]}]],
 ["L’ordre d’autorité", ["1. Les gestes de l’agent", "2. Les feux", "3. Les panneaux", "4. Les règles de priorité", "Agent de face ou de dos, bras tendus : je m’arrête. Agent de profil : je passe."]],
 ["Les vitesses", ["Agglomération : 50 km/h", "Route à double sens sans séparateur : 80 km/h", "Deux voies ou plus dans mon sens, sans séparateur : 90 km/h", "Chaussées séparées : 110 km/h, 100 sous la pluie", "Autoroute : 130 km/h, 110 sous la pluie", "Moins de 50 mètres de visibilité : 50 km/h partout", "Permis probatoire : 110 sur autoroute, 100 sur chaussées séparées, 80 sur les autres routes"]],
 ["Les lignes", ["Continue : je ne la franchis pas, sauf pour chevaucher en dépassant un cycliste, si je vois loin.", "Discontinue : je peux la franchir pour dépasser ou tourner.", "Deux lignes accolées : je respecte celle qui est de mon côté.", "Traits longs et rapprochés : la ligne continue approche, je me rabats."], ["s",{t:"route",l:"m",v:78}]]
],
C: [
 ["L’alcool", ["Permis probatoire : moins de 0,2 g/L, donc zéro verre.", "Autres conducteurs : moins de 0,5 g/L.", "Un verre standard : 0,20 à 0,25 g/L en moyenne.", "Élimination : 0,10 à 0,15 g/L par heure. Rien ne l’accélère.", "Sanction : 6 points et 135 €. Délit à partir de 0,8 g/L."], ["o","verres"]],
 ["Drogues et médicaments", ["Drogues : interdites, quelle que soit la quantité. 6 points et un délit.", "Pictogramme jaune, niveau 1 : je lis la notice.", "Orange, niveau 2 : je demande un avis médical.", "Rouge, niveau 3 : je ne conduis pas."], ["o","medicament",3]],
 ["Les distances, par calcul rapide", ["Réaction en 1 seconde : dizaines × 3. À 90 km/h : 27 mètres.", "Arrêt sur sol sec : dizaines × dizaines. À 90 km/h : 81 mètres.", "Arrêt sur sol mouillé : j’ajoute la moitié. À 90 km/h : environ 120 mètres.", "Sécurité : 2 secondes au moins, ou deux traits du bord sur autoroute.", "Vitesse doublée : freinage quatre fois plus long."]],
 ["Fatigue et attention", ["Une pause toutes les 2 heures.", "Somnolence : je m’arrête et je dors 15 à 20 minutes.", "Heures à risque : 2 h à 5 h et 13 h à 15 h.", "Téléphone en main ou écouteurs : 135 € et 3 points, même au feu rouge."], ["o","telephone"]]
],
R: [
 ["Pluie, brouillard, neige", ["Pluie : croisement, et brouillard avant si elle est forte. Jamais le brouillard arrière.", "Brouillard : croisement, brouillard avant et arrière. Jamais les feux de route.", "Neige : comme le brouillard, avec des gestes très doux.", "Aquaplanage : je lâche l’accélérateur et je tiens le volant droit."], ["s",{t:"route",m:"pluie",v:70}]],
 ["La nuit", ["Feux de croisement : environ 30 mètres éclairés.", "Feux de route : environ 100 mètres.", "Je passe en croisement si je croise ou si je suis quelqu’un.", "Ébloui, je regarde le bord droit et je ralentis."], ["s",{t:"route",m:"nuit",v:70}]],
 ["Tunnel et passage à niveau", ["Tunnel : croisement, pas de demi-tour, distances respectées.", "Incendie en tunnel : moteur coupé, clé laissée, issue de secours à pied.", "Feu rouge clignotant au passage à niveau : arrêt absolu.", "Je ne m’engage jamais si je peux rester bloqué sur les rails."]],
 ["Autoroute et montagne", ["J’accélère sur la voie d’insertion et je cède à ceux qui y sont déjà.", "Sortie ratée : je continue jusqu’à la suivante.", "En descente : un rapport plus bas, le moteur retient la voiture.", "Croisement impossible en pente : celui qui descend s’arrête d’abord."]]
],
U: [
 ["Piétons", ["Je m’arrête dès qu’un piéton montre qu’il veut traverser. Sinon : 135 € et 6 points.", "Enfants, personnes âgées, canne blanche : encore plus de prudence.", "Un ballon sur la route annonce un enfant."], ["s",{t:"ville",v:30,pp:12,o:[["pieton",2.2,13]]}]],
 ["Vélos et trottinettes", ["Pour dépasser : 1 mètre en ville, 1,50 mètre ailleurs.", "Trottinette électrique : dès 14 ans, 25 km/h, une seule personne.", "Avant de tourner à droite ou d’ouvrir la portière : je regarde l’angle mort."], ["s",{t:"ville",v:28,o:[["velo",1,10]]}]],
 ["Motos, camions, bus", ["Une moto peut remonter entre les files, à 50 km/h au maximum.", "Je ne vois pas les rétroviseurs du camion : il ne me voit pas.", "Un camion s’écarte à gauche avant de tourner à droite.", "En ville, je laisse le bus quitter son arrêt."]]
],
D: [
 ["Le permis probatoire", ["6 points au départ, 12 points au bout de 3 ans sans infraction.", "Après une conduite accompagnée : 2 ans.", "Disque « A » à l’arrière.", "3 points perdus ou plus en une fois : stage obligatoire."], ["o","plaqueA"]],
 ["Les délais", ["Constat d’accident : 5 jours ouvrés", "Vol : 2 jours ouvrés", "Certificat d’immatriculation : 1 mois", "Contrôle technique : avant 4 ans, puis tous les 2 ans", "Code réussi : valable 5 ans"]],
 ["Excès de vitesse, points perdus", ["Moins de 5 km/h : 0 point, mais une amende", "De 5 à moins de 20 : 1 point", "De 20 à moins de 30 : 2 points", "De 30 à moins de 40 : 3 points", "De 40 à moins de 50 : 4 points", "50 et plus : 6 points, c’est un délit"]],
 ["Ce que permet le permis B", ["Un véhicule de 3,5 tonnes au maximum", "9 places au maximum, conducteur compris", "Une remorque de 750 kg au maximum, sans condition"]]
],
A: [
 ["Protéger, alerter, secourir", ["Protéger : feux de détresse, gilet, triangle à 30 mètres. Pas de triangle sur autoroute.", "Alerter : 112, 15, 18 ou 17. Par SMS : 114.", "Secourir : sans déplacer la victime, sauf danger immédiat."], ["o","accident"]],
 ["Les bons gestes", ["Inconscient, il respire : sur le côté.", "Inconscient, il ne respire pas : massage, 100 à 120 par minute, et défibrillateur.", "Gros saignement : j’appuie fort sur la plaie.", "Je ne retire pas le casque d’un motard.", "Je ne donne ni à boire ni à manger."], ["o","pls"]]
],
P: [
 ["S’installer", ["Je fais le tour de la voiture.", "Dans l’ordre : siège, volant, appui-tête, rétroviseurs, ceinture.", "Bras et jambes légèrement pliés."]],
 ["Arrêt et stationnement", ["Arrêt : court, le conducteur reste au volant ou tout près.", "Ligne jaune continue : ni arrêt, ni stationnement.", "Ligne jaune discontinue : arrêt possible, stationnement interdit.", "Jamais dans les 5 mètres avant un passage pour piétons.", "7 jours au maximum au même endroit."], ["m","stationInterdit","arretInterdit"]],
 ["Quitter la voiture", ["J’ouvre avec la main opposée à la portière.", "Les enfants descendent côté trottoir.", "En pente : frein à main, vitesse engagée, roues tournées vers le trottoir."]]
],
M: [
 ["La couleur des voyants", ["Rouge : je m’arrête tout de suite en sécurité.", "Orange : je fais contrôler rapidement.", "Vert ou bleu : une fonction est allumée.", "Rouges à connaître : huile, température, freins, batterie."], ["v","huile"]],
 ["Les pneus", ["Pression : une fois par mois et avant un long trajet, à froid.", "Rainures : 1,6 mm au minimum.", "Même marque et même type sur un essieu.", "Sous-gonflé : il chauffe, s’use et peut éclater."], ["o","pneu"]],
 ["Les niveaux", ["Huile : moteur froid, sol plat, entre mini et maxi.", "Liquide de refroidissement : jamais ouvert à chaud.", "Liquide de frein bas : fuite ou plaquettes usées, je fais contrôler."]]
],
S: [
 ["Ceinture et airbag", ["Ceinture à toutes les places, tous les trajets.", "Les moins de 18 ans : le conducteur est responsable.", "Haut de l’appui-tête au niveau du haut de la tête.", "Environ 25 cm entre moi et le volant."], ["v","ceinture"]],
 ["Les enfants", ["Siège adapté, en principe jusqu’à 10 ans.", "À l’arrière, sauf exceptions.", "Dos à la route à l’avant : airbag désactivé, toujours."], ["o","siegeDos"]],
 ["Chargement et panne", ["Une charge peut dépasser de 3 mètres au plus à l’arrière, jamais à l’avant.", "Elle doit être signalée au-delà d’un mètre.", "Gilet dans l’habitacle, triangle à bord.", "Panne sur autoroute : gilet, sortie à droite, derrière la glissière, sans triangle."], ["o","triangleGilet"]]
],
E: [
 ["Consommer moins", ["Vitesse régulière et freinages anticipés.", "Je lève le pied tôt, vitesse engagée.", "Moteur coupé à l’arrêt.", "Coffre de toit retiré quand il est vide.", "Pneus bien gonflés, climatisation modérée."], ["o","pompe"]],
 ["Crit’Air et pollution", ["La vignette classe les véhicules selon leur pollution.", "Elle sert dans les zones à faibles émissions et lors des pics.", "Pic de pollution : vitesse abaissée, certains véhicules interdits."], ["o","critair"]]
]
};
window.FAMILLES = [
 ["Priorités", "prioDroite prioCarrefour prioritaire finPrioritaire cedez stop giratoire cederEtroit prioEtroit"],
 ["Danger", "virageD virageG virages cassis ralentisseur retrecie glissante descente doubleSens vent danger travaux feuxAnnonce dangerPieton dangerEnfants cyclistes animaux vaches pnBarriere pnSans"],
 ["Interdiction", "sensInterdit circulInterdite gaucheInterdit droiteInterdit demiTour depasserInterdit distance stationInterdit arretInterdit v30 v50 v80 camionInterdit pietonInterdit veloInterdit hauteur largeur poids finDepasser fin50 finInterdictions"],
 ["Obligation", "toutDroit oblDroite contourner vitesseMini finVitesseMini veloOblige pietonOblige busOblige chaines"],
 ["Indication", "agglo finAgglo zone30 rencontre airePietonne sensUnique impasse parking passagePieton arretBus veloConseille autoroute finAutoroute accesReglemente urgence covoiturage zoneHiver"],
 ["Panonceaux et balises", "dist150 etendue baliseVirage baliseJ5"]
].map(([n, l]) => [n, l.split(" ")]);
