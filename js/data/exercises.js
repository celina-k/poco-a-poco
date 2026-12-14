import { EXERCISES2 } from './exercises-2.js';

// Exercices par cours. On répond toujours en tapant au clavier.
// t : 'fill' (phrase à trous, ___), 'trad' (traduire en espagnol), 'form' (transformer), 'dict' (écrire ce qu'on entend)
// q : question · a : réponse(s) acceptée(s) · h : indice (verbe…) · tr : traduction · w : explication · l : consigne

export const EXERCISES = {
  pronunciacion: [
    { t: 'dict', a: 'jamón', w: 'Le <b>j</b> se prononce comme un r raclé. L\'accent est sur la dernière syllabe car le mot finit par n.' },
    { t: 'dict', a: 'España', w: 'Le <b>ñ</b> se prononce « gn ».' },
    { t: 'dict', a: 'perro', w: 'Le <b>rr</b> est très roulé : perro (chien) ≠ pero (mais).' },
    { t: 'dict', a: 'cena', w: '<b>c</b> devant e se prononce comme le « th » anglais en Espagne.' },
    { t: 'dict', a: 'llamar', w: 'Le <b>ll</b> se prononce comme un « y ».' },
    { t: 'dict', a: 'queso', w: 'Dans <b>qu</b>, le u est muet : « késo ».' },
    { t: 'dict', a: 'hola', w: 'Le <b>h</b> est toujours muet.' },
    { t: 'dict', a: 'gente', w: '<b>g</b> devant e ou i se prononce comme le j.' },
  ],

  articulos: [
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ libro', a: 'el', tr: 'le livre', w: 'Mot en -o : masculin → <b>el</b>.' },
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ ciudad', a: 'la', tr: 'la ville', w: 'Les mots en <b>-dad</b> sont féminins.' },
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ día', a: 'el', tr: 'le jour', w: '<b>día</b> est une exception : masculin malgré le -a.' },
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ mano', a: 'la', tr: 'la main', w: '<b>mano</b> est une exception : féminin malgré le -o.' },
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ problemas', a: 'los', tr: 'les problèmes', w: '<b>problema</b> est masculin → pluriel <b>los</b>.' },
    { t: 'fill', l: 'Ajoute l\'article défini', q: '___ estaciones', a: 'las', tr: 'les gares', w: 'Les mots en <b>-ción</b> sont féminins → <b>las</b>.' },
    { t: 'fill', q: 'Voy ___ mercado.', h: 'a + el', a: 'al', tr: 'Je vais au marché.', w: '<b>a + el</b> se contracte en <b>al</b>.' },
    { t: 'fill', q: 'Es el coche ___ profesor.', h: 'de + el', a: 'del', tr: 'C\'est la voiture du professeur.', w: '<b>de + el</b> se contracte en <b>del</b>.' },
    { t: 'trad', q: 'une maison', a: 'una casa', w: 'Article indéfini féminin : <b>una</b>.' },
    { t: 'trad', q: 'des livres', a: 'unos libros', w: 'Article indéfini masculin pluriel : <b>unos</b>.' },
  ],

  plural: [
    { t: 'form', l: 'Mets au pluriel', q: 'el perro', a: 'los perros', w: 'Voyelle finale → on ajoute <b>-s</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'la ciudad', a: 'las ciudades', w: 'Consonne finale → on ajoute <b>-es</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'el lápiz', a: 'los lápices', w: '<b>-z</b> devient <b>-ces</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'la canción', a: 'las canciones', w: 'L\'accent disparaît : can-<b>cio</b>-nes garde la même syllabe forte sans accent écrit.' },
    { t: 'form', l: 'Mets au pluriel', q: 'el tren', a: 'los trenes', w: 'Consonne finale → <b>-es</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'la vez', a: 'las veces', w: '<b>-z</b> devient <b>-ces</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'el café', a: 'los cafés', w: 'Voyelle finale (même accentuée) → <b>-s</b>.' },
    { t: 'form', l: 'Mets au pluriel', q: 'el joven', a: 'los jóvenes', w: 'Un accent apparaît pour garder la syllabe forte : <b>jó</b>-ve-nes.' },
  ],

  'ser-estar': [
    { t: 'fill', q: 'Yo ___ francés.', h: 'ser ou estar', a: 'soy', tr: 'Je suis français.', w: 'Nationalité → <b>ser</b>.' },
    { t: 'fill', q: 'Mi madre ___ en casa.', h: 'ser ou estar', a: 'está', tr: 'Ma mère est à la maison.', w: 'Lieu → <b>estar</b>.' },
    { t: 'fill', q: 'Nosotros ___ cansados.', h: 'ser ou estar', a: 'estamos', tr: 'Nous sommes fatigués.', w: 'État passager → <b>estar</b>.' },
    { t: 'fill', q: '¿Tú ___ estudiante?', h: 'ser ou estar', a: 'eres', tr: 'Tu es étudiant ?', w: 'Profession, identité → <b>ser</b>.' },
    { t: 'fill', q: 'Ellos ___ de Madrid.', h: 'ser ou estar', a: 'son', tr: 'Ils sont de Madrid.', w: 'Origine → <b>ser</b>.' },
    { t: 'fill', q: 'Hoy (yo) ___ muy contento.', h: 'ser ou estar', a: 'estoy', tr: 'Aujourd\'hui je suis très content.', w: 'Humeur du moment → <b>estar</b>.' },
    { t: 'fill', q: 'La sopa ___ fría.', h: 'ser ou estar', a: 'está', tr: 'La soupe est froide.', w: 'État du moment → <b>estar</b>.' },
    { t: 'fill', q: '___ las tres.', h: 'ser ou estar', a: 'son', tr: 'Il est trois heures.', w: 'L\'heure → <b>ser</b> (son las…).' },
    { t: 'trad', q: 'Vous êtes espagnols. (vosotros)', a: ['sois españoles', 'vosotros sois españoles'], w: 'Nationalité → <b>ser</b> : vosotros <b>sois</b>.' },
    { t: 'trad', q: 'Je suis fatigué.', a: ['estoy cansado', 'yo estoy cansado', 'estoy cansada'], w: 'État passager → <b>estar</b>.' },
  ],

  adjetivos: [
    { t: 'fill', q: 'La casa es ___.', h: 'blanco', a: 'blanca', tr: 'La maison est blanche.', w: 'Adjectif en -o : féminin en <b>-a</b>.' },
    { t: 'fill', q: 'Los chicos son ___.', h: 'alto', a: 'altos', tr: 'Les garçons sont grands.', w: 'Masculin pluriel : <b>-os</b>.' },
    { t: 'fill', q: 'Las mesas son ___.', h: 'grande', a: 'grandes', tr: 'Les tables sont grandes.', w: 'Adjectif en -e : même forme au féminin, <b>-s</b> au pluriel.' },
    { t: 'fill', q: 'Ella es ___.', h: 'francés', a: 'francesa', tr: 'Elle est française.', w: 'Nationalités : on ajoute <b>-a</b> et l\'accent disparaît.' },
    { t: 'fill', q: 'Es un ___ día.', h: 'bueno', a: 'buen', tr: 'C\'est une bonne journée.', w: '<b>bueno</b> devient <b>buen</b> devant un nom masculin singulier.' },
    { t: 'fill', q: 'Las preguntas son ___.', h: 'fácil', a: 'fáciles', tr: 'Les questions sont faciles.', w: 'Consonne finale → <b>-es</b> au pluriel.' },
    { t: 'trad', q: 'une voiture rouge', a: 'un coche rojo', w: '<b>coche</b> est masculin, l\'adjectif se place après le nom.' },
    { t: 'trad', q: 'une maison blanche', a: 'una casa blanca', w: 'Accord au féminin : <b>blanca</b>.' },
  ],

  preguntas: [
    { t: 'fill', q: '¿___ te llamas?', h: 'comment', a: 'cómo', tr: 'Comment tu t\'appelles ?', w: '<b>¿Cómo?</b> = comment, avec accent.' },
    { t: 'fill', q: '¿___ vives?', h: 'où', a: 'dónde', tr: 'Où habites-tu ?', w: '<b>¿Dónde?</b> = où (lieu).' },
    { t: 'fill', q: '¿___ es tu cumpleaños?', h: 'quand', a: 'cuándo', tr: 'C\'est quand ton anniversaire ?', w: '<b>¿Cuándo?</b> = quand.' },
    { t: 'fill', q: '¿___ cuesta?', h: 'combien', a: 'cuánto', tr: 'Combien ça coûte ?', w: '<b>¿Cuánto?</b> = combien.' },
    { t: 'fill', q: '¿___ es ella?', h: 'qui', a: 'quién', tr: 'Qui est-elle ?', w: '<b>¿Quién?</b> = qui.' },
    { t: 'fill', q: '¿___ estudias español?', h: 'pourquoi', a: 'por qué', tr: 'Pourquoi étudies-tu l\'espagnol ?', w: '<b>¿Por qué?</b> en deux mots avec accent. La réponse : <b>porque</b>.' },
    { t: 'trad', q: 'Tu parles espagnol ?', a: ['¿hablas español?', '¿tú hablas español?'], w: 'Pas de « est-ce que » : on garde l\'ordre et on ajoute <b>¿ ?</b>.' },
    { t: 'trad', q: 'Où est la gare ?', a: '¿dónde está la estación?', w: 'Lieu → <b>estar</b> : ¿Dónde <b>está</b>…?' },
  ],

  'presente-ar': [
    { t: 'fill', q: 'Yo ___ español.', h: 'hablar', a: 'hablo', tr: 'Je parle espagnol.', w: 'yo → <b>-o</b>.' },
    { t: 'fill', q: 'Tú ___ mucho.', h: 'trabajar', a: 'trabajas', tr: 'Tu travailles beaucoup.', w: 'tú → <b>-as</b>.' },
    { t: 'fill', q: 'Ella ___ música.', h: 'escuchar', a: 'escucha', tr: 'Elle écoute de la musique.', w: 'él / ella → <b>-a</b>.' },
    { t: 'fill', q: 'Nosotros ___ pan.', h: 'comprar', a: 'compramos', tr: 'Nous achetons du pain.', w: 'nosotros → <b>-amos</b>.' },
    { t: 'fill', q: 'Vosotros ___ en Madrid.', h: 'estudiar', a: 'estudiáis', tr: 'Vous étudiez à Madrid.', w: 'vosotros → <b>-áis</b>, avec accent.' },
    { t: 'fill', q: 'Ellos ___ a las ocho.', h: 'llegar', a: 'llegan', tr: 'Ils arrivent à huit heures.', w: 'ellos → <b>-an</b>.' },
    { t: 'fill', q: 'Usted ___ muy bien.', h: 'cantar', a: 'canta', tr: 'Vous chantez très bien.', w: '<b>usted</b> se conjugue comme él → <b>-a</b>.' },
    { t: 'trad', q: 'Je parle espagnol.', a: ['hablo español', 'yo hablo español'], w: 'Le pronom <b>yo</b> est facultatif : la terminaison -o suffit.' },
    { t: 'trad', q: 'Nous travaillons.', a: ['trabajamos', 'nosotros trabajamos'], w: 'nosotros → <b>-amos</b>.' },
  ],

  'presente-er-ir': [
    { t: 'fill', q: 'Yo ___ una manzana.', h: 'comer', a: 'como', tr: 'Je mange une pomme.', w: 'yo → <b>-o</b>.' },
    { t: 'fill', q: 'Tú ___ agua.', h: 'beber', a: 'bebes', tr: 'Tu bois de l\'eau.', w: 'tú → <b>-es</b>.' },
    { t: 'fill', q: 'Él ___ en Sevilla.', h: 'vivir', a: 'vive', tr: 'Il vit à Séville.', w: 'él → <b>-e</b>.' },
    { t: 'fill', q: 'Nosotros ___ español.', h: 'aprender', a: 'aprendemos', tr: 'Nous apprenons l\'espagnol.', w: 'Verbe en -er : nosotros → <b>-emos</b>.' },
    { t: 'fill', q: 'Nosotros ___ en Francia.', h: 'vivir', a: 'vivimos', tr: 'Nous vivons en France.', w: 'Verbe en -ir : nosotros → <b>-imos</b>.' },
    { t: 'fill', q: 'Vosotros ___ una carta.', h: 'escribir', a: 'escribís', tr: 'Vous écrivez une lettre.', w: 'Verbe en -ir : vosotros → <b>-ís</b>.' },
    { t: 'fill', q: 'Vosotros ___ mucho.', h: 'comer', a: 'coméis', tr: 'Vous mangez beaucoup.', w: 'Verbe en -er : vosotros → <b>-éis</b>.' },
    { t: 'fill', q: 'Ellas ___ el periódico.', h: 'leer', a: 'leen', tr: 'Elles lisent le journal.', w: 'ellas → <b>-en</b>.' },
    { t: 'trad', q: 'Ils mangent.', a: ['comen', 'ellos comen'], w: 'ellos → <b>-en</b>.' },
  ],

  irregulares: [
    { t: 'fill', q: 'Yo ___ veinte años.', h: 'tener', a: 'tengo', tr: 'J\'ai vingt ans.', w: 'L\'âge se dit avec <b>tener</b> : yo <b>tengo</b>.' },
    { t: 'fill', q: '¿Adónde ___ tú?', h: 'ir', a: 'vas', tr: 'Où vas-tu ?', w: 'ir : voy, <b>vas</b>, va, vamos, vais, van.' },
    { t: 'fill', q: 'Nosotros ___ la cena.', h: 'hacer', a: 'hacemos', tr: 'Nous faisons le dîner.', w: 'hacer est régulier avec nosotros : <b>hacemos</b>.' },
    { t: 'fill', q: 'Ella ___ un café.', h: 'querer', a: 'quiere', tr: 'Elle veut un café.', w: 'querer : e → <b>ie</b> (quiero, quieres, quiere…).' },
    { t: 'fill', q: '¿Tú ___ venir mañana?', h: 'poder', a: 'puedes', tr: 'Tu peux venir demain ?', w: 'poder : o → <b>ue</b> (puedo, puedes, puede…).' },
    { t: 'fill', q: 'Ellos ___ al cine.', h: 'ir', a: 'van', tr: 'Ils vont au cinéma.', w: 'ir → ellos <b>van</b>.' },
    { t: 'fill', q: 'Hoy ___ mucho calor.', h: 'hacer', a: 'hace', tr: 'Aujourd\'hui il fait très chaud.', w: 'La météo se dit avec <b>hace</b>.' },
    { t: 'fill', q: 'Nosotros ___ ir al cine.', h: 'querer', a: 'queremos', tr: 'Nous voulons aller au cinéma.', w: 'Pas de changement de voyelle avec nosotros : <b>queremos</b>.' },
    { t: 'trad', q: 'J\'ai faim.', a: ['tengo hambre', 'yo tengo hambre'], w: 'La faim se dit avec <b>tener</b> : tengo hambre.' },
  ],

  gustar: [
    { t: 'fill', q: 'Me ___ el chocolate.', h: 'gustar', a: 'gusta', tr: 'J\'aime le chocolat.', w: 'Une chose au singulier → <b>gusta</b>.' },
    { t: 'fill', q: 'Me ___ los perros.', h: 'gustar', a: 'gustan', tr: 'J\'aime les chiens.', w: 'Plusieurs choses → <b>gustan</b>.' },
    { t: 'fill', q: '¿Te ___ bailar?', h: 'gustar', a: 'gusta', tr: 'Tu aimes danser ?', w: 'Avec un infinitif → <b>gusta</b>.' },
    { t: 'fill', q: 'A nosotros ___ gusta viajar.', h: 'pronom', a: 'nos', tr: 'Nous aimons voyager.', w: 'nosotros → <b>nos</b>.' },
    { t: 'fill', q: 'A ellos ___ gustan las películas.', h: 'pronom', a: 'les', tr: 'Ils aiment les films.', w: 'ellos → <b>les</b>.' },
    { t: 'fill', q: '¿A ti ___ gusta el café?', h: 'pronom', a: 'te', tr: 'Tu aimes le café ?', w: 'tú → <b>te</b>.' },
    { t: 'trad', q: 'J\'aime le café.', a: ['me gusta el café', 'a mí me gusta el café'], w: 'Le café « me plaît » : <b>me gusta</b> el café.' },
    { t: 'trad', q: 'Je n\'aime pas les tomates.', a: ['no me gustan los tomates', 'a mí no me gustan los tomates'], w: '<b>no</b> devant le pronom, et <b>gustan</b> car tomates est pluriel.' },
  ],

  'ir-a': [
    { t: 'fill', q: 'Yo ___ a estudiar.', h: 'ir', a: 'voy', tr: 'Je vais étudier.', w: 'yo → <b>voy</b> a + infinitif.' },
    { t: 'fill', q: '¿Qué ___ a hacer tú?', h: 'ir', a: 'vas', tr: 'Qu\'est-ce que tu vas faire ?', w: 'tú → <b>vas</b>.' },
    { t: 'fill', q: 'Ella ___ a llamar.', h: 'ir', a: 'va', tr: 'Elle va appeler.', w: 'ella → <b>va</b>.' },
    { t: 'fill', q: 'Mañana ___ a viajar.', h: 'ir · nosotros', a: 'vamos', tr: 'Demain nous allons voyager.', w: 'nosotros → <b>vamos</b>.' },
    { t: 'fill', q: 'Ellos van ___ comer.', h: 'préposition', a: 'a', tr: 'Ils vont manger.', w: 'N\'oublie pas le <b>a</b> entre ir et l\'infinitif.' },
    { t: 'fill', q: 'Vosotros ___ a salir.', h: 'ir', a: 'vais', tr: 'Vous allez sortir.', w: 'vosotros → <b>vais</b>.' },
    { t: 'trad', q: 'Je vais manger.', a: ['voy a comer', 'yo voy a comer'], w: '<b>voy a</b> + infinitif.' },
    { t: 'trad', q: 'Nous allons parler.', a: ['vamos a hablar', 'nosotros vamos a hablar'], w: '<b>vamos a</b> + infinitif.' },
  ],

  perfecto: [
    { t: 'fill', q: 'Hoy (yo) ___ trabajado mucho.', h: 'haber', a: 'he', tr: 'Aujourd\'hui j\'ai beaucoup travaillé.', w: 'yo → <b>he</b>.' },
    { t: 'fill', q: 'Esta semana ___ comido paella.', h: 'haber · nosotros', a: 'hemos', tr: 'Cette semaine nous avons mangé de la paella.', w: 'nosotros → <b>hemos</b>.' },
    { t: 'fill', q: '¿___ visto la película?', h: 'haber · tú', a: 'has', tr: 'Tu as vu le film ?', w: 'tú → <b>has</b>.' },
    { t: 'fill', q: 'Ella ha ___ una carta.', h: 'escribir', a: 'escrito', tr: 'Elle a écrit une lettre.', w: 'Participe irrégulier : <b>escrito</b>.' },
    { t: 'fill', q: 'Ellos han ___ la cena.', h: 'hacer', a: 'hecho', tr: 'Ils ont fait le dîner.', w: 'Participe irrégulier : <b>hecho</b>.' },
    { t: 'fill', q: 'Vosotros ___ llegado tarde.', h: 'haber', a: 'habéis', tr: 'Vous êtes arrivés en retard.', w: 'vosotros → <b>habéis</b>. Toujours haber, même là où le français dit « être ».' },
    { t: 'fill', q: 'He ___ en Sevilla.', h: 'vivir', a: 'vivido', tr: 'J\'ai vécu à Séville.', w: 'Verbe en -ir → <b>-ido</b>.' },
    { t: 'trad', q: 'J\'ai mangé.', a: ['he comido', 'yo he comido'], w: '<b>he</b> + comido (-er → -ido).' },
  ],
  ...EXERCISES2,
};

export const LABELS = { fill: 'Complète', trad: 'Traduis en espagnol', form: 'Transforme', dict: 'Écris ce que tu entends' };
