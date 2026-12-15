// Connaissances running embarquées : guide, séances types, modèles de plans.
// Tout est ici en dur : rien n'est demandé à une IA, rien ne coûte de token.
window.KNOWLEDGE = {
  guide: [
    {
      id: "seances", title: "🏃 Les séances types",
      body: [
        ["Footing", "40 à 60 min à une allure où tu peux parler (6:10 à 6:40 au km pour toi). C'est 80 % de ton volume."],
        ["Sortie longue", "1h30 à 4h30 selon la période. 6:30 à 7:00 au km sur le plat, marche active dans les côtes. Mange dès 45 min."],
        ["Côtes", "8 à 10 côtes de 45 s à 1 min 30 en montée dynamique, retour en marchant. Remplace le fractionné en préparation trail."],
        ["Piste courte", "8 × 400 m à l'allure 5 km (environ 4:45), 1 min 30 de récupération en trottinant. 15 à 20 min d'échauffement avant."],
        ["Piste longue", "6 × 1 000 m à l'allure 10 km (environ 5:00), 2 min de récupération."],
        ["Allure marathon", "3 × 3 km à l'allure marathon visée (5:20 pour 3h45), 3 min de récupération. À partir de 8 semaines avant le marathon."],
        ["Vélo", "1h à 2h facile. Endurance en plus, sans chocs pour les genoux."]
      ]
    },
    {
      id: "regles", title: "📏 Les règles du plan",
      body: [
        ["80 / 20", "80 % du volume en endurance facile, 20 % maximum en séances dures."],
        ["Une seule séance de qualité", "Une semaine les côtes, la suivante la piste. Jamais les deux dans la même semaine pendant une préparation ultra."],
        ["Progression", "Pas plus de 10 % de volume en plus d'une semaine à l'autre. Une semaine allégée (environ 70 %) toutes les 3 ou 4 semaines."],
        ["Les courses servent de séances", "Un semi au milieu d'une préparation se court en endurance active, pas à fond."],
        ["Affûtage", "Ultra : 3 semaines (environ 80 %, 60 %, puis 35 % du pic). Marathon : 2 à 3 semaines. Semi : 1 semaine."],
        ["Le genou d'abord", "Une douleur qui revient pendant une sortie : on coupe et on allège la semaine."]
      ]
    },
    {
      id: "renfo", title: "🦵 Renfo genou (rotule)",
      intro: "2 séances de 30 à 40 min par semaine. Mouvements lents et contrôlés, genou dans l'axe du pied. Une gêne légère est acceptable (2 sur 10 au maximum) si elle est revenue à la normale le lendemain matin.",
      exercises: [
        { fig: "squat", name: "Squat partiel", reps: "3 × 12", cue: "Fesses en arrière comme pour t'asseoir, descente jusqu'à 60° de flexion maximum, genoux au dessus des pieds." },
        { fig: "fente", name: "Fente arrière", reps: "3 × 10 par jambe", cue: "Grand pas en arrière, le genou arrière descend vers le sol, le genou avant reste au dessus de la cheville." },
        { fig: "marche", name: "Montée sur marche", reps: "3 × 10 par jambe", cue: "Pousse sur le talon du pied posé sur la marche, sans t'aider de la jambe arrière. Redescends lentement." },
        { fig: "pont", name: "Pont fessier sur une jambe", reps: "3 × 12", cue: "Monte le bassin en serrant les fessiers, une jambe tendue dans l'alignement. Tiens 2 s en haut." },
        { fig: "abduction", name: "Abduction couché", reps: "3 × 15 par jambe", cue: "Sur le côté, monte la jambe du dessus tendue, pointe de pied légèrement vers le bas. Possible avec un élastique." },
        { fig: "gainage", name: "Gainage", reps: "3 × 45 s face et côtés", cue: "Sur les avant bras, corps bien aligné des épaules aux chevilles, ventre serré, sans creuser le dos." }
      ],
      body: [
        ["Signe d'alerte", "Douleur sur le côté de la rotule quand tu restes assis genou plié : irritation de l'articulation rotule fémur. Jambe tendue régulièrement, glace, et retour progressif."],
        ["Règle de la douleur", "Pendant et après la course ou le renfo, la douleur doit rester à 2 sur 10 au plus, et revenir à ton niveau habituel le lendemain matin. Au dessus, tu réduis la charge, tu n'arrêtes pas forcément tout (approche de La Clinique du Coureur)."],
        ["Gérer la charge", "Quand le genou râle : courir moins long mais plus souvent, ralentir, éviter les descentes. Quand ça va mieux, tu remets d'abord la distance, puis la vitesse, puis les descentes."],
        ["Cadence", "Augmenter un peu la cadence (5 à 10 % de pas en plus par minute) et courir plus « silencieux » réduit la charge sur l'avant du genou."],
        ["Squat espagnol isométrique", "Exercice de kiné très utilisé pour la rotule : élastique solide derrière les genoux, accroché à un poteau, tu recules et tu descends en squat, tibias verticaux. Tiens 5 × 45 s. Il soulage souvent la douleur dans l'heure qui suit : utile avant une sortie quand le genou est sensible."],
        ["Le repos seul ne suffit pas", "Le syndrome rotulien se règle surtout par le renforcement des cuisses, des hanches et du tronc, et une reprise progressive, pas par l'arrêt complet."],
        ["Sources", "La Clinique du Coureur (Blaise Dubois et son équipe) : fiches « Douleur au genou » et « Stress mécanique » ; Major Mouvement (Xavier Dufour, kiné) : chaîne YouTube d'exercices et d'auto traitements ; Fullphysio pour le squat espagnol. À valider avec ton kiné si la douleur persiste."]
      ]
    },
    {
      id: "salle", title: "🏋️ Renfo en salle (Fitness Park)",
      intro: "Deux séances à alterner, 40 à 50 min chacune, en plus ou à la place du renfo à la maison. Charges modérées : tu dois finir chaque série avec 2 ou 3 répétitions en réserve. Pas de renfo jambes lourd la veille d'une sortie longue ou d'une séance de piste.",
      exercises: [
        { fig: "presse", name: "Presse à cuisses (séance A)", reps: "3 × 10", cue: "Pieds largeur de hanches en milieu de plateau. Descends jusqu'à 90° de genou, pas plus bas, et ne verrouille pas les genoux en haut." },
        { fig: "legcurl", name: "Leg curl assis (séance A)", reps: "3 × 12", cue: "Ischios : ramène le rouleau sous le siège en 1 s, remonte en 3 s. Ils protègent le genou et la course en descente." },
        { fig: "abducteur", name: "Machine abducteurs (séance A)", reps: "3 × 15", cue: "Moyen fessier : ouvre les jambes en gardant le dos collé au dossier. C'est lui qui garde ton genou dans l'axe." },
        { fig: "hipthrust", name: "Hip thrust (séance B)", reps: "3 × 10", cue: "Haut du dos sur le banc, barre ou machine sur les hanches. Monte jusqu'à l'alignement épaules, hanches, genoux et serre les fessiers 2 s." },
        { fig: "legext", name: "Leg extension en amplitude réduite (séance B)", reps: "3 × 12, charge légère", cue: "Seulement de 90° à 45° de flexion, jamais jambe tendue en fin de course. À arrêter si la rotule tire." },
        { fig: "mollets", name: "Mollets debout ou à la presse (séance B)", reps: "3 × 15", cue: "Montée rapide sur la pointe, descente lente sous le niveau de la marche. Essentiel pour l'ultra et les descentes." }
      ],
      body: [
        ["Échauffement", "8 à 10 min de vélo ou d'elliptique, puis une série légère par machine."],
        ["Gainage", "Fin de séance : planche 3 × 45 s, planche latérale 2 × 30 s par côté, ou machine abdominale."],
        ["Cardio sans choc", "Vélo, elliptique ou tapis incliné à 10 à 15 % en marche rapide : parfait pour ajouter du volume sans taper le genou, ou préparer les côtes de l'EcoTrail."],
        ["Pendant l'affûtage", "Dernière séance lourde 10 jours avant la course, puis seulement du gainage et de la mobilité."],
        ["À éviter", ""]
      ]
    },
    {
      id: "nutrition", title: "🍌 Nutrition en course",
      body: [
        ["Glucides", "Environ 60 g par heure dès que l'effort dépasse 1h30 : un gel ou une barre toutes les 35 à 45 min."],
        ["Eau", "400 à 600 ml par heure selon la chaleur, un peu plus si tu es malade ou s'il fait chaud."],
        ["Sel", "Une pastille ou une boisson salée toutes les 1h à 1h30 si tu transpires beaucoup."],
        ["Vraie nourriture", "Au delà de 2h30 : compote, pain d'épices, barre salée."],
        ["Règle d'or", "Rien de nouveau le jour de la course. Tout se teste en sortie longue."]
      ]
    },
    {
      id: "sante", title: "🤒 Malade, blessé, récupération",
      body: [
        ["Règle du cou", "Symptômes au dessus du cou (nez, gorge) sans fièvre : courir est en général possible, plus lentement. En dessous du cou (toux grasse, poitrine, courbatures, fièvre) : pas de course."],
        ["Médicaments", "Pas d'ibuprofène avant ou pendant une longue course. Pas de décongestionnant à la pseudoéphédrine. En cas de doute : pharmacien ou médecin."],
        ["Arrêt immédiat", "Douleur dans la poitrine, palpitations, vertiges, respiration qui siffle."],
        ["Après un marathon", "Une semaine sans course ou presque, puis 2 semaines de footings courts."],
        ["Après un ultra", "7 jours sans course, vélo très facile possible, puis 2 à 3 semaines de reprise progressive."],
        ["Os ou tendon ?", "Une douleur précise sur l'os, présente au repos ou la nuit : consulter (risque de fracture de fatigue). Une douleur seulement en mouvement est plus souvent mécanique."]
      ]
    },
    {
      id: "trail", title: "⛰️ Trail et ultra",
      body: [
        ["Marche en côte", "Dès le premier kilomètre, toutes les côtes qui te font monter le cardio."],
        ["Allure EcoTrail", "Environ 8:00 au km de moyenne, ravitaillements compris. Plus rapide que 2h20 au km 20 = parti trop vite."],
        ["Nuit", "Frontale testée, piles neuves. En mars, il fait nuit vers 19h00."],
        ["Matériel EcoTrail", "1,5 L d'eau, réserve alimentaire, gobelet 15 cl, frontale, brassard réfléchissant, couverture de survie, téléphone chargé, pièce d'identité, moyen de paiement."],
        ["Millau", "Départ 8h00. Accompagnateur à vélo possible sur la deuxième boucle (à confirmer avec l'organisation). Lumières et frontale pour finir de nuit."]
      ]
    },
    {
      id: "allures", title: "🎯 Objectif finisher ou chrono, et allures",
      intro: "Le générateur calcule tes allures à partir d'un temps cible, ou de tes meilleures sorties Strava des 90 derniers jours (formule de Riegel). Les repères ci dessous viennent des méthodes les plus utilisées et de la recherche sur l'endurance.",
      body: [
        ["80 % facile", "Les coureurs d'endurance qui progressent font environ 80 % de leur volume à faible intensité et 20 % en intensité (travaux de Stephen Seiler sur l'entraînement polarisé). Le piège classique : courir ses footings trop vite."],
        ["Footing", "Environ 12 à 22 % plus lent que l'allure marathon. Tu dois pouvoir parler en phrases complètes."],
        ["Sortie longue", "8 à 18 % plus lente que l'allure marathon. En préparation chrono, on y ajoute en fin de plan des blocs à allure course."],
        ["Seuil", "Proche de ton allure sur 15 km, ou de ce que tu tiendrais environ une heure à fond. Effort « confortablement difficile » (Daniels, allure T)."],
        ["Fractionné court", "Allure 5 km (Daniels, allure I) : 3 à 5 min d'effort, récupération égale. Au plus 8 % du volume de la semaine."],
        ["Finisher", "Une seule séance de qualité douce par semaine (fartlek, côtes), le reste en endurance. Le jour J, pars 5 % plus lentement que ton allure théorique."],
        ["Chrono", "Une ou deux séances de qualité par semaine, des blocs à allure course dans les sorties longues, et un objectif à moins de 3 % de ta forme actuelle. Au delà de 5 %, c'est rarement atteint en un seul plan."],
        ["Trail", "En trail, l'allure ne veut pas dire grand chose : on travaille au temps, au souffle et à la marche active en montée. Pour un chrono, on ajoute des côtes longues au seuil."],
        ["Sources", "Daniels' Running Formula (J. Daniels) ; Advanced Marathoning (P. Pfitzinger) ; Seiler, « What is best practice for training intensity distribution », 2010 ; Stöggl et Sperlich, Frontiers in Physiology, 2015 ; Riegel, « Athletic records and human endurance », 1981."]
      ]
    },
    {
      id: "chaussures", title: "👟 Chaussures",
      body: [
        ["Ton profil", ""],
        ["Tailles", ""],
        ["Choix sûr", ""],
        ["Plus léger et tenu", "Saucony Triumph 23 (272 g) : mousse plutôt ferme, semelle très large, talon très tenu."],
        ["À éviter", ""],
        ["Durée de vie", ""]
      ]
    }
  ],

  // Modèles de séances pour le générateur, par type d'objectif et par phase.
  // Variante « juste finir » : une seule séance de qualité douce, sorties longues en endurance, marche permise.
  finisher: {
    trail: {
      "Base": { we: "Sortie longue de {long} en forêt, en marchant les montées raides", wk: "2 footings, 1 footing vallonné, 2 renfo" },
      "Construction": { we: "Sortie longue de {long} avec du dénivelé, test nutrition et marche active en montée", wk: "2 footings, 1 séance de côtes courtes, 2 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo, vélo libre" },
      "Pic": { we: "Samedi : sortie de {long} avec sac, gels et frontale. Dimanche : 1h de footing ou de marche rapide", wk: "2 footings, 1 footing vallonné, 2 renfo" },
      "Affûtage": { we: "Sortie de {long} tranquille", wk: "2 footings, 1 renfo léger" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 40 min facile. Jeudi : 30 min. Veille : repos" }
    },
    marathon: {
      "Base": { we: "Sortie longue de {long} en endurance", wk: "2 footings, 1 fartlek de 6 × 1 min un peu plus vite, 1 renfo" },
      "Construction": { we: "Sortie longue de {long} en endurance, test gels et ravitos", wk: "2 footings, 1 séance de côtes, 1 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo" },
      "Pic": { we: "Sortie longue de {long} en endurance, avec la tenue du jour J", wk: "2 footings, 1 footing avec 3 × 10 min à allure marathon visée, 1 renfo" },
      "Affûtage": { we: "Sortie de {long} facile", wk: "2 footings, 1 footing avec 2 × 5 min à allure marathon visée" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 35 min facile. Jeudi : 25 min. Veille : repos" }
    },
    semi: {
      "Base": { we: "Sortie longue de {long}", wk: "2 footings, 1 fartlek de 6 × 1 min un peu plus vite, 1 renfo" },
      "Construction": { we: "Sortie longue de {long} en endurance", wk: "2 footings, 1 séance de côtes, 1 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts" },
      "Pic": { we: "Sortie longue de {long} dont 2 × 10 min à allure semi visée", wk: "2 footings, 1 fartlek de 8 × 1 min" },
      "Affûtage": { we: "Sortie de {long} facile", wk: "2 footings, 1 footing avec 3 × 3 min à allure semi" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 30 min facile. Jeudi : 20 min. Veille : repos" }
    }
  },
  templates: {
    trail: {
      "Base": { we: "Sortie longue de {long} en forêt, avec du dénivelé", wk: "2 footings, 1 séance de côtes courtes, 2 renfo" },
      "Construction": { we: "Sortie longue de {long} avec du dénivelé, test nutrition", wk: "2 footings, 1 séance de côtes longues (5 × 4 min au seuil en montée), 2 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo, vélo libre" },
      "Pic": { we: "Samedi : sortie de {long} avec sac, gels et frontale. Dimanche : 1h de footing", wk: "2 footings, 1 séance de côtes, 2 renfo" },
      "Affûtage": { we: "Sortie de {long} tranquille", wk: "2 footings, 1 renfo léger" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 40 min avec 5 × 1 min à allure course. Jeudi : 30 min. Veille : repos" }
    },
    marathon: {
      "Base": { we: "Sortie longue de {long} en endurance", wk: "2 footings, 1 séance de côtes, 2 renfo" },
      "Construction": { we: "Sortie longue de {long} avec les 30 dernières minutes à allure marathon", wk: "2 footings, 1 séance de piste ou d'allure marathon, 1 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo" },
      "Pic": { we: "Sortie longue de {long} dont 15 km à allure marathon", wk: "2 footings, 1 séance de 3 × 3 km à allure marathon, 1 renfo" },
      "Affûtage": { we: "Sortie de {long} avec 20 min à allure marathon", wk: "2 footings, 1 séance courte à allure marathon" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 40 min avec 3 × 1 km à allure marathon. Jeudi : 30 min. Veille : repos" }
    },
    semi: {
      "Base": { we: "Sortie longue de {long}", wk: "2 footings, 1 séance de côtes, 1 renfo" },
      "Construction": { we: "Sortie longue de {long} avec 20 min à allure semi", wk: "2 footings, 1 séance de piste, 1 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts" },
      "Pic": { we: "Sortie longue de {long} dont 2 × 4 km à allure semi", wk: "2 footings, 6 × 1 000 m à allure 10 km" },
      "Affûtage": { we: "Sortie de {long} facile", wk: "2 footings, 1 séance courte à allure semi" },
      "Course": { we: "Jour J : {race}", wk: "Mardi : 35 min avec 4 × 1 min vite. Jeudi : 25 min. Veille : repos" }
    }
  }
};

// Schémas des exercices de renfo : silhouettes simples, couleur du texte, accent orange pour le mouvement.
window.FIGS = (function () {
  const L = (pts) => `<polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const H = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="currentColor"/>`;
  const G = `<line x1="6" y1="104" x2="174" y2="104" stroke="currentColor" stroke-width="2" opacity=".25"/>`;
  // Chaque schéma a son propre identifiant de flèche : un identifiant partagé disparaît si la fiche qui le contient est repliée.
  let MK = "ah0";
  const A = (d) => `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#${MK})"/>`;
  const wrap = (body, label) => `<svg viewBox="0 0 180 112" role="img" aria-label="${label}"><defs><marker id="${MK}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>${G}${body}</svg>`;
  const fig = (id, build) => { MK = "ah-" + id; return build(); };
  return {
    squat: fig("squat", () => wrap(H(76, 22) + L("74,33 66,62") + L("72,40 100,50") + L("66,62 92,72 86,100 100,100") +
      `<path d="M78 66 A16 16 0 0 1 98 80" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="4 4"/><text x="104" y="82" font-size="13" font-weight="700" fill="var(--accent)">60°</text>` + A("M44 40 L44 70"), "Squat partiel")),
    fente: fig("fente", () => wrap(H(84, 18) + L("84,29 84,60") + L("84,38 84,62") + L("84,60 106,74 106,100 118,100") + L("84,60 66,92 44,100") + A("M40 84 L18 84"), "Fente arrière")),
    marche: fig("marche", () => wrap(`<rect x="96" y="78" width="72" height="26" rx="3" fill="currentColor" opacity=".18"/>` + H(84, 16) + L("85,27 88,56") + L("86,36 104,46") + L("88,56 112,60 112,78 124,78") + L("88,56 80,82 76,104") + A("M60 70 L60 36"), "Montée sur marche")),
    pont: fig("pont", () => wrap(H(20, 92) + L("30,96 84,70") + L("34,99 62,101") + L("84,70 110,58 116,100 128,100") + L("84,70 158,46") + A("M80 98 L80 80"), "Pont fessier sur une jambe")),
    abduction: fig("abduction", () => wrap(H(18, 84) + L("28,92 90,94") + L("26,84 20,70") + L("90,94 168,98") + L("90,90 160,58") + A("M168 92 Q178 78 172 62"), "Abduction couché")),
    presse: fig("presse", () => wrap(`<line x1="34" y1="100" x2="64" y2="56" stroke="currentColor" stroke-width="5" opacity=".3" stroke-linecap="round"/><line x1="40" y1="100" x2="92" y2="100" stroke="currentColor" stroke-width="5" opacity=".3"/><rect x="136" y="44" width="10" height="48" rx="3" fill="currentColor" opacity=".3" transform="rotate(-20 141 68)"/>` + H(52, 54) + L("56,64 72,92") + L("58,72 80,86") + L("72,92 100,62 132,72") + A("M140 94 L160 102"), "Presse à cuisses")),
    legcurl: fig("legcurl", () => wrap(`<rect x="44" y="72" width="64" height="10" rx="3" fill="currentColor" opacity=".3"/><line x1="48" y1="72" x2="48" y2="24" stroke="currentColor" stroke-width="5" opacity=".3"/><circle cx="128" cy="92" r="7" fill="currentColor" opacity=".4"/>` + H(62, 22) + L("62,33 64,66") + L("64,66 112,66 116,94") + L("63,42 82,58") + A("M132 104 Q120 108 106 102"), "Leg curl assis")),
    abducteur: fig("abducteur", () => wrap(`<rect x="66" y="66" width="48" height="10" rx="3" fill="currentColor" opacity=".3"/>` + H(90, 18) + L("90,29 90,64") + L("90,40 72,56") + L("90,40 108,56") + L("84,66 58,74 54,100") + L("96,66 122,74 126,100") + A("M48 70 L30 70") + A("M132 70 L150 70"), "Machine abducteurs")),
    hipthrust: fig("hipthrust", () => wrap(`<rect x="10" y="70" width="34" height="34" rx="3" fill="currentColor" opacity=".3"/><circle cx="84" cy="56" r="9" fill="var(--accent)" opacity=".85"/>` + H(30, 54) + L("40,62 84,64") + L("84,64 118,62 124,100 136,100") + A("M84 92 L84 76"), "Hip thrust")),
    legext: fig("legext", () => wrap(`<rect x="44" y="72" width="64" height="10" rx="3" fill="currentColor" opacity=".3"/><line x1="48" y1="72" x2="48" y2="24" stroke="currentColor" stroke-width="5" opacity=".3"/>` + H(62, 22) + L("62,33 64,66") + L("64,66 112,66 140,84") + L("63,42 82,58") + `<line x1="112" y1="66" x2="116" y2="100" stroke="currentColor" stroke-width="4" opacity=".25" stroke-dasharray="4 4"/>` + A("M120 100 Q138 98 146 88") + `<text x="148" y="70" font-size="12" font-weight="700" fill="var(--accent)">90° à 45°</text>`, "Leg extension")),
    mollets: fig("mollets", () => wrap(`<rect x="70" y="88" width="60" height="16" rx="3" fill="currentColor" opacity=".3"/>` + H(96, 14) + L("96,25 96,58") + L("96,34 112,46") + L("96,58 92,80 84,86 96,88") + L("96,58 100,80 92,86 104,88") + A("M60 96 L60 72"), "Mollets debout")),
    gainage: fig("gainage", () => wrap(H(30, 66) + L("42,72 150,92 160,100") + L("44,74 44,100 66,100") + `<line x1="40" y1="56" x2="156" y2="78" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 5"/>`, "Gainage"))
  };
})();
