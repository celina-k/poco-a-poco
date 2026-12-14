// Cours A2 → B1, suite de lessons.js (même format).

export const LINES2 = [
  { id: 'l3', n: 3, c: '--l2', name: 'Las palabras', fr: 'Les petits mots', lessons: ['posesivos', 'demostrativos', 'muy-mucho', 'comparativos', 'por-para', 'pronombres'] },
  { id: 'l4', n: 4, c: '--l4', name: 'El pasado', fr: 'Le passé', lessons: ['indefinido', 'indefinido-irregular', 'imperfecto', 'indefinido-imperfecto', 'pluscuamperfecto'] },
  { id: 'l5', n: 5, c: '--l5', name: 'Más verbos', fr: 'Aller plus loin avec les verbes', lessons: ['cambio-raiz', 'reflexivos', 'gerundio', 'obligacion', 'futuro', 'condicional'] },
  { id: 'l6', n: 6, c: '--l6', name: 'Hacia el B1', fr: 'Vers le niveau B1', lessons: ['imperativo', 'subjuntivo', 'subjuntivo-usos', 'imperativo-negativo', 'si-hipotesis', 'relativos'] },
];

export const LESSONS2 = {
  /* ---------- Línea 3 · Las palabras ---------- */
  posesivos: {
    title: 'Los posesivos', fr: 'Les possessifs',
    intro: "Mon, ton, son… Ils s'accordent avec la chose possédée, comme en français. Seuls nuestro et vuestro changent aussi au féminin.",
    sections: [
      {
        h: 'Devant le nom',
        table: [['', 'Singulier', 'Pluriel'], ['mon / ma / mes', 'mi', 'mis'], ['ton / ta / tes', 'tu', 'tus'], ['son / sa / ses, votre (usted)', 'su', 'sus'], ['notre / nos', 'nuestro, nuestra', 'nuestros, nuestras'], ['votre / vos (vosotros)', 'vuestro, vuestra', 'vuestros, vuestras'], ['leur / leurs', 'su', 'sus']],
        ex: [['mi hermano', 'mon frère'], ['tus amigas', 'tes amies'], ['nuestra casa', 'notre maison'], ['su coche', 'sa / leur / votre voiture']],
      },
      {
        h: 'Après le nom ou seul : le mien, le tien…',
        table: [['', 'Masculin', 'Féminin'], ['à moi', 'mío(s)', 'mía(s)'], ['à toi', 'tuyo(s)', 'tuya(s)'], ['à lui / elle / vous', 'suyo(s)', 'suya(s)'], ['à nous', 'nuestro(s)', 'nuestra(s)'], ['à vous', 'vuestro(s)', 'vuestra(s)']],
        ex: [['Este libro es mío.', 'Ce livre est à moi.'], ['Un amigo mío.', 'Un ami à moi.'], ['¿Es tuya la maleta?', "C'est ta valise ?"], ['Mi coche es rojo, el tuyo es azul.', 'Ma voiture est rouge, la tienne est bleue.']],
      },
      { tip: '<b>tu</b> (ton) n\'a pas d\'accent ; <b>tú</b> (toi) en a un : <b>Tú</b> tienes <b>tu</b> libro.' },
    ],
  },

  demostrativos: {
    title: 'Los demostrativos', fr: 'Ce, cet, cette, ces',
    intro: "L'espagnol a trois degrés de distance : près de moi (este), près de toi (ese), loin de nous deux (aquel).",
    sections: [
      {
        h: 'Les trois distances',
        table: [['', 'ici (près de moi)', 'là (près de toi)', 'là-bas (loin)'], ['masc. sing.', 'este', 'ese', 'aquel'], ['fém. sing.', 'esta', 'esa', 'aquella'], ['masc. plur.', 'estos', 'esos', 'aquellos'], ['fém. plur.', 'estas', 'esas', 'aquellas']],
        ex: [['este libro', 'ce livre-ci'], ['esa chaqueta', 'cette veste (que tu portes)'], ['aquellas montañas', 'ces montagnes là-bas']],
      },
      {
        h: 'Le neutre : esto, eso, aquello',
        p: 'Pour une chose qu\'on ne nomme pas ou une idée : <b>esto</b> (ceci), <b>eso</b> (cela), <b>aquello</b>. Ils ne changent jamais.',
        ex: [['¿Qué es esto?', "Qu'est-ce que c'est ?"], ['Eso es verdad.', "C'est vrai."], ['Por eso.', "C'est pour ça."]],
      },
      { tip: 'Ne pas confondre <b>esta</b> (cette) et <b>está</b> (il / elle est) : <b>Esta</b> casa <b>está</b> lejos.' },
    ],
  },

  'muy-mucho': {
    title: 'Muy, mucho, bueno, bien', fr: 'Très, beaucoup, bon, bien',
    intro: 'Deux paires de mots que les francophones confondent souvent. La règle est simple : regarde le mot qui suit.',
    sections: [
      {
        h: 'muy ou mucho ?',
        table: [['', 'Règle', 'Exemple'], ['<b>muy</b>', 'devant un adjectif ou un adverbe (ne change jamais)', 'muy grande, muy bien'], ['<b>mucho</b>', 'devant un nom : s\'accorde (mucho, mucha, muchos, muchas)', 'mucha gente, muchos libros'], ['<b>mucho</b>', 'après un verbe (ne change pas)', 'Trabajo mucho.']],
        ex: [['Es muy simpática.', 'Elle est très sympathique.'], ['Tengo mucha hambre.', "J'ai très faim (beaucoup de faim)."], ['Me gusta mucho.', "Ça me plaît beaucoup."]],
      },
      {
        h: 'bueno ou bien ?',
        p: '<b>bueno</b> est un adjectif (bon), il s\'accorde : una buena idea. Devant un nom masculin singulier il devient <b>buen</b> : un buen día. <b>bien</b> est un adverbe (bien) : Hablas bien. Même logique pour <b>malo / mal</b>.',
        ex: [['Un buen restaurante.', 'Un bon restaurant.'], ['La comida está buena.', 'Le repas est bon.'], ['Estoy bien.', 'Je vais bien.'], ['Hace mal tiempo.', 'Il fait mauvais.']],
      },
      { tip: '<b>mucho</b> devant <b>mejor, peor, más, menos</b> : mucho mejor (bien mieux), mucho más (beaucoup plus).' },
    ],
  },

  comparativos: {
    title: 'Comparar', fr: 'Les comparatifs et superlatifs',
    intro: 'Plus que, moins que, aussi… que : la structure ressemble beaucoup au français.',
    sections: [
      {
        h: 'Comparer',
        table: [['', 'Formule', 'Exemple'], ['plus… que', '<b>más</b> + adj. + <b>que</b>', 'Madrid es más grande que Sevilla.'], ['moins… que', '<b>menos</b> + adj. + <b>que</b>', 'Es menos caro que el otro.'], ['aussi… que', '<b>tan</b> + adj. + <b>como</b>', 'Soy tan alto como tú.'], ['autant de… que', '<b>tanto/a/os/as</b> + nom + <b>como</b>', 'Tengo tantos libros como tú.']],
      },
      {
        h: 'Les irréguliers',
        table: [['', 'Comparatif'], ['bueno / bien', '<b>mejor</b> (meilleur, mieux)'], ['malo / mal', '<b>peor</b> (pire)'], ['grande (âge)', '<b>mayor</b> (plus âgé)'], ['pequeño (âge)', '<b>menor</b> (plus jeune)']],
        ex: [['Este café es mejor.', 'Ce café est meilleur.'], ['Mi hermano mayor.', 'Mon grand frère.']],
      },
      {
        h: 'Le superlatif',
        p: '<b>el / la / los / las + más + adjectif + de</b> : le plus… de. Pour dire « très, très », on ajoute <b>-ísimo</b> à l\'adjectif : guapísimo, carísima.',
        ex: [['Es la ciudad más bonita de España.', "C'est la plus belle ville d'Espagne."], ['El examen fue facilísimo.', "L'examen était super facile."]],
      },
    ],
  },

  'por-para': {
    title: 'Por y para', fr: 'Pour, par… deux mots, deux logiques',
    intro: '« Para » regarde vers un but, une destination. « Por » regarde la cause, le chemin, l\'échange.',
    sections: [
      {
        h: 'para : le but',
        table: [['Usage', 'Exemple'], ['but (pour + infinitif)', 'Estudio <b>para</b> aprender.'], ['destinataire', 'Este regalo es <b>para</b> ti.'], ['destination', 'Salgo <b>para</b> Madrid.'], ['date limite', 'Es <b>para</b> el lunes.'], ['opinion', '<b>Para</b> mí, es fácil.']],
      },
      {
        h: 'por : la cause et le chemin',
        table: [['Usage', 'Exemple'], ['cause (à cause de)', 'Gracias <b>por</b> todo.'], ['à travers, par', 'Paseo <b>por</b> el parque.'], ['moment approximatif', '<b>Por</b> la mañana.'], ['échange, prix', 'Lo compré <b>por</b> diez euros.'], ['moyen', 'Hablamos <b>por</b> teléfono.'], ['fréquence', 'Dos veces <b>por</b> semana.']],
      },
      { tip: 'Question-réflexe : <b>pour quoi faire ?</b> → para. <b>pour quelle raison ?</b> → por.' },
    ],
  },

  pronombres: {
    title: 'Los pronombres de complemento', fr: 'Le, la, lui, leur…',
    intro: 'Pour ne pas répéter un nom : lo, la (COD), le, les (COI). Ils se placent comme en français… sauf exceptions.',
    sections: [
      {
        h: 'Les pronombres',
        table: [['', 'COD (le, la, les)', 'COI (lui, leur)'], ['yo', 'me', 'me'], ['tú', 'te', 'te'], ['él / ella / usted', '<b>lo</b> / <b>la</b>', '<b>le</b>'], ['nosotros', 'nos', 'nos'], ['vosotros', 'os', 'os'], ['ellos / ellas / ustedes', '<b>los</b> / <b>las</b>', '<b>les</b>']],
        ex: [['¿El libro? Lo tengo.', 'Le livre ? Je l\'ai.'], ['La llamo mañana.', 'Je l\'appelle demain.'], ['Le escribo una carta.', 'Je lui écris une lettre.']],
      },
      {
        h: 'La place',
        p: 'Avant le verbe conjugué : <b>Lo</b> compro. Mais <b>collé</b> à un infinitif, un gérondif ou un impératif affirmatif : Voy a comprar<b>lo</b>. Estoy haciéndo<b>lo</b>. ¡Cóme<b>lo</b>!',
      },
      {
        h: 'Deux pronoms : se lo',
        p: 'COI avant COD. Et <b>le / les</b> devient <b>se</b> devant lo, la, los, las.',
        ex: [['Me lo das.', 'Tu me le donnes.'], ['Se lo digo.', 'Je le lui dis.'], ['Se las mando.', 'Je les leur envoie.']],
      },
      { tip: 'En Espagne, on entend souvent <b>le</b> au lieu de lo pour un homme : « Le veo » (je le vois). C\'est accepté.' },
    ],
  },

  /* ---------- Línea 4 · El pasado ---------- */
  indefinido: {
    title: 'El pretérito indefinido', fr: 'Le passé simple (actions terminées)',
    intro: "Le temps du récit : une action terminée, à un moment précis du passé (ayer, el año pasado, en 2010…). En Espagne, on l'emploie à l'oral.",
    sections: [
      {
        h: 'Verbes réguliers',
        table: [['', 'hablar', 'comer', 'vivir'], ['yo', 'habl<b>é</b>', 'com<b>í</b>', 'viv<b>í</b>'], ['tú', 'habl<b>aste</b>', 'com<b>iste</b>', 'viv<b>iste</b>'], ['él / ella', 'habl<b>ó</b>', 'com<b>ió</b>', 'viv<b>ió</b>'], ['nosotros', 'habl<b>amos</b>', 'com<b>imos</b>', 'viv<b>imos</b>'], ['vosotros', 'habl<b>asteis</b>', 'com<b>isteis</b>', 'viv<b>isteis</b>'], ['ellos / ellas', 'habl<b>aron</b>', 'com<b>ieron</b>', 'viv<b>ieron</b>']],
        p: 'Les verbes en -er et -ir ont les mêmes terminaisons. Attention aux accents : <b>hablo</b> (je parle) ≠ <b>habló</b> (il a parlé).',
      },
      {
        h: 'Petits changements d\'orthographe (yo)',
        p: 'Pour garder le son : lle<b>gu</b>é (llegar), bus<b>qu</b>é (buscar), empe<b>c</b>é (empezar). Et le i devient y entre deux voyelles : le<b>y</b>ó, le<b>y</b>eron (leer).',
      },
      {
        h: 'Les mots qui l\'appellent',
        p: 'ayer (hier), anoche (hier soir), el lunes pasado, la semana pasada, el año pasado, hace dos años (il y a deux ans), en 2015.',
        ex: [['Ayer hablé con Ana.', "Hier j'ai parlé avec Ana."], ['El año pasado viajamos a México.', "L'année dernière nous avons voyagé au Mexique."], ['¿Comiste paella?', 'Tu as mangé de la paella ?']],
      },
      { tip: 'Perfecto ou indefinido ? <b>Hoy he comido</b> paella (période pas finie). <b>Ayer comí</b> paella (période finie).' },
    ],
  },

  'indefinido-irregular': {
    title: 'El indefinido irregular', fr: 'Les irréguliers du passé simple',
    intro: 'Les verbes les plus courants sont irréguliers. Bonne nouvelle : ils partagent les mêmes terminaisons, sans accent.',
    sections: [
      {
        h: 'ser et ir : identiques !',
        table: [['', 'ser / ir'], ['yo', 'fui'], ['tú', 'fuiste'], ['él / ella', 'fue'], ['nosotros', 'fuimos'], ['vosotros', 'fuisteis'], ['ellos / ellas', 'fueron']],
        ex: [['Fui a Madrid.', 'Je suis allé à Madrid.'], ['Fue increíble.', "C'était incroyable."]],
      },
      {
        h: 'Radical irrégulier + -e, -iste, -o, -imos, -isteis, -ieron',
        table: [['Infinitif', 'Radical', 'yo', 'él'], ['tener', 'tuv-', 'tuve', 'tuvo'], ['estar', 'estuv-', 'estuve', 'estuvo'], ['poder', 'pud-', 'pude', 'pudo'], ['poner', 'pus-', 'puse', 'puso'], ['saber', 'sup-', 'supe', 'supo'], ['hacer', 'hic-', 'hice', '<b>hizo</b>'], ['querer', 'quis-', 'quise', 'quiso'], ['venir', 'vin-', 'vine', 'vino'], ['decir', 'dij-', 'dije', 'dijo (ellos : dij<b>eron</b>)']],
      },
      {
        h: 'Autres à connaître',
        p: '<b>dar</b> : di, diste, dio, dimos, disteis, dieron. <b>ver</b> : vi, viste, vio… <br>Les verbes en -ir qui changent au présent changent aussi à la 3<sup>e</sup> personne : pedir → p<b>i</b>dió, p<b>i</b>dieron ; dormir → d<b>u</b>rmió, d<b>u</b>rmieron.',
        ex: [['Tuve un problema.', "J'ai eu un problème."], ['¿Qué hiciste ayer?', "Qu'as-tu fait hier ?"], ['Me lo dijo.', 'Il me l\'a dit.']],
      },
    ],
  },

  imperfecto: {
    title: 'El pretérito imperfecto', fr: "L'imparfait",
    intro: "Comme l'imparfait français : décrire, raconter des habitudes passées, planter le décor. C'est le temps le plus régulier de l'espagnol.",
    sections: [
      {
        h: 'Formation',
        table: [['', 'hablar', 'comer / vivir'], ['yo', 'habl<b>aba</b>', 'com<b>ía</b>'], ['tú', 'habl<b>abas</b>', 'com<b>ías</b>'], ['él / ella', 'habl<b>aba</b>', 'com<b>ía</b>'], ['nosotros', 'habl<b>ábamos</b>', 'com<b>íamos</b>'], ['vosotros', 'habl<b>abais</b>', 'com<b>íais</b>'], ['ellos / ellas', 'habl<b>aban</b>', 'com<b>ían</b>']],
      },
      {
        h: 'Seulement trois irréguliers',
        table: [['', 'ser', 'ir', 'ver'], ['yo', 'era', 'iba', 'veía'], ['tú', 'eras', 'ibas', 'veías'], ['él / ella', 'era', 'iba', 'veía'], ['nosotros', 'éramos', 'íbamos', 'veíamos'], ['vosotros', 'erais', 'ibais', 'veíais'], ['ellos / ellas', 'eran', 'iban', 'veían']],
      },
      {
        h: 'Quand l\'utiliser',
        p: 'Habitudes : antes, de pequeño (quand j\'étais petit), siempre, todos los días. Descriptions : l\'heure, l\'âge, le temps qu\'il faisait.',
        ex: [['De pequeño vivía en Lyon.', "Petit, j'habitais à Lyon."], ['Siempre íbamos a la playa.', 'Nous allions toujours à la plage.'], ['Era tarde y hacía frío.', 'Il était tard et il faisait froid.']],
      },
    ],
  },

  'indefinido-imperfecto': {
    title: '¿Indefinido o imperfecto?', fr: 'Choisir le bon temps du passé',
    intro: "Exactement la même logique que passé composé / imparfait en français : l'événement contre le décor.",
    sections: [
      {
        h: 'Le décor et l\'événement',
        table: [['Imperfecto (décor)', 'Indefinido (événement)'], ['description, état', 'action terminée, ponctuelle'], ['habitude', 'action unique ou comptée'], ['action en cours', 'action qui interrompt'], ['Hacía sol…', '…cuando empezó a llover.']],
        ex: [['Leía cuando sonó el teléfono.', 'Je lisais quand le téléphone a sonné.'], ['Estaba cansado, así que me acosté.', "J'étais fatigué, alors je me suis couché."], ['Iba al gimnasio todos los días, pero un día lo dejé.', "J'allais à la salle tous les jours, mais un jour j'ai arrêté."]],
      },
      { tip: 'Astuce : si en français tu dirais l\'<b>imparfait</b>, c\'est presque toujours l\'<b>imperfecto</b>. Pour le passé composé, c\'est <b>indefinido</b> (ou perfecto si la période n\'est pas finie).' },
    ],
  },

  pluscuamperfecto: {
    title: 'El pluscuamperfecto', fr: 'Le plus-que-parfait',
    intro: "Une action passée antérieure à une autre : « j'avais déjà mangé ». Formé avec haber à l'imparfait.",
    sections: [
      {
        h: 'había + participe',
        table: [['', 'haber', 'participe'], ['yo', 'había', 'comido'], ['tú', 'habías', 'visto'], ['él / ella', 'había', 'salido'], ['nosotros', 'habíamos', 'terminado'], ['vosotros', 'habíais', 'hecho'], ['ellos / ellas', 'habían', 'llegado']],
        ex: [['Cuando llegué, el tren ya había salido.', 'Quand je suis arrivé, le train était déjà parti.'], ['Nunca había visto el mar.', "Je n'avais jamais vu la mer."]],
      },
      { tip: 'Toujours <b>haber</b>, même là où le français dit « être » : había llegado = il était arrivé.' },
    ],
  },

  /* ---------- Línea 5 · Más verbos ---------- */
  'cambio-raiz': {
    title: 'Los verbos que cambian', fr: 'Les verbes à diphtongue',
    intro: "Beaucoup de verbes très courants changent de voyelle quand l'accent tombe sur le radical : partout sauf avec nosotros et vosotros.",
    sections: [
      {
        h: 'Trois familles',
        table: [['', 'e → ie (querer)', 'o → ue (poder)', 'e → i (pedir)'], ['yo', 'qu<b>ie</b>ro', 'p<b>ue</b>do', 'p<b>i</b>do'], ['tú', 'qu<b>ie</b>res', 'p<b>ue</b>des', 'p<b>i</b>des'], ['él / ella', 'qu<b>ie</b>re', 'p<b>ue</b>de', 'p<b>i</b>de'], ['nosotros', 'queremos', 'podemos', 'pedimos'], ['vosotros', 'queréis', 'podéis', 'pedís'], ['ellos / ellas', 'qu<b>ie</b>ren', 'p<b>ue</b>den', 'p<b>i</b>den']],
      },
      {
        h: 'Les plus courants',
        p: '<b>e → ie</b> : pensar, empezar, cerrar, entender, preferir, sentir.<br><b>o → ue</b> : dormir, volver, encontrar, contar, costar, recordar. Et <b>jugar</b> : juego.<br><b>e → i</b> : pedir, repetir, servir, seguir, vestirse.',
      },
      {
        h: 'yo irrégulier',
        p: 'Certains verbes ne changent qu\'à la 1<sup>re</sup> personne : hago (hacer), pongo (poner), salgo (salir), traigo (traer), conozco (conocer), sé (saber), doy (dar), veo (ver). <b>tener</b> et <b>venir</b> cumulent : tengo, tienes ; vengo, vienes.',
        ex: [['¿Empezamos?', 'On commence ?'], ['Duermo ocho horas.', 'Je dors huit heures.'], ['No conozco Madrid.', 'Je ne connais pas Madrid.']],
      },
    ],
  },

  reflexivos: {
    title: 'Los verbos reflexivos', fr: 'Les verbes pronominaux',
    intro: "Se lever, s'appeler, se doucher… Comme en français, le verbe s'accompagne d'un pronom. Il colle à l'infinitif : levantarse.",
    sections: [
      {
        h: 'levantarse (se lever)',
        table: [['', 'pronom', 'verbe'], ['yo', 'me', 'levanto'], ['tú', 'te', 'levantas'], ['él / ella', 'se', 'levanta'], ['nosotros', 'nos', 'levantamos'], ['vosotros', 'os', 'levantáis'], ['ellos / ellas', 'se', 'levantan']],
      },
      {
        h: 'Place du pronom',
        p: 'Avant le verbe conjugué : <b>me</b> ducho. Collé à l\'infinitif ou au gérondif : voy a duchar<b>me</b>, estoy duchándo<b>me</b>.',
        ex: [['Me llamo Pablo.', "Je m'appelle Pablo."], ['¿A qué hora te acuestas?', 'À quelle heure tu te couches ?'], ['Nos vamos.', "On s'en va."]],
      },
      { tip: 'Certains verbes sont pronominaux en espagnol mais pas en français : <b>quedarse</b> (rester), <b>irse</b> (partir), <b>darse cuenta</b> (se rendre compte).' },
    ],
  },

  gerundio: {
    title: 'Estar + gerundio', fr: "Être en train de…",
    intro: "Pour une action en cours, l'espagnol l'utilise beaucoup plus que le français : ¿Qué estás haciendo?",
    sections: [
      {
        h: 'Former le gérondif',
        table: [['Verbe', 'Gérondif'], ['-ar : hablar', 'habl<b>ando</b>'], ['-er : comer', 'com<b>iendo</b>'], ['-ir : vivir', 'viv<b>iendo</b>'], ['leer, oír, ir', 'le<b>y</b>endo, o<b>y</b>endo, <b>yendo</b>'], ['dormir, pedir, decir', 'd<b>u</b>rmiendo, p<b>i</b>diendo, d<b>i</b>ciendo']],
      },
      {
        h: 'Les constructions',
        p: '<b>estar + gérondif</b> : être en train de.<br><b>seguir + gérondif</b> : continuer à.<br><b>llevar + durée + gérondif</b> : ça fait… que.',
        ex: [['Estoy comiendo.', 'Je suis en train de manger.'], ['Sigue lloviendo.', 'Il continue de pleuvoir.'], ['Llevo dos años estudiando español.', "Ça fait deux ans que j'étudie l'espagnol."]],
      },
    ],
  },

  obligacion: {
    title: 'La obligación', fr: 'Devoir, il faut',
    intro: 'Trois façons de dire l\'obligation, du plus personnel au plus général.',
    sections: [
      {
        h: 'Les formules',
        table: [['Formule', 'Sens', 'Exemple'], ['<b>tener que</b> + inf.', 'devoir (obligation personnelle)', 'Tengo que trabajar.'], ['<b>deber</b> + inf.', 'devoir (morale, conseil)', 'Debes descansar.'], ['<b>hay que</b> + inf.', 'il faut (en général, impersonnel)', 'Hay que reservar.'], ['<b>no hace falta</b> + inf.', "ce n'est pas la peine", 'No hace falta pagar.']],
        ex: [['Tenemos que irnos.', 'Nous devons partir.'], ['Hay que tener paciencia.', 'Il faut être patient.'], ['No tienes que venir.', "Tu n'es pas obligé de venir."]],
      },
      { tip: 'N\'oublie pas le <b>que</b> : tengo <b>que</b> estudiar (pas « tengo estudiar »).' },
    ],
  },

  futuro: {
    title: 'El futuro simple', fr: 'Le futur',
    intro: "Comme en français, on ajoute les terminaisons à l'infinitif entier. Les mêmes pour les trois groupes !",
    sections: [
      {
        h: 'Infinitif + terminaison',
        table: [['', 'terminaison', 'hablar'], ['yo', '-é', 'hablar<b>é</b>'], ['tú', '-ás', 'hablar<b>ás</b>'], ['él / ella', '-á', 'hablar<b>á</b>'], ['nosotros', '-emos', 'hablar<b>emos</b>'], ['vosotros', '-éis', 'hablar<b>éis</b>'], ['ellos / ellas', '-án', 'hablar<b>án</b>']],
      },
      {
        h: 'Radicaux irréguliers',
        table: [['Infinitif', 'Radical', 'yo'], ['tener', 'tendr-', 'tendré'], ['venir', 'vendr-', 'vendré'], ['poner', 'pondr-', 'pondré'], ['salir', 'saldr-', 'saldré'], ['poder', 'podr-', 'podré'], ['saber', 'sabr-', 'sabré'], ['querer', 'querr-', 'querré'], ['hacer', 'har-', 'haré'], ['decir', 'dir-', 'diré'], ['haber', 'habr-', 'habrá (il y aura)']],
        ex: [['Mañana lloverá.', 'Demain il pleuvra.'], ['¿Vendrás a la fiesta?', 'Tu viendras à la fête ?'], ['Lo haré luego.', 'Je le ferai plus tard.']],
      },
      { tip: 'À l\'oral, on préfère souvent <b>ir a + infinitif</b> pour un futur proche ou un projet.' },
    ],
  },

  condicional: {
    title: 'El condicional', fr: 'Le conditionnel',
    intro: 'Pour la politesse, les souhaits et les conseils. Même radical que le futur, terminaisons de l\'imparfait en -ía.',
    sections: [
      {
        h: 'Formation',
        table: [['', 'hablar', 'tener'], ['yo', 'hablar<b>ía</b>', 'tendr<b>ía</b>'], ['tú', 'hablar<b>ías</b>', 'tendr<b>ías</b>'], ['él / ella', 'hablar<b>ía</b>', 'tendr<b>ía</b>'], ['nosotros', 'hablar<b>íamos</b>', 'tendr<b>íamos</b>'], ['vosotros', 'hablar<b>íais</b>', 'tendr<b>íais</b>'], ['ellos / ellas', 'hablar<b>ían</b>', 'tendr<b>ían</b>']],
        p: 'Mêmes radicaux irréguliers qu\'au futur : haría, diría, podría, saldría, vendría…',
      },
      {
        h: 'Usages',
        ex: [['Me gustaría un café.', "J'aimerais un café."], ['¿Podrías ayudarme?', 'Pourrais-tu m\'aider ?'], ['Yo que tú, iría.', "À ta place, j'irais."], ['Deberías dormir más.', 'Tu devrais dormir plus.']],
      },
    ],
  },

  /* ---------- Línea 6 · Hacia el B1 ---------- */
  imperativo: {
    title: 'El imperativo', fr: "L'impératif",
    intro: 'Pour donner un ordre, un conseil, une indication. La forme tú est la plus utile au quotidien.',
    sections: [
      {
        h: 'Formes régulières',
        table: [['', 'hablar', 'comer', 'escribir'], ['tú', 'habla', 'come', 'escribe'], ['vosotros', 'hablad', 'comed', 'escribid'], ['usted', 'hable', 'coma', 'escriba'], ['ustedes', 'hablen', 'coman', 'escriban']],
        p: '<b>tú</b> = présent sans le -s (hablas → habla). <b>vosotros</b> = infinitif, le -r devient -d. <b>usted</b> = on inverse la voyelle (-ar → -e, -er/-ir → -a).',
      },
      {
        h: 'Les tú irréguliers',
        table: [['Infinitif', 'tú'], ['tener', 'ten'], ['venir', 'ven'], ['poner', 'pon'], ['salir', 'sal'], ['hacer', 'haz'], ['decir', 'di'], ['ir', 've'], ['ser', 'sé']],
      },
      {
        h: 'Avec un pronom : collé',
        p: 'Le pronom se colle à la fin, et on ajoute souvent un accent pour garder la syllabe forte.',
        ex: [['¡Dímelo!', 'Dis-le-moi !'], ['Siéntate, por favor.', "Assieds-toi, s'il te plaît."], ['Cómpralo.', 'Achète-le.'], ['Sentaos.', 'Asseyez-vous (vosotros : le -d tombe devant os).']],
      },
    ],
  },

  subjuntivo: {
    title: 'El presente de subjuntivo', fr: 'Le subjonctif présent : la forme',
    intro: "Très fréquent en espagnol. Pour le former, on part du « yo » du présent et on inverse la voyelle.",
    sections: [
      {
        h: 'La règle : yo du présent, voyelle inversée',
        table: [['', 'hablar (hablo)', 'comer (como)', 'vivir (vivo)'], ['yo', 'habl<b>e</b>', 'com<b>a</b>', 'viv<b>a</b>'], ['tú', 'habl<b>es</b>', 'com<b>as</b>', 'viv<b>as</b>'], ['él / ella', 'habl<b>e</b>', 'com<b>a</b>', 'viv<b>a</b>'], ['nosotros', 'habl<b>emos</b>', 'com<b>amos</b>', 'viv<b>amos</b>'], ['vosotros', 'habl<b>éis</b>', 'com<b>áis</b>', 'viv<b>áis</b>'], ['ellos / ellas', 'habl<b>en</b>', 'com<b>an</b>', 'viv<b>an</b>']],
      },
      {
        h: 'Le yo irrégulier se transmet',
        p: 'tengo → <b>tenga</b> ; hago → <b>haga</b> ; digo → <b>diga</b> ; salgo → <b>salga</b> ; pongo → <b>ponga</b> ; vengo → <b>venga</b> ; conozco → <b>conozca</b>. Les diphtongues aussi : quiero → <b>quiera</b>, puedo → <b>pueda</b>.',
      },
      {
        h: 'Six vrais irréguliers',
        table: [['Infinitif', 'Subjonctif (yo / él)'], ['ser', 'sea'], ['ir', 'vaya'], ['estar', 'esté'], ['dar', 'dé'], ['saber', 'sepa'], ['haber', 'haya']],
      },
      { tip: 'Tu le connais déjà ! <b>usted</b> à l\'impératif est un subjonctif : hable, venga, diga.' },
    ],
  },

  'subjuntivo-usos': {
    title: '¿Cuándo usar el subjuntivo?', fr: 'Le subjonctif : quand ?',
    intro: "Après un souhait, une émotion, un conseil ou un but : tout ce qui n'est pas un fait certain.",
    sections: [
      {
        h: 'Les déclencheurs',
        table: [['Déclencheur', 'Exemple'], ['querer que', 'Quiero que <b>vengas</b>.'], ['esperar que', 'Espero que <b>estés</b> bien.'], ['ojalá', 'Ojalá <b>haga</b> sol mañana.'], ['es importante / necesario que', 'Es importante que <b>descanses</b>.'], ['me alegra que / me molesta que', 'Me alegra que <b>estés</b> aquí.'], ['para que', 'Te lo digo para que lo <b>sepas</b>.'], ['cuando + futur', 'Cuando <b>llegues</b>, llámame.']],
      },
      {
        h: 'Subjonctif ou indicatif ?',
        p: 'Il faut <b>deux sujets différents</b> : Quiero <b>ir</b> (moi-même → infinitif) / Quiero que <b>vayas</b> (toi → subjonctif).<br>Avec <b>cuando</b> : fait habituel → indicatif (Cuando llego, como) ; futur → subjonctif (Cuando llegue, comeré).',
      },
      { tip: '<b>Creo que</b> + indicatif (Creo que es verdad) mais <b>No creo que</b> + subjonctif (No creo que sea verdad).' },
    ],
  },

  'imperativo-negativo': {
    title: 'El imperativo negativo', fr: "L'impératif négatif (ne… pas)",
    intro: "Pour interdire, on utilise simplement no + subjonctif. Le pronom repasse devant le verbe.",
    sections: [
      {
        h: 'no + subjonctif',
        table: [['', 'hablar', 'comer', 'hacer'], ['tú', 'no habl<b>es</b>', 'no com<b>as</b>', 'no hag<b>as</b>'], ['vosotros', 'no habl<b>éis</b>', 'no com<b>áis</b>', 'no hag<b>áis</b>'], ['usted', 'no hable', 'no coma', 'no haga'], ['ustedes', 'no hablen', 'no coman', 'no hagan']],
      },
      {
        h: 'Le pronom avant',
        ex: [['Dímelo. → No me lo digas.', 'Dis-le-moi. → Ne me le dis pas.'], ['Siéntate. → No te sientes.', "Assieds-toi. → Ne t'assieds pas."], ['¡No te preocupes!', "Ne t'inquiète pas !"]],
      },
    ],
  },

  'si-hipotesis': {
    title: 'Si…: las hipótesis', fr: "L'hypothèse avec si",
    intro: 'Deux cas à connaître au niveau B1 : la condition réelle et l\'hypothèse imaginaire.',
    sections: [
      {
        h: 'Condition probable',
        p: '<b>si + présent</b>, puis présent, futur ou impératif. Comme en français.',
        ex: [['Si llueve, me quedo en casa.', 'S\'il pleut, je reste à la maison.'], ['Si tienes tiempo, llámame.', 'Si tu as le temps, appelle-moi.']],
      },
      {
        h: 'Hypothèse imaginaire : si + imparfait du subjonctif',
        p: 'Là où le français dit « si j\'avais », l\'espagnol utilise l\'<b>imparfait du subjonctif</b>, puis le conditionnel. On le forme à partir de la 3<sup>e</sup> personne du pluriel de l\'indefinido : tuvie<s>ron</s> → tuvie<b>ra</b>.',
        table: [['Indefinido (ellos)', 'Subj. imparfait (yo)'], ['hablaron', 'hablara'], ['tuvieron', 'tuviera'], ['fueron', 'fuera'], ['pudieron', 'pudiera'], ['hicieron', 'hiciera']],
        ex: [['Si tuviera dinero, viajaría.', "Si j'avais de l'argent, je voyagerais."], ['Si fuera tú, no lo haría.', 'Si j\'étais toi, je ne le ferais pas.']],
      },
      { tip: 'Jamais de conditionnel après <b>si</b>, comme en français : « si j\'aurais » est faux dans les deux langues.' },
    ],
  },

  relativos: {
    title: 'Los relativos', fr: 'Qui, que, où, ce que',
    intro: "Pour relier deux phrases. Bonne nouvelle : que remplace à la fois « qui » et « que ».",
    sections: [
      {
        h: 'Les relatifs',
        table: [['Relatif', 'Sens', 'Exemple'], ['<b>que</b>', 'qui, que', 'El chico que vive aquí. El libro que leo.'], ['<b>donde</b>', 'où (lieu)', 'La ciudad donde nací.'], ['<b>lo que</b>', 'ce que, ce qui', 'No entiendo lo que dices.'], ['<b>quien</b>', 'qui (personne, après préposition)', 'La chica con quien hablo.'], ['<b>el que / la que</b>', 'celui qui, celle que', 'El que llega tarde paga.']],
        ex: [['Es la persona que me ayudó.', "C'est la personne qui m'a aidé."], ['Haz lo que quieras.', 'Fais ce que tu veux.'], ['El bar donde nos conocimos.', 'Le bar où nous nous sommes rencontrés.']],
      },
      { tip: '<b>donde</b> sans accent dans une relative ; <b>¿dónde?</b> avec accent dans une question.' },
    ],
  },
};
