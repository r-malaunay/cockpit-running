// Connaissances running embarquées : guide, séances types, modèles de plans.
// Tout est ici en dur : rien n'est demandé à une IA, rien ne coûte de token.
window.KNOWLEDGE = {
  guide: [
    { id: "corps", title: "Douleurs et renfo", ic: "body", map: true, body: [] },
    {
      id: "seances", title: "Les séances types", ic: "run",
      intro: "Des repères valables pour tout le monde. Tes allures à toi sont calculées dans ton plan, semaine par semaine (« Tes allures pour cette semaine »).",
      body: [
        ["Footing", "40 à 60 min à une allure où tu peux parler en phrases complètes. C'est environ 80 % du volume de la semaine."],
        ["Sortie longue", "1h à 4h30 selon la distance visée et la période, 10 à 20 % plus lente que l'allure marathon. Marche active dans les côtes. Au delà d'1h15, mange dès 45 min."],
        ["Côtes", "8 à 10 côtes de 45 s à 1 min 30 en montée dynamique, retour en marchant. Remplace le fractionné en préparation trail."],
        ["Piste courte", "8 × 400 m à l'allure 5 km, 1 min 30 de récupération en trottinant. 15 à 20 min d'échauffement avant."],
        ["Piste longue", "6 × 1 000 m à l'allure 10 km, 2 min de récupération."],
        ["Allure marathon", "3 × 3 km à l'allure marathon visée, 3 min de récupération. À partir de 8 semaines avant le marathon."],
        ["Fartlek", "Dans un footing, 6 à 10 accélérations de 1 min un peu plus vite (allure 10 km environ), récupération en trottinant. Une première séance de qualité, douce."],
        ["Seuil", "Effort « confortablement difficile », proche de ton allure sur 15 km : par exemple 3 × 10 min, 2 min de récupération."],
        ["Vélo", "1h à 2h facile. Endurance en plus, sans chocs pour les genoux."]
      ]
    },
    {
      id: "regles", title: "Les règles du plan", ic: "ruler",
      intro: "Chaque règle du générateur, avec d'où elle vient. Quand c'est un choix de l'appli et pas une donnée publiée, c'est écrit.",
      body: [
        ["Durée du plan", "Semi 12 semaines, marathon 18 (durée standard de Pfitzinger et de Higdon), 100 km 20 semaines, au delà de 150 km 24 semaines. Source : Advanced Marathoning (Pfitzinger et Douglas) ; plans 100 km TrainingPeaks."],
        ["Point de départ", "Ta moyenne des 4 dernières semaines (Strava, Coros ou import), et ta plus longue sortie du mois pour la sortie longue. C'est ta forme réelle, pas une estimation."],
        ["Progression du volume", "Au plus environ 8 % de plus par semaine. La règle des 10 % est un usage de coach : dans une cohorte de 5 200 coureurs, la hausse d'une semaine sur l'autre n'était pas liée aux blessures (Frandsen et al., BJSM 2025). Chez les débutants, plus de 30 % en deux semaines augmente le risque (Nielsen et al., JOSPT 2014). 8 % reste un choix prudent de l'appli."],
        ["Sortie longue", "Jamais plus de 10 % au dessus de ta plus longue sortie des 4 semaines précédentes : au delà, le risque de blessure de surcharge monte d'environ 60 % (Frandsen et al., BJSM 2025, 5 205 coureurs). C'est la règle la mieux démontrée du générateur."],
        ["Part de la sortie longue", "Au plus 40 à 50 % du volume de la semaine. Daniels conseille 25 à 30 % et 2h30 maximum hors ultra ; les plans débutants comme Higdon montent vers 50 %. Le curseur exact est un choix de l'appli."],
        ["Volume au pic", "Marathon : 55 km (finir) à 70 km (chrono), entre le plan débutant de Higdon (environ 64 km) et le plus léger de Pfitzinger (88 km). Au moins 30 km par semaine avant un marathon : en dessous, le risque de blessure double (Rasmussen et al., IJSPT 2013). 100 km : 80 à 95 km, soit 10 à 12 h par semaine comme les plans 100 km de référence."],
        ["Semaine allégée", "Une semaine à environ 70 % toutes les 4 semaines. Pratique courante (Pfitzinger, Higdon), sans étude qui fixe le bon rythme : choix de l'appli."],
        ["Affûtage", "Volume en baisse chaque semaine, intensité gardée : environ 80 %, 60 %, puis 35 % du pic la semaine de course. Méta analyse : 2 semaines et 41 à 60 % de volume en moins donnent le meilleur gain (Bosquet et al., MSSE 2007). Sur 158 000 marathoniens Strava, un affûtage strict de 3 semaines était lié à 5 min 30 de mieux en médiane (Smyth et Lawlor, 2021). Semi : 2 semaines ; marathon et ultra : 3."],
        ["Ultra : le dos à dos", "À partir de 60 km, la sortie longue du samedi est suivie le dimanche d'une sortie plus courte (environ 45 % de la veille) sur jambes fatiguées. La plupart des plans ultra s'appuient sur ces enchaînements le week end (guide ultra et plans 100 km TrainingPeaks). La proportion de 45 % est un choix de l'appli."],
        ["80 / 20", "80 % du volume en endurance facile, 20 % maximum en séances dures (Seiler, 2010 ; Stöggl et Sperlich, 2015). Une seule séance de qualité par semaine en préparation finisher."],
        ["Les courses servent de séances", "Un semi au milieu d'une préparation se court en endurance active et remplace la sortie longue ; une grosse course est suivie d'une semaine de récupération. Logique de l'appli, inspirée de Pfitzinger (courses de préparation)."],
        ["Vélo : durée du plan", "8 semaines sous 80 km, 12 semaines de 80 à 130 km, 16 semaines au delà. Source : plan sportive 12 semaines de British Cycling (80 à 120 km) ; plans century intermédiaires de 16 semaines (TrainingPeaks) ; plans gran fondo de 8 semaines pour cyclistes qui ont déjà une base."],
        ["Vélo : volume", "4 à 7 h par semaine jusqu'à 120 km, 5 à 10 h au delà, le haut de la fourchette pour un objectif chrono (British Cycling). 3 sorties par semaine au début, 4 à partir de la semaine 5 ; en semaine, 2 h maximum par sortie (British Cycling)."],
        ["Vélo : sortie longue", "Elle monte jusqu'à environ 90 % de la distance de la cyclo, au plus 20 à 30 km de plus d'une semaine à l'autre. Pour les longues épreuves, au moins une sortie de 4 h deux à trois semaines avant (TrainingPeaks). Au delà de 150 km, le lendemain de la sortie longue : 1 h facile sur jambes fatiguées."],
        ["Vélo : intensité", "Surtout de l'endurance où l'on peut discuter, plus du tempo puis du « sweet spot » (88 à 93 % de la FTP, quelques mots seulement), la séance clé des plans gran fondo intermédiaires (TrainingPeaks)."],
        ["Vélo : allégée et affûtage", "3 semaines de charge puis 1 semaine allégée à environ 70 %. Affûtage d'1 semaine, 2 au delà de 120 km : volume réduit d'environ 30 % puis de moitié, intensité gardée (plans century et taper TrainingPeaks)."],
        ["La douleur d'abord", "Une douleur qui revient pendant une sortie : on coupe et on allège la semaine."]
      ]
    },
    
    
    {
      id: "nutrition", title: "Nutrition en course", ic: "drop",
      body: [
        ["Glucides", "Environ 60 g par heure dès que l'effort dépasse 1h30 : un gel ou une barre toutes les 35 à 45 min."],
        ["Eau", "400 à 600 ml par heure selon la chaleur et ta transpiration."],
        ["Sel", "Une pastille ou une boisson salée toutes les 1h à 1h30 si tu transpires beaucoup."],
        ["Vraie nourriture", "Au delà de 2h30 : compote, pain d'épices, barre salée."],
        ["Règle d'or", "Rien de nouveau le jour de la course. Tout se teste en sortie longue."]
      ]
    },
    
    {
      id: "trail", title: "Trail et ultra", ic: "mountain",
      body: [
        ["Marche en côte", "Dès le premier kilomètre, toutes les côtes qui te font monter le cardio."],
        ["Allure", "En trail on raisonne au temps et au souffle, pas à l'allure. La première moitié doit sembler facile : partir trop vite se paie toujours dans la deuxième."],
        ["Nuit", "Frontale testée avant, batterie chargée ou piles neuves, et regarde l'heure du coucher du soleil le jour de la course."],
        ["Matériel obligatoire", "Suis la liste du règlement de ta course. On y trouve souvent : réserve d'eau, réserve alimentaire, gobelet, frontale, couverture de survie, téléphone chargé."],
        ["EcoTrail Paris", "Environ 8:00 au km de moyenne, ravitaillements compris. Plus rapide que 2h20 au km 20 = parti trop vite. En mars, il fait nuit vers 19h00. Matériel : 1,5 L d'eau, réserve alimentaire, gobelet 15 cl, frontale, brassard réfléchissant, couverture de survie, téléphone chargé, pièce d'identité, moyen de paiement.", "ecotrail"],
        ["100 km de Millau", "Départ 8h00. Accompagnateur à vélo possible sur la deuxième boucle (à confirmer avec l'organisation). Lumières et frontale pour finir de nuit.", "millau"]
      ]
    },
    {
      id: "allures", title: "Objectif finisher ou chrono, et allures", ic: "target",
      intro: "Le générateur calcule tes allures à partir d'un temps cible, ou de tes meilleures sorties des 90 derniers jours (Strava, Coros ou import) (formule de Riegel). Les repères ci dessous viennent des méthodes les plus utilisées et de la recherche sur l'endurance.",
      body: [
        ["80 % facile", "Les coureurs d'endurance qui progressent font environ 80 % de leur volume à faible intensité et 20 % en intensité (travaux de Stephen Seiler sur l'entraînement polarisé). Le piège classique : courir ses footings trop vite."],
        ["Footing", "Environ 15 à 28 % plus lent que l'allure marathon, proche de l'allure E (endurance) des tables de Daniels. Tu dois pouvoir parler en phrases complètes."],
        ["Sortie longue", "10 à 20 % plus lente que l'allure marathon (Pfitzinger). En préparation chrono, on y ajoute en fin de plan des blocs à allure course."],
        ["Seuil", "Proche de ton allure sur 15 km, ou de ce que tu tiendrais environ une heure à fond. Effort « confortablement difficile » (Daniels, allure T)."],
        ["Fractionné court", "Allure 5 km (Daniels, allure I) : 3 à 5 min d'effort, récupération égale. Au plus 8 % du volume de la semaine."],
        ["Finisher", "Une seule séance de qualité douce par semaine (fartlek, côtes), le reste en endurance. Le jour J, pars 5 % plus lentement que ton allure théorique."],
        ["Chrono", "Une ou deux séances de qualité par semaine, des blocs à allure course dans les sorties longues, et un objectif à moins de 3 % de ta forme actuelle. Au delà de 5 %, c'est rarement atteint en un seul plan."],
        ["Trail", "En trail, l'allure ne veut pas dire grand chose : on travaille au temps, au souffle et à la marche active en montée. Pour un chrono, on ajoute des côtes longues au seuil."],
        ["Prédiction de chrono", "Formule de Riegel avec un exposant de 1,06 jusqu'au semi et 1,08 au delà : sur 2 303 coureurs amateurs, l'exposant habituel de 1,07 donnait des marathons trop rapides, de plus de 10 minutes pour la moitié d'entre eux (Vickers et Vertosick, 2016). Au delà du marathon, c'est une estimation grossière."],
        ["Sources", "Daniels' Running Formula (J. Daniels) ; Advanced Marathoning (P. Pfitzinger) ; Seiler, « What is best practice for training intensity distribution », 2010 ; Stöggl et Sperlich, Frontiers in Physiology, 2015 ; Riegel, « Athletic records and human endurance », 1981."]
      ]
    }
  ],

  // Modèles de séances pour le générateur, par type d'objectif et par phase.
  // Variante « juste finir » : une seule séance de qualité douce, sorties longues en endurance, marche permise.
  finisher: {
    trail: {
      "Base": { we: "Sortie longue de {long} en forêt, en marchant les montées raides", wk: "2 footings, 1 footing vallonné, 2 renfo" },
      "Construction": { we: "Sortie longue de {long} avec du dénivelé, test nutrition et marche active en montée{b2b:. Dimanche : # tranquille sur les jambes de la veille}", wk: "2 footings, 1 séance de côtes courtes, 2 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo, vélo libre" },
      "Pic": { we: "Samedi : sortie de {long} avec sac, gels et frontale{b2b:. Dimanche : # de footing ou de marche rapide}", wk: "2 footings, 1 footing vallonné, 2 renfo" },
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
      "Construction": { we: "Sortie longue de {long} avec du dénivelé, test nutrition{b2b:. Dimanche : # tranquille sur les jambes de la veille}", wk: "2 footings, 1 séance de côtes longues (5 × 4 min au seuil en montée), 2 renfo" },
      "Allégée": { we: "Sortie de {long} tranquille", wk: "2 footings courts, 1 renfo, vélo libre" },
      "Pic": { we: "Samedi : sortie de {long} avec sac, gels et frontale{b2b:. Dimanche : # de footing}", wk: "2 footings, 1 séance de côtes, 2 renfo" },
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
