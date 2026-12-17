/* Gary : carte du corps cliquable, renfo par zone de douleur (maison avec kettlebell 10 kg ou élastique, salle). */
window.BODY = {
  rules: [
    ["Règle de la douleur", "Pendant et après l'exercice, la douleur reste à 2 sur 10 au plus et revient à ton niveau habituel le lendemain matin. Au dessus, tu baisses la charge ou l'amplitude, sans tout arrêter."],
    ["Fréquence", "2 à 3 séances par semaine, 20 à 40 min. Mieux vaut court et régulier que long et rare."],
    ["Progression", "Quand les 3 séries passent facilement pendant une semaine, ajoute des répétitions, puis du poids, puis passe sur une jambe."],
    ["Charge", "Finis chaque série avec 2 ou 3 répétitions en réserve. Mouvements lents : 2 s à la montée, 3 s à la descente."],
    ["Consulter", "Douleur précise sur un os, présente au repos ou la nuit, gonflement, blocage ou instabilité : kiné ou médecin du sport avant de continuer."]
  ],
  zones: {
    cou: { name: "Cou et nuque", side: "front", sym: "Raideur ou douleur de nuque, souvent après une sortie longue en vélo (position allongée) ou en courant crispé.",
      home: [
        { name: "Rentrer le menton", reps: "3 × 10, tenir 5 s", cue: "Allongé sur le dos, fais un double menton en écrasant doucement la nuque contre le sol. Le regard reste au plafond." },
        { name: "Haussements d'épaules à la kettlebell", reps: "3 × 12", cue: "Kettlebell de 10 kg dans une main, monte l'épaule vers l'oreille, tiens 1 s, redescends lentement. Change de côté." },
        { name: "Y T W à plat ventre", reps: "3 × 8 de chaque", cue: "Front sur une serviette, bras en Y, puis en T, puis en W, pouces vers le plafond. Serre les omoplates sans hausser les épaules." }
      ],
      gym: [
        { name: "Face pull à la poulie", reps: "3 × 12", cue: "Corde à hauteur des yeux, tire vers le front en écartant les mains. Coudes hauts, omoplates serrées." },
        { name: "Shrugs aux haltères", reps: "3 × 12", cue: "Haltères le long du corps, monte les épaules sans rouler. Charge modérée." },
        { name: "Rowing assis à la machine", reps: "3 × 10", cue: "Poitrine contre l'appui, tire les poignées vers le ventre en serrant les omoplates. Nuque longue." }
      ],
      tip: "En vélo, relève un peu le cintre ou rapproche la selle si la nuque tire après 2 h. En course, relâche les épaules et les mains."
    },
    epaule: { name: "Épaule", side: "front", sym: "Gêne à l'avant ou sur le côté de l'épaule, fréquente avec le sac de trail, les bâtons ou les appuis sur le cintre.",
      home: [
        { name: "Rowing kettlebell un bras", reps: "3 × 10 par bras", cue: "Une main et un genou sur une chaise, tire la kettlebell de 10 kg vers la hanche, coude près du corps." },
        { name: "Rotation externe à l'élastique", reps: "3 × 15", cue: "Coude collé au flanc, plié à 90°, écarte l'avant bras vers l'extérieur contre l'élastique, lentement." },
        { name: "Pompes inclinées", reps: "3 × 10", cue: "Mains sur une table, corps gainé. Descends la poitrine vers le bord, coudes à 45° du corps." }
      ],
      gym: [
        { name: "Face pull à la poulie", reps: "3 × 12", cue: "Corde à hauteur des yeux, tire vers le front en écartant les mains, pouces vers l'arrière." },
        { name: "Tirage vertical poitrine", reps: "3 × 10", cue: "Tire la barre vers le haut de la poitrine, buste légèrement incliné en arrière, épaules basses." },
        { name: "Développé épaules à la machine", reps: "3 × 10, charge légère", cue: "Pousse sans verrouiller les coudes, sans douleur. Arrête juste au dessus de la tête." }
      ],
      tip: "Avec les bâtons, garde les coudes près du corps et entraîne toi avec en côte avant une course."
    },
    dos: { name: "Haut du dos", side: "back", sym: "Tension entre les omoplates, souvent avec le sac d'hydratation ou une posture enroulée au bureau.",
      home: [
        { name: "Rowing kettlebell un bras", reps: "3 × 10 par bras", cue: "Dos plat, tire la kettlebell de 10 kg vers la hanche et serre l'omoplate en haut." },
        { name: "Rotation du thorax à quatre pattes", reps: "2 × 8 par côté", cue: "Une main derrière la tête, ouvre le coude vers le plafond en suivant du regard, le bassin ne bouge pas." },
        { name: "Superman en Y", reps: "3 × 10", cue: "À plat ventre, bras en Y, décolle bras et poitrine de quelques centimètres, tiens 2 s." }
      ],
      gym: [
        { name: "Tirage horizontal à la poulie", reps: "3 × 10", cue: "Tire vers le nombril, poitrine sortie, sans balancer le buste." },
        { name: "Tirage vertical poitrine", reps: "3 × 10", cue: "Tire la barre vers le haut de la poitrine, coudes vers les poches." },
        { name: "Face pull à la poulie", reps: "3 × 12", cue: "Coudes hauts, omoplates serrées, mouvement lent." }
      ],
      tip: "Règle bien les sangles du sac de trail : il doit coller au dos sans tirer sur les épaules."
    },
    lombaires: { name: "Bas du dos", side: "back", sym: "Douleur lombaire en fin de sortie longue, en descente, ou après une longue position en vélo.",
      home: [
        { name: "Kettlebell swing", reps: "3 × 15", cue: "Kettlebell de 10 kg, pousse les fesses en arrière dos plat, puis claque les hanches vers l'avant. Ce sont les fessiers qui travaillent, pas les bras." },
        { name: "Bird dog", reps: "3 × 8 par côté", cue: "À quatre pattes, tends bras et jambe opposés sans bouger le bassin. Tiens 3 s." },
        { name: "Planche", fig: "gainage", reps: "3 × 45 s", cue: "Sur les avant bras, ventre serré, sans creuser le dos." },
        { name: "Pont fessier", fig: "pont", reps: "3 × 12", cue: "Monte le bassin en serrant les fessiers, tiens 2 s en haut." }
      ],
      gym: [
        { name: "Banc à lombaires à 45°", reps: "3 × 12", cue: "Bassin sur le bord du coussin, descends dos plat et remonte jusqu'à l'alignement, pas au delà." },
        { name: "Soulevé de terre roumain aux haltères", reps: "3 × 10", cue: "Genoux légèrement fléchis, descends les haltères le long des cuisses en poussant les fesses en arrière, dos plat." },
        { name: "Pallof press à la poulie", reps: "3 × 10 par côté", cue: "De profil à la poulie, pousse la poignée devant la poitrine sans laisser le buste tourner." }
      ],
      tip: "Un tronc solide limite l'affaissement en fin d'ultra : garde le gainage même en affûtage."
    },
    hanche: { name: "Hanche (avant)", side: "front", sym: "Douleur au pli de l'aine ou à l'avant de la hanche, souvent en montée ou avec une foulée trop longue.",
      home: [
        { name: "Fente arrière goblet", fig: "fente", reps: "3 × 8 par jambe", cue: "Kettlebell de 10 kg contre la poitrine, grand pas en arrière, le genou arrière descend vers le sol." },
        { name: "Montée de genou à l'élastique", reps: "3 × 12 par jambe", cue: "Élastique autour des pieds, debout, monte le genou à hauteur de hanche, redescends lentement." },
        { name: "Étirement du psoas", reps: "2 × 40 s par côté", cue: "Un genou au sol, avance le bassin en serrant la fesse de la jambe arrière. Pas de cambrure." }
      ],
      gym: [
        { name: "Machine abducteurs", fig: "abducteur", reps: "3 × 15", cue: "Ouvre les jambes en gardant le dos collé au dossier." },
        { name: "Machine adducteurs", reps: "3 × 12", cue: "Referme les jambes lentement, amplitude confortable. Les adducteurs protègent l'aine." },
        { name: "Relevés de genoux à la chaise romaine", reps: "3 × 10", cue: "Avant bras sur les appuis, monte les genoux à hauteur de hanche sans balancer." }
      ],
      tip: "Raccourcis la foulée en montée et monte un peu la cadence : moins de travail pour l'avant de la hanche."
    },
    fessier: { name: "Fessiers et bassin", side: "back", sym: "Douleur dans la fesse ou sur le côté du bassin, bassin qui bascule à chaque foulée.",
      home: [
        { name: "Pont fessier sur une jambe", fig: "pont", reps: "3 × 12 par jambe", cue: "Une jambe tendue, monte le bassin bien droit, tiens 2 s. Kettlebell sur les hanches pour progresser." },
        { name: "Abduction couché", fig: "abduction", reps: "3 × 15 par jambe", cue: "Sur le côté, monte la jambe tendue, pointe de pied légèrement vers le bas." },
        { name: "Marche latérale à l'élastique", reps: "3 × 12 pas par côté", cue: "Élastique au dessus des genoux, demi flexion, petits pas sur le côté sans que les genoux rentrent." }
      ],
      gym: [
        { name: "Hip thrust", fig: "hipthrust", reps: "3 × 10", cue: "Haut du dos sur le banc, monte jusqu'à l'alignement épaules, hanches, genoux." },
        { name: "Machine abducteurs", fig: "abducteur", reps: "3 × 15", cue: "Le moyen fessier garde le genou dans l'axe." },
        { name: "Montée sur box aux haltères", fig: "marche", reps: "3 × 8 par jambe", cue: "Pousse sur le talon du pied posé sur la box, sans élan de la jambe arrière." }
      ],
      tip: "Le moyen fessier est la base de la prévention du genou, de la bandelette et du bas du dos."
    },
    quadri: { name: "Cuisse avant (quadriceps)", side: "front", sym: "Cuisses détruites en descente ou en fin de marathon, crampes, raideur les jours suivants.",
      home: [
        { name: "Goblet squat", fig: "squat", reps: "3 × 12", cue: "Kettlebell de 10 kg contre la poitrine, fesses en arrière, genoux au dessus des pieds." },
        { name: "Squat bulgare", reps: "3 × 8 par jambe", cue: "Pied arrière sur une chaise, descends droit, le genou avant reste au dessus de la cheville." },
        { name: "Chaise contre le mur", reps: "3 × 45 s", cue: "Dos au mur, cuisses presque parallèles au sol, sans douleur à la rotule." }
      ],
      gym: [
        { name: "Presse à cuisses", fig: "presse", reps: "3 × 10", cue: "Descends jusqu'à 90° de genou, ne verrouille pas en haut." },
        { name: "Leg extension en amplitude réduite", fig: "legext", reps: "3 × 12", cue: "De 90° à 45° de flexion seulement." },
        { name: "Descente lente sur box", reps: "3 × 8 par jambe", cue: "Debout sur une box, descends le talon de l'autre jambe vers le sol en 3 s : prépare les descentes de trail." }
      ],
      tip: "Pour les longues descentes de trail, l'excentrique (descente lente) est le meilleur allié."
    },
    ischios: { name: "Arrière de cuisse (ischios)", side: "back", sym: "Tiraillement derrière la cuisse en accélération, ou douleur haute sous la fesse en montée.",
      home: [
        { name: "Soulevé de terre roumain à la kettlebell", reps: "3 × 10", cue: "Kettlebell de 10 kg à deux mains, descends en poussant les fesses en arrière, dos plat, genoux souples. Version sur une jambe pour progresser." },
        { name: "Pont pieds sur une chaise", reps: "3 × 12", cue: "Talons sur la chaise, monte le bassin et tiens 2 s." },
        { name: "Nordic curl assisté", reps: "3 × 5", cue: "À genoux, pieds bloqués sous un canapé, descends le buste le plus lentement possible, rattrape toi avec les mains." }
      ],
      gym: [
        { name: "Leg curl", fig: "legcurl", reps: "3 × 12", cue: "Ramène le rouleau en 1 s, remonte en 3 s." },
        { name: "Soulevé de terre roumain aux haltères", reps: "3 × 10", cue: "Dos plat, haltères le long des cuisses." },
        { name: "Hip thrust", fig: "hipthrust", reps: "3 × 10", cue: "Les ischios travaillent avec les fessiers en haut du mouvement." }
      ],
      tip: "Évite les étirements forcés quand c'est douloureux : renforce d'abord, étire doucement ensuite."
    },
    genou: { name: "Genou (rotule)", side: "front", sym: "Douleur autour ou derrière la rotule, en descente, dans les escaliers ou assis genou plié longtemps.",
      home: [
        { name: "Squat espagnol isométrique", reps: "5 × 45 s", cue: "Élastique solide derrière les genoux, accroché à un poteau. Recule et descends en squat, tibias verticaux. Calme souvent la douleur dans l'heure." },
        { name: "Goblet squat partiel", fig: "squat", reps: "3 × 12", cue: "Kettlebell de 10 kg, descends jusqu'à 60° de flexion, genoux au dessus des pieds." },
        { name: "Montée sur marche", fig: "marche", reps: "3 × 10 par jambe", cue: "Pousse sur le talon du pied posé sur la marche, redescends lentement." },
        { name: "Pont fessier sur une jambe", fig: "pont", reps: "3 × 12", cue: "Bassin bien droit, tiens 2 s en haut." },
        { name: "Abduction couché", fig: "abduction", reps: "3 × 15 par jambe", cue: "Le moyen fessier garde le genou dans l'axe." }
      ],
      gym: [
        { name: "Presse à cuisses", fig: "presse", reps: "3 × 10", cue: "Jusqu'à 90° de genou, sans douleur." },
        { name: "Leg extension en amplitude réduite", fig: "legext", reps: "3 × 12, charge légère", cue: "Seulement de 90° à 45°, jamais jambe tendue en fin de course." },
        { name: "Machine abducteurs", fig: "abducteur", reps: "3 × 15", cue: "Dos collé au dossier." },
        { name: "Leg curl", fig: "legcurl", reps: "3 × 12", cue: "Les ischios protègent le genou en descente." }
      ],
      tip: "Quand le genou râle : courir moins long mais plus souvent, ralentir, éviter les descentes, monter un peu la cadence. Le repos seul ne règle pas le problème.",
      avoid: "Squat très profond, fentes sautées et leg extension jambe tendue tant que la rotule est sensible."
    },
    itb: { name: "Côté externe du genou (bandelette)", side: "back", sym: "Douleur vive sur le côté externe du genou, qui arrive toujours après le même nombre de kilomètres, surtout en descente.",
      home: [
        { name: "Abduction couché", fig: "abduction", reps: "3 × 15 par jambe", cue: "Jambe tendue légèrement en arrière, pointe de pied vers le bas." },
        { name: "Marche latérale à l'élastique", reps: "3 × 12 pas par côté", cue: "Élastique au dessus des genoux, genoux qui restent écartés." },
        { name: "Descente latérale de marche", reps: "3 × 10 par jambe", cue: "Debout sur une marche, descends le talon libre sur le côté, le genou d'appui reste dans l'axe du pied." }
      ],
      gym: [
        { name: "Machine abducteurs", fig: "abducteur", reps: "3 × 15", cue: "Charge modérée, contrôle au retour." },
        { name: "Hip thrust", fig: "hipthrust", reps: "3 × 10", cue: "Fessiers serrés en haut." },
        { name: "Presse à une jambe", fig: "presse", reps: "3 × 10 par jambe", cue: "Genou bien dans l'axe, sans qu'il rentre vers l'intérieur." }
      ],
      tip: "Limite les descentes et le dévers le temps que ça se calme. Le rouleau peut soulager, mais il ne remplace pas le renfo des fessiers."
    },
    tibia: { name: "Tibia", side: "front", sym: "Douleur le long du bord interne du tibia (périostite), après une hausse rapide du volume ou sur sol dur.",
      home: [
        { name: "Relevés de pointe contre le mur", reps: "3 × 20", cue: "Dos au mur, talons à 30 cm, relève les pointes de pied puis redescends lentement." },
        { name: "Marche sur les talons", reps: "3 × 30 m", cue: "Pointes relevées, petits pas." },
        { name: "Mollets debout à la kettlebell", fig: "mollets", reps: "3 × 15", cue: "Kettlebell de 10 kg dans une main, montée sur la pointe, descente lente." }
      ],
      gym: [
        { name: "Mollets debout à la machine", fig: "mollets", reps: "3 × 15", cue: "Descente lente sous le niveau de la marche." },
        { name: "Mollets à la presse", reps: "3 × 15", cue: "Pointes de pied sur le bas du plateau, pousse et contrôle la descente." },
        { name: "Relevés de pointe avec poids", reps: "3 × 15", cue: "Assis sur un banc, petit haltère calé sur le dessus du pied, relève la pointe." }
      ],
      tip: "Une douleur précise sur un point de l'os, présente au repos : stop et consultation, c'est peut être une fracture de fatigue.",
      avoid: "Augmenter le volume de plus de 10 % par semaine pendant la reprise."
    },
    mollet: { name: "Mollet", side: "back", sym: "Mollets durs, crampes, petite douleur en pointe de pied ou en côte.",
      home: [
        { name: "Mollets sur une jambe à la kettlebell", fig: "mollets", reps: "3 × 15 par jambe", cue: "Sur une marche, kettlebell de 10 kg dans la main du même côté, monte haut, descends lentement sous la marche." },
        { name: "Mollets genou plié", reps: "3 × 15", cue: "Assis, kettlebell sur les genoux, monte les talons. Travaille le soléaire, le muscle de l'endurance." },
        { name: "Corde à sauter", reps: "3 × 1 min", cue: "Sauts légers sur l'avant du pied, sans faire de bruit." }
      ],
      gym: [
        { name: "Mollets debout à la machine", fig: "mollets", reps: "3 × 15", cue: "Pleine amplitude, descente en 3 s." },
        { name: "Mollets assis à la machine", reps: "3 × 15", cue: "Genoux pliés, charge lourde, mouvement lent." },
        { name: "Mollets à la presse", reps: "3 × 15", cue: "Pointes sur le bas du plateau." }
      ],
      tip: "Le mollet encaisse énormément sur ultra : c'est l'un des renfos les plus rentables pour les longues distances."
    },
    achille: { name: "Tendon d'Achille", side: "back", sym: "Raideur au réveil à l'arrière du talon, qui s'estompe en courant puis revient.",
      home: [
        { name: "Mollets lents sur marche, genou tendu", fig: "mollets", reps: "3 × 15", cue: "Monte sur deux pieds, redescends sur un seul en 3 s sous le niveau de la marche. Kettlebell de 10 kg pour progresser." },
        { name: "Même chose genou plié", reps: "3 × 15", cue: "Genou légèrement plié pendant la descente." },
        { name: "Isométrie sur la pointe", reps: "5 × 45 s", cue: "Tiens sur la pointe d'un pied, à mi hauteur. Calme la douleur avant une sortie." }
      ],
      gym: [
        { name: "Mollets assis lourds", reps: "4 × 8", cue: "Charge lourde, montée 2 s, descente 3 s. Le tendon aime la charge lente et lourde." },
        { name: "Mollets à la presse lents", reps: "3 × 12", cue: "Pointes sur le bas du plateau, descente contrôlée." },
        { name: "Mollets debout à la machine", fig: "mollets", reps: "3 × 15", cue: "Amplitude complète." }
      ],
      tip: "Évite les étirements agressifs et les côtes raides pendant la phase douloureuse. Un drop de chaussure un peu plus haut soulage souvent.",
      avoid: "Pieds nus ou chaussures très plates tant que le tendon est irrité."
    },
    cheville: { name: "Cheville", side: "front", sym: "Cheville qui tourne en trail, instabilité, douleur sur l'extérieur après une ancienne entorse.",
      home: [
        { name: "Équilibre sur une jambe", reps: "3 × 30 s par pied", cue: "Pied nu, genou souple. Progression : yeux fermés, puis sur un coussin." },
        { name: "Élastique dans 4 directions", reps: "2 × 15 par direction", cue: "Assis, élastique autour de l'avant du pied, pousse vers le bas, le haut, l'intérieur et l'extérieur." },
        { name: "Sauts latéraux", reps: "3 × 20 s", cue: "Petits sauts de côté sur une jambe au dessus d'une ligne, atterrissage silencieux." }
      ],
      gym: [
        { name: "Équilibre sur bosu ou plateau instable", reps: "3 × 30 s par pied", cue: "Ajoute des passes de balle ou des mouvements de bras pour corser." },
        { name: "Mollets debout à la machine", fig: "mollets", reps: "3 × 15", cue: "Monte bien droit, sans que la cheville parte vers l'extérieur." },
        { name: "Descente lente sur box", reps: "3 × 8 par jambe", cue: "Contrôle la cheville pendant toute la descente." }
      ],
      tip: "En trail technique, regarde 3 ou 4 mètres devant toi et raccourcis les pas dans les zones de racines."
    },
    pied: { name: "Pied et voûte plantaire", side: "back", sym: "Douleur sous le talon aux premiers pas le matin (aponévrose plantaire), ou sous l'avant du pied.",
      home: [
        { name: "Mollets orteils relevés", reps: "3 × 12, lent", cue: "Serviette roulée sous les orteils sur une marche, monte en 3 s, tiens 2 s, redescends en 3 s. Ajoute la kettlebell quand c'est facile." },
        { name: "Pied court", reps: "3 × 10, tenir 5 s", cue: "Pied à plat, rapproche la base du gros orteil du talon sans plier les orteils : la voûte se creuse." },
        { name: "Ramasser une serviette avec les orteils", reps: "3 × 1 min", cue: "Assis, froisse une serviette vers toi avec les orteils." }
      ],
      gym: [
        { name: "Mollets debout lents", fig: "mollets", reps: "3 × 12", cue: "Montée 3 s, pause en haut, descente 3 s." },
        { name: "Mollets assis à la machine", reps: "3 × 15", cue: "Charge modérée, pleine amplitude." },
        { name: "Marche sur tapis incliné", reps: "10 à 15 min", cue: "Pente de 8 à 10 %, chaussures amorties : entretient sans taper." }
      ],
      tip: "Fais rouler une bouteille d'eau gelée sous la voûte le soir. Surveille l'usure de tes chaussures (repère à 1 000 km)."
    }
  },
  // Points cliquables sur les illustrations (homme, femme ; de face, de dos), coordonnées dans l'image de 360 × 1070
  spots: {
    h: {
      front: [["cou", 180, 178], ["epaule", 58, 252], ["epaule", 302, 252], ["hanche", 124, 545], ["hanche", 236, 545], ["quadri", 130, 690], ["quadri", 230, 690], ["genou", 130, 780], ["genou", 230, 780], ["tibia", 130, 880], ["tibia", 232, 880], ["cheville", 124, 988], ["cheville", 238, 988]],
      back: [["cou", 180, 172], ["dos", 180, 285], ["lombaires", 180, 420], ["fessier", 130, 560], ["fessier", 230, 560], ["ischios", 130, 690], ["ischios", 230, 690], ["itb", 92, 780], ["itb", 268, 780], ["mollet", 126, 860], ["mollet", 234, 860], ["achille", 130, 985], ["achille", 230, 985], ["pied", 116, 1030], ["pied", 244, 1030]]
    },
    f: {
      front: [["cou", 180, 182], ["epaule", 62, 245], ["epaule", 298, 245], ["hanche", 124, 548], ["hanche", 236, 548], ["quadri", 130, 690], ["quadri", 230, 690], ["genou", 130, 778], ["genou", 230, 778], ["tibia", 128, 880], ["tibia", 232, 880], ["cheville", 124, 988], ["cheville", 236, 988]],
      back: [["cou", 180, 232], ["dos", 180, 300], ["lombaires", 180, 420], ["fessier", 130, 560], ["fessier", 232, 560], ["ischios", 130, 690], ["ischios", 232, 690], ["itb", 90, 780], ["itb", 272, 780], ["mollet", 128, 860], ["mollet", 232, 860], ["achille", 130, 985], ["achille", 230, 985], ["pied", 118, 1030], ["pied", 242, 1030]]
    }
  }
};

/* Illustration du corps (homme ou femme), avec les zones cliquables posées par dessus */
window.bodySvg = function (view, sex) {
  const g = sex === "f" ? "f" : "h", S = window.BODY.spots[g][view];
  const src = "img/body/" + (g === "f" ? "femme" : "homme") + "-" + (view === "back" ? "dos" : "face") + ".webp";
  const dots = S.map(([z, x, y]) => `<g class="spot" data-zone="${z}" tabindex="0" role="button" aria-label="${window.BODY.zones[z].name}"><circle class="halo" cx="${x}" cy="${y}" r="30"/><circle class="dot" cx="${x}" cy="${y}" r="13"/></g>`).join("");
  return `<svg viewBox="0 0 360 1070" class="bodysvg bodyimg" role="img" aria-label="Schéma du corps, ${g === "f" ? "femme" : "homme"}, vue ${view === "back" ? "de dos" : "de face"}"><image href="${src}" x="0" y="0" width="360" height="1070"/>${dots}</svg>`;
};
