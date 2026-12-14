import { LINES2, LESSONS2 } from './lessons-2.js';

// Cours de grammaire, niveau débutant (A1-A2), espagnol d'Espagne.
// Une « ligne » regroupe des cours ; chaque cours est une « station ».
// Section : { h: titre, p: texte (HTML autorisé), table: [[en-têtes], [ligne], …], ex: [[espagnol, français], …], tip: texte }

export const LINES = [
  { id: 'l1', n: 1, c: '--l1', name: 'Lo básico', fr: 'Les bases', lessons: ['pronunciacion', 'articulos', 'plural', 'ser-estar', 'adjetivos', 'preguntas'] },
  { id: 'l2', n: 2, c: '--l3', name: 'Los verbos', fr: 'Les verbes', lessons: ['presente-ar', 'presente-er-ir', 'irregulares', 'gustar', 'ir-a', 'perfecto'] },
  ...LINES2,
];

export const LESSONS = {
  pronunciacion: {
    title: 'La pronunciación', fr: 'La prononciation',
    intro: 'Bonne nouvelle : l\'espagnol se lit presque toujours comme il s\'écrit. Quelques lettres suffisent à tout prononcer correctement.',
    sections: [
      {
        h: 'Les voyelles',
        p: 'Il n\'y a que 5 sons de voyelles et <b>toutes se prononcent</b>, même en fin de mot : <b>a</b>, <b>e</b> (toujours « é »), <b>i</b>, <b>o</b>, <b>u</b> (toujours « ou »).',
        ex: [['casa', 'maison'], ['noche', 'nuit (on prononce le e final)'], ['uno', 'un (« ouno »)']],
      },
      {
        h: 'Les lettres qui changent',
        table: [
          ['Lettre', 'Se prononce', 'Exemple'],
          ['j, et g devant e / i', '« r » raclé du fond de la gorge', 'jamón, gente'],
          ['ll et y', '« y » de « yaourt »', 'llamar, yo'],
          ['ñ', '« gn » de « montagne »', 'España'],
          ['c devant e / i, et z', '« th » anglais (en Espagne)', 'cena, zapato'],
          ['h', 'muet', 'hola'],
          ['r / rr', 'r roulé (rr : très roulé)', 'pero / perro'],
          ['v', 'comme un b', 'vino'],
          ['qu', '« k » (le u ne se prononce pas)', 'queso'],
          ['ch', '« tch »', 'chocolate'],
        ],
        ex: [['jamón', 'jambon'], ['España', 'Espagne'], ['perro', 'chien'], ['cerveza', 'bière']],
      },
      {
        h: 'L\'accent tonique',
        p: 'Mot terminé par une <b>voyelle, n ou s</b> : on appuie sur l\'<b>avant-dernière</b> syllabe (<b>ca</b>-sa, <b>ha</b>-blan).<br>Sinon, on appuie sur la <b>dernière</b> (ha-<b>blar</b>, ciu-<b>dad</b>).<br>Quand un mot ne suit pas ces règles, on écrit un accent sur la syllabe forte : ca-<b>fé</b>, <b>ár</b>-bol, es-ta-<b>ción</b>.',
      },
      { tip: 'Les questions et les exclamations s\'ouvrent avec un signe à l\'envers : <b>¿</b>Qué tal? <b>¡</b>Hola!' },
    ],
  },

  articulos: {
    title: 'Los artículos y el género', fr: 'Les articles et le genre',
    intro: 'Comme en français, chaque nom est masculin ou féminin. Le genre est souvent le même qu\'en français, mais pas toujours.',
    sections: [
      {
        h: 'Les articles définis (le, la, les)',
        table: [['', 'Masculin', 'Féminin'], ['Singulier', '<b>el</b> libro', '<b>la</b> casa'], ['Pluriel', '<b>los</b> libros', '<b>las</b> casas']],
      },
      {
        h: 'Les articles indéfinis (un, une, des)',
        table: [['', 'Masculin', 'Féminin'], ['Singulier', '<b>un</b> amigo', '<b>una</b> amiga'], ['Pluriel', '<b>unos</b> amigos', '<b>unas</b> amigas']],
      },
      {
        h: 'Reconnaître le genre',
        p: 'En général, les mots en <b>-o</b> sont masculins et ceux en <b>-a</b> féminins. Les mots en <b>-ción</b> et <b>-dad</b> sont féminins : la estación, la ciudad.<br>Quelques exceptions à retenir : <b>el</b> día, <b>el</b> mapa, <b>el</b> problema, <b>la</b> mano.',
        ex: [['el día', 'le jour'], ['la mano', 'la main'], ['la ciudad', 'la ville']],
      },
      {
        h: 'Les contractions',
        p: '<b>a + el = al</b> et <b>de + el = del</b>. Il n\'y en a pas d\'autres (on dit « a la », « de la »).',
        ex: [['Voy al mercado.', 'Je vais au marché.'], ['El coche del profesor.', 'La voiture du professeur.']],
      },
      { tip: '<b>el agua</b> est féminin, mais on dit « el » devant un a accentué pour éviter « la agua ». Au pluriel : las aguas.' },
    ],
  },

  plural: {
    title: 'El plural', fr: 'Le pluriel',
    intro: 'Le pluriel se forme presque toujours en ajoutant -s ou -es, et contrairement au français, on l\'entend.',
    sections: [
      {
        h: 'Les trois règles',
        table: [
          ['Le mot se termine par…', 'On ajoute', 'Exemple'],
          ['une voyelle', '-s', 'casa → casa<b>s</b>'],
          ['une consonne', '-es', 'ciudad → ciudad<b>es</b>'],
          ['-z', 'z devient -ces', 'lápiz → lápi<b>ces</b>'],
        ],
      },
      {
        h: 'Attention aux accents',
        p: 'L\'accent écrit peut disparaître ou apparaître pour garder la même syllabe forte.',
        ex: [['canción → canciones', 'chanson → chansons'], ['joven → jóvenes', 'jeune → jeunes'], ['tren → trenes', 'train → trains']],
      },
    ],
  },

  'ser-estar': {
    title: '¿Ser o estar?', fr: 'Les deux verbes « être »',
    intro: 'L\'espagnol a deux verbes « être ». C\'est LA difficulté du débutant, mais une règle simple couvre la plupart des cas.',
    sections: [
      {
        h: 'Conjugaison au présent',
        table: [
          ['', 'ser', 'estar'],
          ['yo', 'soy', 'estoy'],
          ['tú', 'eres', 'estás'],
          ['él / ella / usted', 'es', 'está'],
          ['nosotros', 'somos', 'estamos'],
          ['vosotros', 'sois', 'estáis'],
          ['ellos / ellas / ustedes', 'son', 'están'],
        ],
      },
      {
        h: 'Ser : ce que l\'on est',
        p: 'Identité, nationalité, profession, caractère, description, heure.',
        ex: [['Soy francés.', 'Je suis français.'], ['Es médico.', 'Il est médecin.'], ['Son las tres.', 'Il est trois heures.']],
      },
      {
        h: 'Estar : comment et où l\'on est',
        p: 'État passager (fatigue, humeur), lieu, situation.',
        ex: [['Estoy cansado.', 'Je suis fatigué.'], ['Madrid está en España.', 'Madrid est en Espagne.'], ['¿Cómo estás?', 'Comment vas-tu ?']],
      },
      { tip: 'Le sens peut changer : <b>es aburrido</b> = il est ennuyeux ; <b>está aburrido</b> = il s\'ennuie.' },
    ],
  },

  adjetivos: {
    title: 'Los adjetivos', fr: 'Les adjectifs',
    intro: 'L\'adjectif s\'accorde en genre et en nombre avec le nom, et se place généralement après lui.',
    sections: [
      {
        h: 'L\'accord',
        table: [
          ['Adjectif en…', 'Masc. sing.', 'Fém. sing.', 'Pluriel'],
          ['-o', 'alto', 'alta', 'altos / altas'],
          ['-e', 'grande', 'grande', 'grandes'],
          ['consonne', 'fácil', 'fácil', 'fáciles'],
          ['nationalité', 'francés', 'francesa', 'franceses / francesas'],
        ],
      },
      {
        h: 'La place',
        p: 'Après le nom en général : una casa <b>grande</b>, un coche <b>rojo</b>.<br><b>bueno</b> et <b>malo</b> se raccourcissent devant un nom masculin singulier : un <b>buen</b> día, un <b>mal</b> momento.',
        ex: [['una casa blanca', 'une maison blanche'], ['unos chicos altos', 'des garçons grands'], ['un buen amigo', 'un bon ami']],
      },
    ],
  },

  preguntas: {
    title: 'Hacer preguntas', fr: 'Poser des questions',
    intro: 'Les mots interrogatifs portent toujours un accent, et la question s\'ouvre avec ¿.',
    sections: [
      {
        h: 'Les mots interrogatifs',
        table: [
          ['Espagnol', 'Français'],
          ['¿Qué?', 'Que ? Quoi ?'],
          ['¿Quién?', 'Qui ?'],
          ['¿Dónde?', 'Où ?'],
          ['¿Adónde?', 'Où ? (direction)'],
          ['¿Cuándo?', 'Quand ?'],
          ['¿Cómo?', 'Comment ?'],
          ['¿Por qué?', 'Pourquoi ?'],
          ['¿Cuánto? / ¿Cuánta?', 'Combien ?'],
          ['¿Cuál?', 'Quel ? Lequel ?'],
        ],
        ex: [['¿Cómo te llamas?', 'Comment tu t\'appelles ?'], ['¿Dónde vives?', 'Où habites-tu ?'], ['¿Cuánto cuesta?', 'Combien ça coûte ?']],
      },
      {
        h: 'Questions fermées',
        p: 'Pas besoin de « est-ce que » : on garde la phrase et on monte la voix. <b>¿Hablas español?</b> = Tu parles espagnol ?',
      },
      { tip: '<b>¿Por qué?</b> (pourquoi, en deux mots avec accent) → <b>porque</b> (parce que, en un mot sans accent).' },
    ],
  },

  'presente-ar': {
    title: 'El presente: verbos en -ar', fr: 'Le présent : verbes en -ar',
    intro: 'C\'est le groupe le plus courant. On enlève -ar et on ajoute la terminaison. Le pronom est souvent omis, car la terminaison suffit.',
    sections: [
      {
        h: 'hablar (parler)',
        table: [
          ['', 'Terminaison', 'hablar'],
          ['yo', '-o', 'habl<b>o</b>'],
          ['tú', '-as', 'habl<b>as</b>'],
          ['él / ella / usted', '-a', 'habl<b>a</b>'],
          ['nosotros', '-amos', 'habl<b>amos</b>'],
          ['vosotros', '-áis', 'habl<b>áis</b>'],
          ['ellos / ellas / ustedes', '-an', 'habl<b>an</b>'],
        ],
      },
      {
        h: 'Verbes réguliers fréquents',
        p: 'trabajar (travailler), estudiar (étudier), escuchar (écouter), comprar (acheter), tomar (prendre), llegar (arriver), cantar (chanter), bailar (danser).',
        ex: [['Trabajo en Madrid.', 'Je travaille à Madrid.'], ['¿Escuchas la radio?', 'Tu écoutes la radio ?'], ['Compramos pan.', 'Nous achetons du pain.']],
      },
      { tip: '<b>usted</b> (vous de politesse) se conjugue comme <b>él</b>, et <b>ustedes</b> comme <b>ellos</b>.' },
    ],
  },

  'presente-er-ir': {
    title: 'El presente: verbos en -er e -ir', fr: 'Le présent : verbes en -er et -ir',
    intro: 'Les deux groupes se ressemblent beaucoup : seules les formes nosotros et vosotros diffèrent.',
    sections: [
      {
        h: 'comer (manger) et vivir (vivre)',
        table: [
          ['', 'comer', 'vivir'],
          ['yo', 'com<b>o</b>', 'viv<b>o</b>'],
          ['tú', 'com<b>es</b>', 'viv<b>es</b>'],
          ['él / ella / usted', 'com<b>e</b>', 'viv<b>e</b>'],
          ['nosotros', 'com<b>emos</b>', 'viv<b>imos</b>'],
          ['vosotros', 'com<b>éis</b>', 'viv<b>ís</b>'],
          ['ellos / ellas / ustedes', 'com<b>en</b>', 'viv<b>en</b>'],
        ],
      },
      {
        h: 'Verbes réguliers fréquents',
        p: 'En -er : beber (boire), leer (lire), aprender (apprendre), correr (courir).<br>En -ir : escribir (écrire), abrir (ouvrir), recibir (recevoir), subir (monter).',
        ex: [['Aprendo español.', 'J\'apprends l\'espagnol.'], ['¿Dónde vivís?', 'Où habitez-vous ?'], ['Leen el periódico.', 'Ils lisent le journal.']],
      },
    ],
  },

  irregulares: {
    title: 'Los verbos irregulares', fr: 'Les verbes irréguliers essentiels',
    intro: 'Les verbes les plus utilisés sont irréguliers. Ces cinq-là reviennent dans presque toutes les phrases.',
    sections: [
      {
        h: 'tener, ir, hacer',
        table: [
          ['', 'tener (avoir)', 'ir (aller)', 'hacer (faire)'],
          ['yo', 'tengo', 'voy', 'hago'],
          ['tú', 'tienes', 'vas', 'haces'],
          ['él / ella', 'tiene', 'va', 'hace'],
          ['nosotros', 'tenemos', 'vamos', 'hacemos'],
          ['vosotros', 'tenéis', 'vais', 'hacéis'],
          ['ellos / ellas', 'tienen', 'van', 'hacen'],
        ],
      },
      {
        h: 'querer et poder',
        p: 'La voyelle du radical change (e → <b>ie</b>, o → <b>ue</b>), sauf avec nosotros et vosotros.',
        table: [
          ['', 'querer (vouloir)', 'poder (pouvoir)'],
          ['yo', 'qu<b>ie</b>ro', 'p<b>ue</b>do'],
          ['tú', 'qu<b>ie</b>res', 'p<b>ue</b>des'],
          ['él / ella', 'qu<b>ie</b>re', 'p<b>ue</b>de'],
          ['nosotros', 'queremos', 'podemos'],
          ['vosotros', 'queréis', 'podéis'],
          ['ellos / ellas', 'qu<b>ie</b>ren', 'p<b>ue</b>den'],
        ],
      },
      {
        h: 'Expressions utiles',
        ex: [['Tengo hambre.', 'J\'ai faim.'], ['Tengo veinte años.', 'J\'ai vingt ans.'], ['Hace calor.', 'Il fait chaud.'], ['Vamos a la playa.', 'Nous allons à la plage.']],
      },
    ],
  },

  gustar: {
    title: 'El verbo gustar', fr: 'Dire ce qu\'on aime',
    intro: 'En espagnol, on ne dit pas « j\'aime le café » mais « le café me plaît ». C\'est la chose aimée qui est le sujet.',
    sections: [
      {
        h: 'La construction',
        table: [
          ['Pronom', '+ singulier / infinitif', '+ pluriel'],
          ['(a mí) me', 'gusta el café', 'gustan los perros'],
          ['(a ti) te', 'gusta bailar', 'gustan las películas'],
          ['(a él / ella) le', 'gusta', 'gustan'],
          ['(a nosotros) nos', 'gusta', 'gustan'],
          ['(a vosotros) os', 'gusta', 'gustan'],
          ['(a ellos / ellas) les', 'gusta', 'gustan'],
        ],
      },
      {
        h: 'Exemples',
        p: 'Pour la négation, on place <b>no</b> devant le pronom.',
        ex: [['Me gusta el chocolate.', 'J\'aime le chocolat.'], ['No me gustan los tomates.', 'Je n\'aime pas les tomates.'], ['¿Te gusta viajar?', 'Tu aimes voyager ?'], ['A mi madre le gusta leer.', 'Ma mère aime lire.']],
      },
      { tip: '<b>encantar</b> (adorer) fonctionne pareil : <b>me encanta</b> España.' },
    ],
  },

  'ir-a': {
    title: 'El futuro próximo: ir a + infinitivo', fr: 'Le futur proche',
    intro: 'Exactement comme « aller + infinitif » en français, avec un petit « a » en plus.',
    sections: [
      {
        h: 'La formule',
        p: '<b>ir</b> conjugué + <b>a</b> + infinitif.',
        table: [['', 'ir', '+ a + infinitif'], ['yo', 'voy', 'a comer'], ['tú', 'vas', 'a estudiar'], ['él / ella', 'va', 'a llamar'], ['nosotros', 'vamos', 'a viajar'], ['vosotros', 'vais', 'a salir'], ['ellos / ellas', 'van', 'a dormir']],
      },
      {
        h: 'Avec des expressions de temps',
        p: 'mañana (demain), esta tarde (cet après-midi), esta noche (ce soir), el próximo año (l\'année prochaine).',
        ex: [['Voy a comer.', 'Je vais manger.'], ['Mañana vamos a viajar.', 'Demain nous allons voyager.'], ['¿Qué vas a hacer esta noche?', 'Que vas-tu faire ce soir ?']],
      },
    ],
  },

  perfecto: {
    title: 'El pretérito perfecto', fr: 'Le passé composé',
    intro: 'Il se forme avec haber (jamais ser ni estar) et sert pour un passé lié au présent : aujourd\'hui, cette semaine, déjà, jamais…',
    sections: [
      {
        h: 'haber + participe passé',
        table: [['', 'haber', 'participe'], ['yo', 'he', 'habl<b>ado</b>'], ['tú', 'has', 'com<b>ido</b>'], ['él / ella', 'ha', 'viv<b>ido</b>'], ['nosotros', 'hemos', 'trabaj<b>ado</b>'], ['vosotros', 'habéis', 'beb<b>ido</b>'], ['ellos / ellas', 'han', 'sal<b>ido</b>']],
        p: 'Participe : <b>-ado</b> pour les verbes en -ar, <b>-ido</b> pour ceux en -er et -ir. Il ne s\'accorde jamais.',
      },
      {
        h: 'Participes irréguliers',
        table: [['Infinitif', 'Participe'], ['hacer', 'hecho'], ['decir', 'dicho'], ['ver', 'visto'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['abrir', 'abierto']],
        ex: [['Hoy he trabajado mucho.', 'Aujourd\'hui j\'ai beaucoup travaillé.'], ['¿Has visto la película?', 'Tu as vu le film ?'], ['Nunca hemos estado en Madrid.', 'Nous ne sommes jamais allés à Madrid.']],
      },
    ],
  },
  ...LESSONS2,
};
