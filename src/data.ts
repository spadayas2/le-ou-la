import type { Level, WordCard, World } from './types'

const tion = 'Ça finit par -tion ou -sion, donc c’est féminin.'
const ette = 'Ça finit par -ette, donc c’est féminin.'
const age = 'Ça finit par -age, donc c’est en général masculin.'
const ageBreak = 'La plupart des mots en -age sont masculins. Plage, page, cage, image et rage sont féminins.'
const etteBreak = 'La plupart des mots en -ette sont féminins. Squelette est masculin.'
const noEnding = 'Pas de règle de terminaison ici. Apprends l’article avec le nom.'
const phraseHint = 'Glisse le genre du nom. La phrase prend son article.'

function word(
  noun: string,
  gender: 'm' | 'f',
  reveal: string,
  hint?: string,
  extra?: Pick<WordCard, 'prompt' | 'kicker'>,
): WordCard {
  return {
    id: noun,
    noun,
    gender,
    reveal,
    hint,
    prompt: extra?.prompt,
    kicker: extra?.kicker,
  }
}

const endings: Level[] = [
  {
    id: 'tion',
    title: '-tion · -age',
    rule: 'Les mots en -tion ou -sion sont féminins. Les mots en -age sont masculins.',
    example: 'la nation, le fromage',
    starRule: 'oneMiss',
    cards: [
      word('nation', 'f', 'la nation', tion),
      word('fromage', 'm', 'le fromage', age),
      word('voyage', 'm', 'le voyage', age),
      word('station', 'f', 'la station', tion),
      word('décision', 'f', 'la décision', tion),
      word('village', 'm', 'le village', age),
      word('télévision', 'f', 'la télévision', tion),
      word('message', 'm', 'le message', age),
    ],
  },
  {
    id: 'ette',
    title: '-ette',
    rule: 'Les mots en -ette sont féminins. Un mot en -et, sans le deuxième t, est souvent masculin.',
    example: 'la baguette, le jouet',
    starRule: 'oneMiss',
    cards: [
      word('baguette', 'f', 'la baguette', ette),
      word('squelette', 'm', 'le squelette', etteBreak),
      word('fourchette', 'f', 'la fourchette', ette),
      word('chaussette', 'f', 'la chaussette', ette),
      word('jouet', 'm', 'le jouet', 'Jouet finit par -et, pas -ette. C’est masculin.'),
      word('serviette', 'f', 'la serviette', ette),
      word('ticket', 'm', 'le ticket', 'Ticket finit par -et, pas -ette. C’est masculin.'),
      word('recette', 'f', 'la recette', ette),
    ],
  },
  {
    id: 'age',
    title: '-age',
    rule: 'La plupart des mots en -age sont masculins. Plage, page, cage, image et rage sont féminins.',
    example: 'le fromage, la plage',
    starRule: 'oneMiss',
    cards: [
      word('fromage', 'm', 'le fromage', age),
      word('plage', 'f', 'la plage', ageBreak),
      word('voyage', 'm', 'le voyage', age),
      word('page', 'f', 'la page', ageBreak),
      word('village', 'm', 'le village', age),
      word('image', 'f', "l’image", 'Image est un des mots en -age féminins. Devant une voyelle : l’image.'),
      word('message', 'm', 'le message', age),
      word('courage', 'm', 'le courage', age),
    ],
  },
  {
    id: 'mix',
    title: 'Mélangé',
    rule: 'Les terminaisons que tu viens d’apprendre, mélangées.',
    example: 'la nation',
    starRule: 'oneMiss',
    cards: [
      word('nation', 'f', 'la nation', tion),
      word('squelette', 'm', 'le squelette', etteBreak),
      word('fromage', 'm', 'le fromage', age),
      word('baguette', 'f', 'la baguette', ette),
      word('plage', 'f', 'la plage', ageBreak),
      word('voyage', 'm', 'le voyage', age),
      word('télévision', 'f', 'la télévision', tion),
      word('recette', 'f', 'la recette', ette),
    ],
  },
  {
    id: 'exceptions',
    title: 'Exceptions',
    rule: 'Quelques mots courants cassent la règle.',
    example: 'la plage',
    starRule: 'oneMiss',
    cards: [
      word('plage', 'f', 'la plage', ageBreak),
      word('page', 'f', 'la page', ageBreak),
      word('cage', 'f', 'la cage', ageBreak),
      word('image', 'f', "l’image", 'Image est un des mots en -age féminins. Devant une voyelle : l’image.'),
      word('rage', 'f', 'la rage', ageBreak),
      word('squelette', 'm', 'le squelette', etteBreak),
      word('fromage', 'm', 'le fromage', age),
      word('baguette', 'f', 'la baguette', ette),
    ],
  },
  {
    id: 'te',
    title: '-té',
    rule: 'Les mots en -té ou -tié sont féminins. Été est masculin.',
    example: 'la liberté, l’été',
    starRule: 'oneMiss',
    cards: [
      word('liberté', 'f', 'la liberté', 'Liberté finit par -té, donc c’est féminin.'),
      word('beauté', 'f', 'la beauté', 'Beauté finit par -té, donc c’est féminin.'),
      word('santé', 'f', 'la santé', 'Santé finit par -té, donc c’est féminin.'),
      word('vérité', 'f', 'la vérité', 'Vérité finit par -té, donc c’est féminin.'),
      word('qualité', 'f', 'la qualité', 'Qualité finit par -té, donc c’est féminin.'),
      word('pitié', 'f', 'la pitié', 'Pitié finit par -tié, donc c’est féminin.'),
      word('amitié', 'f', 'l’amitié', 'Amitié finit par -tié, donc c’est féminin. Devant une voyelle : l’amitié.'),
      word('été', 'm', 'l’été', 'Été est l’exception : les mots en -té sont féminins, mais l’été est masculin.'),
    ],
  },
  {
    id: 'eau',
    title: '-eau',
    rule: 'Les mots en -eau sont masculins. Eau et peau sont féminins.',
    example: 'le château, l’eau',
    starRule: 'oneMiss',
    cards: [
      word('château', 'm', 'le château', 'Château finit par -eau, donc c’est masculin.'),
      word('bateau', 'm', 'le bateau', 'Bateau finit par -eau, donc c’est masculin.'),
      word('manteau', 'm', 'le manteau', 'Manteau finit par -eau, donc c’est masculin.'),
      word('chapeau', 'm', 'le chapeau', 'Chapeau finit par -eau, donc c’est masculin.'),
      word('cadeau', 'm', 'le cadeau', 'Cadeau finit par -eau, donc c’est masculin.'),
      word('tableau', 'm', 'le tableau', 'Tableau finit par -eau, donc c’est masculin.'),
      word('eau', 'f', 'l’eau', 'Eau est féminin, une exception. Devant une voyelle : l’eau.'),
      word('peau', 'f', 'la peau', 'Peau est féminin, comme eau. Les autres mots en -eau sont masculins.'),
    ],
  },
  {
    id: 'ment',
    title: '-ment',
    rule: 'Les mots en -ment sont masculins. Jument est féminin.',
    example: 'le moment, la jument',
    starRule: 'oneMiss',
    cards: [
      word('moment', 'm', 'le moment', 'Moment finit par -ment, donc c’est masculin.'),
      word('logement', 'm', 'le logement', 'Logement finit par -ment, donc c’est masculin.'),
      word('monument', 'm', 'le monument', 'Monument finit par -ment, donc c’est masculin.'),
      word('appartement', 'm', 'l’appartement', 'Appartement finit par -ment, donc c’est masculin. Devant une voyelle : l’appartement.'),
      word('vêtement', 'm', 'le vêtement', 'Vêtement finit par -ment, donc c’est masculin.'),
      word('bâtiment', 'm', 'le bâtiment', 'Bâtiment finit par -ment, donc c’est masculin.'),
      word('médicament', 'm', 'le médicament', 'Médicament finit par -ment, donc c’est masculin.'),
      word('jument', 'f', 'la jument', 'Jument est l’exception. Les mots en -ment sont masculins, mais la jument.'),
    ],
  },
]

const everyday: Level[] = [
  {
    id: 'time',
    title: 'Le temps',
    rule: 'Les mots du temps. Ici, aucune terminaison ne t’aide.',
    example: 'le jour',
    starRule: 'oneMiss',
    cards: [
      word('temps', 'm', 'le temps', noEnding),
      word('fois', 'f', 'la fois', noEnding),
      word('jour', 'm', 'le jour', noEnding),
      word('nuit', 'f', 'la nuit', noEnding),
      word('matin', 'm', 'le matin', noEnding),
      word('semaine', 'f', 'la semaine', noEnding),
      word('année', 'f', "l’année", 'Année est féminin. Devant une voyelle : l’année.'),
      word('heure', 'f', "l’heure", 'Heure est féminin. Le h est muet : l’heure.'),
    ],
  },
  {
    id: 'life',
    title: 'La vie',
    rule: 'Les gens et les choses de tous les jours. Dis l’article avec le nom.',
    example: 'la vie',
    starRule: 'oneMiss',
    cards: [
      word('vie', 'f', 'la vie', noEnding),
      word('monde', 'm', 'le monde', noEnding),
      word('homme', 'm', "l’homme", 'Homme est masculin. Le h est muet : l’homme.'),
      word('femme', 'f', 'la femme', noEnding),
      word('personne', 'f', 'la personne', 'Personne est toujours féminin, même pour un homme.'),
      word('travail', 'm', 'le travail', noEnding),
      word('école', 'f', "l’école", 'École est féminin. Devant une voyelle : l’école.'),
      word('chose', 'f', 'la chose', noEnding),
    ],
  },
  {
    id: 'home',
    title: 'La maison',
    rule: 'La pièce autour de toi.',
    example: 'la chaise',
    starRule: 'oneMiss',
    cards: [
      word('maison', 'f', 'la maison', noEnding),
      word('lit', 'm', 'le lit', noEnding),
      word('chaise', 'f', 'la chaise', noEnding),
      word('bureau', 'm', 'le bureau', noEnding),
      word('porte', 'f', 'la porte', noEnding),
      word('fenêtre', 'f', 'la fenêtre', noEnding),
      word('cuisine', 'f', 'la cuisine', noEnding),
      word('salon', 'm', 'le salon', noEnding),
    ],
  },
  {
    id: 'town',
    title: 'La ville',
    rule: 'En ville. Même idée : le groupe de mots, pas le nom tout seul.',
    example: 'la rue',
    starRule: 'oneMiss',
    cards: [
      word('ville', 'f', 'la ville', noEnding),
      word('rue', 'f', 'la rue', noEnding),
      word('café', 'm', 'le café', noEnding),
      word('gare', 'f', 'la gare', noEnding),
      word('parc', 'm', 'le parc', noEnding),
      word('voiture', 'f', 'la voiture', noEnding),
      word('train', 'm', 'le train', noEnding),
      word('magasin', 'm', 'le magasin', noEnding),
    ],
  },
  {
    id: 'body',
    title: 'Le corps',
    rule: 'Le corps. Aucune terminaison ne décide pour toi.',
    example: 'la main',
    starRule: 'oneMiss',
    cards: [
      word('tête', 'f', 'la tête', noEnding),
      word('main', 'f', 'la main', noEnding),
      word('pied', 'm', 'le pied', noEnding),
      word('bras', 'm', 'le bras', noEnding),
      word('bouche', 'f', 'la bouche', noEnding),
      word('nez', 'm', 'le nez', noEnding),
      word('jambe', 'f', 'la jambe', noEnding),
      word('dos', 'm', 'le dos', noEnding),
    ],
  },
  {
    id: 'food',
    title: 'À table',
    rule: 'Le repas. Dis l’article avec le nom.',
    example: 'le pain',
    starRule: 'oneMiss',
    cards: [
      word('pain', 'm', 'le pain', noEnding),
      word('pomme', 'f', 'la pomme', noEnding),
      word('lait', 'm', 'le lait', noEnding),
      word('viande', 'f', 'la viande', noEnding),
      word('poisson', 'm', 'le poisson', noEnding),
      word('salade', 'f', 'la salade', noEnding),
      word('tarte', 'f', 'la tarte', noEnding),
      word('riz', 'm', 'le riz', noEnding),
    ],
  },
  {
    id: 'nature',
    title: 'La nature',
    rule: 'Dehors, loin de la ville.',
    example: 'la mer',
    starRule: 'oneMiss',
    cards: [
      word('mer', 'f', 'la mer', noEnding),
      word('fleuve', 'm', 'le fleuve', noEnding),
      word('montagne', 'f', 'la montagne', noEnding),
      word('lac', 'm', 'le lac', noEnding),
      word('forêt', 'f', 'la forêt', noEnding),
      word('ciel', 'm', 'le ciel', noEnding),
      word('soleil', 'm', 'le soleil', noEnding),
      word('lune', 'f', 'la lune', noEnding),
    ],
  },
  {
    id: 'school',
    title: 'L’école',
    rule: 'La classe. Quelques articles deviennent l’.',
    example: 'la leçon',
    starRule: 'oneMiss',
    cards: [
      word('crayon', 'm', 'le crayon', noEnding),
      word('classe', 'f', 'la classe', noEnding),
      word('question', 'f', 'la question', noEnding),
      word('réponse', 'f', 'la réponse', noEnding),
      word('examen', 'm', 'l’examen', 'Examen est masculin. Devant une voyelle : l’examen.'),
      word('leçon', 'f', 'la leçon', noEnding),
      word('cahier', 'm', 'le cahier', noEnding),
      word('dictée', 'f', 'la dictée', 'Dictée finit par -ée. Ici, c’est féminin.'),
    ],
  },
  {
    id: 'jobs',
    title: 'Les métiers',
    rule: 'La finale change souvent avec le genre. -eur est masculin, -euse et -rice sont féminins.',
    example: 'le boulanger, la boulangère',
    starRule: 'oneMiss',
    cards: [
      word('acteur', 'm', 'l’acteur', 'Acteur est masculin. Devant une voyelle : l’acteur.'),
      word('actrice', 'f', 'l’actrice', 'Actrice finit par -rice, donc c’est féminin. Devant une voyelle : l’actrice.'),
      word('chanteur', 'm', 'le chanteur', 'Chanteur finit par -eur : masculin.'),
      word('chanteuse', 'f', 'la chanteuse', 'Chanteuse finit par -euse : féminin.'),
      word('serveur', 'm', 'le serveur', 'Serveur finit par -eur : masculin.'),
      word('serveuse', 'f', 'la serveuse', 'Serveuse finit par -euse : féminin.'),
      word('boulanger', 'm', 'le boulanger', 'Boulanger finit par -er : masculin.'),
      word('boulangère', 'f', 'la boulangère', 'Boulangère est le féminin de boulanger.'),
    ],
  },
]

const sentence = (noun: string, gender: 'm' | 'f', reveal: string, prompt: string, hint = phraseHint) =>
  word(noun, gender, reveal, hint, { kicker: 'Quel article ?', prompt })

const sentences: Level[] = [
  {
    id: 'at-home',
    title: 'À la maison',
    rule: 'Glisse le genre. La carte montre la phrase que tu construis.',
    example: 'la chaise est grande',
    starRule: 'oneMiss',
    cards: [
      sentence('chaise', 'f', 'la chaise est grande', '___ chaise est grande'),
      sentence('livre', 'm', 'le livre est petit', '___ livre est petit'),
      sentence('table', 'f', 'la table est ronde', '___ table est ronde'),
      sentence('chat', 'm', 'le chat est noir', '___ chat est noir'),
      sentence('maison', 'f', 'la maison est belle', '___ maison est belle'),
      sentence('café', 'm', 'le café est chaud', '___ café est chaud'),
      sentence('nuit', 'f', 'la nuit est calme', '___ nuit est calme'),
      sentence('jour', 'm', 'le jour est long', '___ jour est long'),
    ],
  },
  {
    id: 'outside',
    title: 'Dehors',
    rule: 'Le même geste, maintenant dehors.',
    example: 'le train est rapide',
    starRule: 'oneMiss',
    cards: [
      sentence('gare', 'f', 'la gare est proche', '___ gare est proche'),
      sentence('train', 'm', 'le train est rapide', '___ train est rapide'),
      sentence('voiture', 'f', 'la voiture est rouge', '___ voiture est rouge'),
      sentence('parc', 'm', 'le parc est grand', '___ parc est grand'),
      sentence('rue', 'f', 'la rue est longue', '___ rue est longue'),
      sentence('magasin', 'm', 'le magasin est ouvert', '___ magasin est ouvert'),
      sentence('école', 'f', "l’école est grande", '___ école est grande', 'École est féminin. Devant une voyelle, la devient l’.'),
      sentence('temps', 'm', 'le temps est beau', '___ temps est beau'),
    ],
  },
  {
    id: 'cafe',
    title: 'Au café',
    rule: 'La commande. Glisse le genre du nom.',
    example: 'le croissant est chaud',
    starRule: 'oneMiss',
    cards: [
      sentence('croissant', 'm', 'le croissant est chaud', '___ croissant est chaud'),
      sentence('tarte', 'f', 'la tarte est bonne', '___ tarte est bonne'),
      sentence('lait', 'm', 'le lait est froid', '___ lait est froid'),
      sentence('pomme', 'f', 'la pomme est rouge', '___ pomme est rouge'),
      sentence('pain', 'm', 'le pain est frais', '___ pain est frais'),
      sentence('soupe', 'f', 'la soupe est chaude', '___ soupe est chaude'),
      sentence('eau', 'f', "l’eau est froide", '___ eau est froide', 'Eau est féminin. Devant une voyelle, la devient l’.'),
      sentence('jus', 'm', 'le jus est sucré', '___ jus est sucré'),
    ],
  },
  {
    id: 'trip',
    title: 'En voyage',
    rule: 'Sur la route. Attention au h muet et aux voyelles.',
    example: 'la valise est lourde',
    starRule: 'oneMiss',
    cards: [
      sentence('avion', 'm', "l’avion est grand", '___ avion est grand', 'Avion est masculin. Devant une voyelle, le devient l’.'),
      sentence('valise', 'f', 'la valise est lourde', '___ valise est lourde'),
      sentence('hôtel', 'm', "l’hôtel est plein", '___ hôtel est plein', 'Hôtel est masculin. Le h est muet : l’hôtel.'),
      sentence('carte', 'f', 'la carte est utile', '___ carte est utile'),
      sentence('gare', 'f', 'la gare est loin', '___ gare est loin'),
      sentence('train', 'm', 'le train est en retard', '___ train est en retard'),
      sentence('billet', 'm', 'le billet est cher', '___ billet est cher'),
      sentence('rue', 'f', 'la rue est calme', '___ rue est calme'),
    ],
  },
  {
    id: 'weather',
    title: 'La météo',
    rule: 'Le ciel et la saison, dans une phrase.',
    example: 'la pluie tombe',
    starRule: 'oneMiss',
    cards: [
      sentence('soleil', 'm', 'le soleil brille', '___ soleil brille'),
      sentence('pluie', 'f', 'la pluie tombe', '___ pluie tombe'),
      sentence('neige', 'f', 'la neige tombe', '___ neige tombe'),
      sentence('vent', 'm', 'le vent souffle', '___ vent souffle'),
      sentence('ciel', 'm', 'le ciel est bleu', '___ ciel est bleu'),
      sentence('nuit', 'f', 'la nuit est froide', '___ nuit est froide'),
      sentence('temps', 'm', 'le temps est froid', '___ temps est froid'),
      sentence('lune', 'f', 'la lune est pleine', '___ lune est pleine'),
    ],
  },
]

const agree = (
  noun: string,
  gender: 'm' | 'f',
  reveal: string,
  prompt: string,
  hint: string,
) => word(noun, gender, reveal, hint, { kicker: 'Fais l’accord', prompt })

const agreement: Level[] = [
  {
    id: 'adjectives',
    title: 'Adjectifs',
    rule: 'Tu connais déjà le genre. L’adjectif doit suivre.',
    example: 'la maison est grande',
    starRule: 'oneMiss',
    cards: [
      agree('maison', 'f', 'la maison est grande', 'grand ou grande ?', 'Maison est féminin, donc grand devient grande.'),
      agree('jardin', 'm', 'le jardin est grand', 'grand ou grande ?', 'Jardin est masculin, donc l’adjectif reste grand.'),
      agree('chat', 'm', 'le chat est petit', 'petit ou petite ?', 'Chat est masculin, donc l’adjectif reste petit.'),
      agree('fleur', 'f', 'la fleur est petite', 'petit ou petite ?', 'Fleur est féminin, donc petit devient petite.'),
      agree('jour', 'm', 'le jour est beau', 'beau ou belle ?', 'Jour est masculin : beau. La forme féminine est belle.'),
      agree('nuit', 'f', 'la nuit est belle', 'beau ou belle ?', 'Nuit est féminin : belle.'),
      agree('gâteau', 'm', 'le gâteau est bon', 'bon ou bonne ?', 'Gâteau est masculin, donc l’adjectif reste bon.'),
      agree('soupe', 'f', 'la soupe est bonne', 'bon ou bonne ?', 'Soupe est féminin, donc bon devient bonne.'),
    ],
  },
  {
    id: 'colors',
    title: 'Couleurs',
    rule: 'La couleur suit le nom. Noir, vert, blanc et bleu changent au féminin.',
    example: 'la mer est bleue',
    starRule: 'oneMiss',
    cards: [
      agree('chat', 'm', 'le chat est noir', 'noir ou noire ?', 'Chat est masculin : noir.'),
      agree('nuit', 'f', 'la nuit est noire', 'noir ou noire ?', 'Nuit est féminin : noire.'),
      agree('arbre', 'm', 'l’arbre est vert', 'vert ou verte ?', 'Arbre est masculin : vert. Devant une voyelle : l’arbre.'),
      agree('feuille', 'f', 'la feuille est verte', 'vert ou verte ?', 'Feuille est féminin : verte.'),
      agree('mur', 'm', 'le mur est blanc', 'blanc ou blanche ?', 'Mur est masculin : blanc.'),
      agree('neige', 'f', 'la neige est blanche', 'blanc ou blanche ?', 'Neige est féminin : blanche.'),
      agree('ciel', 'm', 'le ciel est bleu', 'bleu ou bleue ?', 'Ciel est masculin : bleu.'),
      agree('mer', 'f', 'la mer est bleue', 'bleu ou bleue ?', 'Mer est féminin : bleue.'),
    ],
  },
  {
    id: 'nouveau',
    title: 'Nouveau',
    rule: 'Nouveau et vieux changent beaucoup. Le genre du nom décide.',
    example: 'la chanson est nouvelle',
    starRule: 'oneMiss',
    cards: [
      agree('manteau', 'm', 'le manteau est vieux', 'vieux ou vieille ?', 'Manteau est masculin : vieux.'),
      agree('maison', 'f', 'la maison est vieille', 'vieux ou vieille ?', 'Maison est féminin : vieille.'),
      agree('livre', 'm', 'le livre est nouveau', 'nouveau ou nouvelle ?', 'Livre est masculin : nouveau.'),
      agree('recette', 'f', 'la recette est nouvelle', 'nouveau ou nouvelle ?', 'Recette est féminin : nouvelle.'),
      agree('ami', 'm', 'l’ami est vieux', 'vieux ou vieille ?', 'Ami est masculin : vieux. Devant une voyelle : l’ami.'),
      agree('voiture', 'f', 'la voiture est nouvelle', 'nouveau ou nouvelle ?', 'Voiture est féminin : nouvelle.'),
      agree('film', 'm', 'le film est nouveau', 'nouveau ou nouvelle ?', 'Film est masculin : nouveau.'),
      agree('chanson', 'f', 'la chanson est nouvelle', 'nouveau ou nouvelle ?', 'Chanson est féminin : nouvelle.'),
    ],
  },
  {
    id: 'adj-more',
    title: 'Long, froid, cher',
    rule: 'D’autres adjectifs qui changent : long, froid, heureux, cher.',
    example: 'la route est longue',
    starRule: 'oneMiss',
    cards: [
      agree('route', 'f', 'la route est longue', 'long ou longue ?', 'Route est féminin : longue.'),
      agree('pont', 'm', 'le pont est long', 'long ou longue ?', 'Pont est masculin : long.'),
      agree('boisson', 'f', 'la boisson est froide', 'froid ou froide ?', 'Boisson est féminin : froide.'),
      agree('café', 'm', 'le café est froid', 'froid ou froide ?', 'Café est masculin : froid.'),
      agree('fille', 'f', 'la fille est heureuse', 'heureux ou heureuse ?', 'Fille est féminin : heureuse.'),
      agree('garçon', 'm', 'le garçon est heureux', 'heureux ou heureuse ?', 'Garçon est masculin : heureux.'),
      agree('prix', 'm', 'le prix est cher', 'cher ou chère ?', 'Prix est masculin : cher.'),
      agree('veste', 'f', 'la veste est chère', 'cher ou chère ?', 'Veste est féminin : chère.'),
    ],
  },
]

const countries: Level[] = [
  {
    id: 'pays-e',
    title: 'En -e',
    rule: 'Un pays qui finit par -e est en général féminin. Mexique est masculin.',
    example: 'la France',
    starRule: 'oneMiss',
    cards: [
      word('France', 'f', 'la France', 'France finit par -e : féminin.'),
      word('Chine', 'f', 'la Chine', 'Chine finit par -e : féminin.'),
      word('Italie', 'f', 'l’Italie', 'Italie finit par -e : féminin. Devant une voyelle : l’Italie.'),
      word('Espagne', 'f', 'l’Espagne', 'Espagne finit par -e : féminin. Devant une voyelle : l’Espagne.'),
      word('Russie', 'f', 'la Russie', 'Russie finit par -e : féminin.'),
      word('Mexique', 'm', 'le Mexique', 'Mexique finit par -e, mais c’est l’exception : masculin.'),
      word('Suisse', 'f', 'la Suisse', 'Suisse finit par -e : féminin.'),
      word('Allemagne', 'f', 'l’Allemagne', 'Allemagne finit par -e : féminin. Devant une voyelle : l’Allemagne.'),
    ],
  },
  {
    id: 'pays-other',
    title: 'Sans -e',
    rule: 'Un pays qui ne finit pas par -e est masculin.',
    example: 'le Canada',
    starRule: 'oneMiss',
    cards: [
      word('Canada', 'm', 'le Canada', 'Canada ne finit pas par -e : masculin.'),
      word('Japon', 'm', 'le Japon', 'Japon ne finit pas par -e : masculin.'),
      word('France', 'f', 'la France', 'France finit par -e, donc c’est féminin.'),
      word('Brésil', 'm', 'le Brésil', 'Brésil ne finit pas par -e : masculin.'),
      word('Maroc', 'm', 'le Maroc', 'Maroc ne finit pas par -e : masculin.'),
      word('Chine', 'f', 'la Chine', 'Chine finit par -e, donc c’est féminin.'),
      word('Portugal', 'm', 'le Portugal', 'Portugal ne finit pas par -e : masculin.'),
      word('Sénégal', 'm', 'le Sénégal', 'Sénégal ne finit pas par -e : masculin.'),
    ],
  },
  {
    id: 'pays-traps',
    title: 'Le Mexique',
    rule: 'Mexique, Cambodge, Belize et Zimbabwe finissent par -e, mais ils sont masculins.',
    example: 'le Mexique',
    starRule: 'oneMiss',
    cards: [
      word('Mexique', 'm', 'le Mexique', 'Mexique finit par -e, mais il est masculin : le Mexique.'),
      word('France', 'f', 'la France', 'France finit par -e, et elle suit la règle : féminin.'),
      word('Cambodge', 'm', 'le Cambodge', 'Cambodge finit par -e, mais il est masculin.'),
      word('Suisse', 'f', 'la Suisse', 'Suisse finit par -e : féminin.'),
      word('Zimbabwe', 'm', 'le Zimbabwe', 'Zimbabwe finit par -e, mais il est masculin.'),
      word('Italie', 'f', 'l’Italie', 'Italie est féminin. Devant une voyelle : l’Italie.'),
      word('Belize', 'm', 'le Belize', 'Belize finit par -e, mais il est masculin.'),
      word('Canada', 'm', 'le Canada', 'Canada ne finit pas par -e : masculin.'),
    ],
  },
  {
    id: 'pays-phrases',
    title: 'En visite',
    rule: 'Le pays dans une phrase. Le Mexique reste masculin.',
    example: 'la France est belle',
    starRule: 'oneMiss',
    cards: [
      sentence('France', 'f', 'la France est belle', '___ France est belle'),
      sentence('Japon', 'm', 'le Japon est loin', '___ Japon est loin'),
      sentence('Italie', 'f', "l’Italie est belle", '___ Italie est belle', 'Italie est féminin. Devant une voyelle : l’Italie.'),
      sentence('Canada', 'm', 'le Canada est grand', '___ Canada est grand'),
      sentence('Mexique', 'm', 'le Mexique est grand', '___ Mexique est grand', 'Mexique est une exception : masculin.'),
      sentence('Chine', 'f', 'la Chine est loin', '___ Chine est loin'),
      sentence('Brésil', 'm', 'le Brésil est grand', '___ Brésil est grand'),
      sentence('Espagne', 'f', "l’Espagne est belle", '___ Espagne est belle', 'Espagne est féminin. Devant une voyelle : l’Espagne.'),
    ],
  },
]

const places: Level[] = [
  {
    id: 'quebec',
    title: 'Au Québec',
    rule: 'Des mots d’ici. Le genre ne se devine pas toujours.',
    example: 'la poutine',
    starRule: 'oneMiss',
    cards: [
      word('poutine', 'f', 'la poutine', 'Poutine est féminin.'),
      word('tuque', 'f', 'la tuque', 'La tuque, le bonnet d’hiver. Féminin.'),
      word('dépanneur', 'm', 'le dépanneur', 'Le dépanneur, le petit magasin du coin. Masculin.'),
      word('cabane', 'f', 'la cabane', 'La cabane à sucre. Féminin.'),
      word('érable', 'm', 'l’érable', 'Érable est masculin. Devant une voyelle : l’érable.'),
      word('hockey', 'm', 'le hockey', 'Hockey est masculin. Le h empêche l’élision : le hockey.'),
      word('Québec', 'm', 'le Québec', 'Québec est masculin : le Québec.'),
      word('orignal', 'm', 'l’orignal', 'L’orignal, l’élan d’Amérique. Masculin.'),
    ],
  },
  {
    id: 'france',
    title: 'En France',
    rule: 'Des mots de là-bas.',
    example: 'le croissant',
    starRule: 'oneMiss',
    cards: [
      word('croissant', 'm', 'le croissant', noEnding),
      word('béret', 'm', 'le béret', noEnding),
      word('métro', 'm', 'le métro', noEnding),
      word('boulangerie', 'f', 'la boulangerie', noEnding),
      word('vin', 'm', 'le vin', noEnding),
      word('Seine', 'f', 'la Seine', 'La Seine, à Paris. Le fleuve est masculin, mais Seine est féminin.'),
      word('terrasse', 'f', 'la terrasse', noEnding),
      word('quai', 'm', 'le quai', noEnding),
    ],
  },
  {
    id: 'winter',
    title: 'L’hiver',
    rule: 'Les saisons sont masculines. Été aussi, même s’il finit par -té.',
    example: 'l’hiver',
    starRule: 'oneMiss',
    cards: [
      word('hiver', 'm', 'l’hiver', 'Hiver est masculin. Le h est muet : l’hiver.'),
      word('été', 'm', 'l’été', 'Été est masculin, même s’il finit par -té.'),
      word('printemps', 'm', 'le printemps', 'Les saisons sont masculines : le printemps.'),
      word('automne', 'm', 'l’automne', 'Automne est masculin. Devant une voyelle : l’automne.'),
      word('neige', 'f', 'la neige', noEnding),
      word('glace', 'f', 'la glace', 'Glace est féminin, la glace de l’hiver comme la glace à la vanille.'),
      word('froid', 'm', 'le froid', noEnding),
      word('tempête', 'f', 'la tempête', noEnding),
    ],
  },
  {
    id: 'dishes',
    title: 'Spécialités',
    rule: 'L’assiette, du Québec et de France.',
    example: 'la tourtière',
    starRule: 'oneMiss',
    cards: [
      word('tourtière', 'f', 'la tourtière', 'Tourtière est féminin.'),
      word('tire', 'f', 'la tire', 'La tire d’érable, à la cabane à sucre. Féminin.'),
      word('crêpe', 'f', 'la crêpe', noEnding),
      word('quiche', 'f', 'la quiche', noEnding),
      word('cidre', 'm', 'le cidre', noEnding),
      word('chocolatine', 'f', 'la chocolatine', 'Au Québec, on dit souvent chocolatine. C’est féminin.'),
      word('sirop', 'm', 'le sirop', 'Le sirop d’érable. Masculin.'),
      word('bleuet', 'm', 'le bleuet', 'Le bleuet, le petit fruit bleu. Masculin.'),
    ],
  },
]

const traps: Level[] = [
  {
    id: 'trap-e',
    title: 'Piège du -e',
    rule: 'Un -e à la fin ne rend pas le mot féminin.',
    example: 'le problème',
    starRule: 'oneMiss',
    cards: [
      word('problème', 'm', 'le problème', 'Problème finit par -e, mais il est masculin.'),
      word('bouche', 'f', 'la bouche', 'Bouche finit par -e, et là c’est bien féminin.'),
      word('système', 'm', 'le système', 'Système finit par -e, mais il est masculin.'),
      word('pomme', 'f', 'la pomme', 'Pomme finit par -e, et c’est féminin.'),
      word('programme', 'm', 'le programme', 'Programme finit par -e, mais il est masculin.'),
      word('silence', 'm', 'le silence', 'Silence finit par -e, mais il est masculin.'),
      word('groupe', 'm', 'le groupe', 'Groupe finit par -e, mais il est masculin.'),
      word('tarte', 'f', 'la tarte', 'Tarte finit par -e, et c’est féminin.'),
    ],
  },
  {
    id: 'trap-cons',
    title: 'Même pas -e',
    rule: 'Pas de -e à la fin, et pourtant féminin.',
    example: 'la main',
    starRule: 'oneMiss',
    cards: [
      word('mer', 'f', 'la mer', 'Mer ne finit pas par -e, mais c’est féminin.'),
      word('pied', 'm', 'le pied', 'Pied ne finit pas par -e, et il est masculin.'),
      word('main', 'f', 'la main', 'Main ne finit pas par -e, mais c’est féminin.'),
      word('fin', 'f', 'la fin', 'Fin ne finit pas par -e, mais c’est féminin.'),
      word('paix', 'f', 'la paix', 'Paix ne finit pas par -e, mais c’est féminin.'),
      word('jour', 'm', 'le jour', 'Jour ne finit pas par -e, et il est masculin.'),
      word('forêt', 'f', 'la forêt', 'Forêt ne finit pas par -e, mais c’est féminin.'),
      word('dent', 'f', 'la dent', 'Dent ne finit pas par -e, mais c’est féminin.'),
    ],
  },
  {
    id: 'trap-ee',
    title: 'Le -ée',
    rule: 'La plupart des mots en -ée sont féminins. Musée, lycée et trophée sont masculins.',
    example: 'la journée, le musée',
    starRule: 'oneMiss',
    cards: [
      word('journée', 'f', 'la journée', 'Journée finit par -ée : féminin.'),
      word('soirée', 'f', 'la soirée', 'Soirée finit par -ée : féminin.'),
      word('entrée', 'f', 'l’entrée', 'Entrée finit par -ée : féminin. Devant une voyelle : l’entrée.'),
      word('idée', 'f', 'l’idée', 'Idée finit par -ée : féminin. Devant une voyelle : l’idée.'),
      word('dictée', 'f', 'la dictée', 'Dictée finit par -ée : féminin.'),
      word('lycée', 'm', 'le lycée', 'Lycée finit par -ée, mais il est masculin.'),
      word('musée', 'm', 'le musée', 'Musée finit par -ée, mais il est masculin.'),
      word('trophée', 'm', 'le trophée', 'Trophée finit par -ée, mais il est masculin.'),
    ],
  },
  {
    id: 'trap-people',
    title: 'Personnes',
    rule: 'Quelques noms de personnes gardent le même genre, pour un homme ou une femme.',
    example: 'la personne, le témoin',
    starRule: 'oneMiss',
    cards: [
      word('personne', 'f', 'la personne', 'Personne est toujours féminin, même pour un homme.'),
      word('victime', 'f', 'la victime', 'Victime est toujours féminin.'),
      word('témoin', 'm', 'le témoin', 'Témoin est masculin, même pour une femme.'),
      word('bébé', 'm', 'le bébé', 'Bébé est masculin : le bébé.'),
      word('star', 'f', 'la star', 'En français, star est féminin : la star.'),
      word('mannequin', 'm', 'le mannequin', 'Mannequin est masculin, même pour une femme.'),
      word('génie', 'm', 'le génie', 'Génie est masculin : le génie.'),
      word('sosie', 'm', 'le sosie', 'Sosie est masculin : le sosie.'),
    ],
  },
]

const baseWorlds: World[] = [
  {
    id: 'endings',
    title: 'Terminaisons',
    subtitle: 'Fie-toi au modèle',
    accent: '#1496A6',
    onAccent: '#FFFFFF',
    levels: endings,
  },
  {
    id: 'everyday',
    title: 'Le quotidien',
    subtitle: 'Les mots du cours',
    accent: '#E23B6C',
    onAccent: '#FFFFFF',
    levels: everyday,
  },
  {
    id: 'sentences',
    title: 'Les phrases',
    subtitle: 'Le genre dans la phrase',
    accent: '#5B45C6',
    onAccent: '#FFFFFF',
    levels: sentences,
  },
  {
    id: 'agreement',
    title: 'L’accord',
    subtitle: 'L’adjectif suit',
    accent: '#F5B400',
    onAccent: '#3D2C24',
    levels: agreement,
  },
  {
    id: 'countries',
    title: 'Les pays',
    subtitle: 'La finale décide souvent',
    accent: '#2A6F97',
    onAccent: '#FFFFFF',
    levels: countries,
  },
  {
    id: 'places',
    title: 'Québec et France',
    subtitle: 'Les mots d’ici et de là-bas',
    accent: '#C4512C',
    onAccent: '#FFFFFF',
    levels: places,
  },
  {
    id: 'traps',
    title: 'Les pièges',
    subtitle: 'Quand la règle se tait',
    accent: '#3E6B5A',
    onAccent: '#FFFFFF',
    levels: traps,
  },
]

function seeded(seed: string): () => number {
  let state = 2166136261
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619)
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const BOSS_SIZE = 12

function addBoss(world: World): World {
  const pools = world.levels.map((level) => level.cards)
  const picked: WordCard[] = []
  const seen = new Set<string>()
  for (let round = 0; round < BOSS_SIZE && picked.length < BOSS_SIZE; round += 1) {
    for (const cards of pools) {
      const card = cards[round]
      if (!card || seen.has(card.id) || picked.length >= BOSS_SIZE) continue
      seen.add(card.id)
      picked.push(card)
    }
  }
  const random = seeded(world.id)
  for (let index = picked.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    const current = picked[index]
    picked[index] = picked[swap]
    picked[swap] = current
  }
  const boss: Level = {
    id: `boss-${world.id}`,
    title: 'Défi',
    rule: `Douze cartes tirées de tout le monde « ${world.title} ». Trois étoiles : deux erreurs au plus.`,
    example: picked[0]?.reveal ?? '',
    starRule: 'twoMiss',
    boss: true,
    cards: picked,
  }
  return { ...world, levels: [...world.levels, boss] }
}

export const worlds: World[] = baseWorlds.map(addBoss)

export const spanishSame: { es: string; fr: string }[] = [
  { es: 'la casa', fr: 'la maison' },
  { es: 'el libro', fr: 'le livre' },
  { es: 'la flor', fr: 'la fleur' },
  { es: 'la noche', fr: 'la nuit' },
  { es: 'el día', fr: 'le jour' },
  { es: 'la mano', fr: 'la main' },
  { es: 'el árbol', fr: 'l’arbre' },
  { es: 'la ciudad', fr: 'la ville' },
]

export const spanishDifferent: { es: string; fr: string }[] = [
  { es: 'el mar', fr: 'la mer' },
  { es: 'el color', fr: 'la couleur' },
  { es: 'el calor', fr: 'la chaleur' },
  { es: 'el dolor', fr: 'la douleur' },
  { es: 'la leche', fr: 'le lait' },
  { es: 'la sal', fr: 'le sel' },
  { es: 'la sangre', fr: 'le sang' },
  { es: 'la sonrisa', fr: 'le sourire' },
  { es: 'el valle', fr: 'la vallée' },
  { es: 'el origen', fr: 'l’origine' },
]

export const tips: { title: string; body: string; example: string }[] = [
  {
    title: '-tion, -sion',
    body: 'Féminin.',
    example: 'la nation',
  },
  {
    title: '-ette',
    body: 'Féminin. Squelette est masculin.',
    example: 'la baguette',
  },
  {
    title: '-et',
    body: 'Souvent masculin. Ce n’est pas la même fin que -ette.',
    example: 'le jouet',
  },
  {
    title: '-age',
    body: 'Masculin, sauf plage, page, cage, image et rage.',
    example: 'le fromage',
  },
  {
    title: 'Voyelle ou h muet',
    body: 'Le et la deviennent l’.',
    example: 'l’école, l’heure',
  },
  {
    title: 'Personne',
    body: 'Toujours féminin, même pour un homme.',
    example: 'la personne',
  },
  {
    title: 'L’adjectif',
    body: 'Il suit le nom : grand devient grande, bleu devient bleue.',
    example: 'la maison est grande',
  },
  {
    title: '-té, -tié',
    body: 'Féminin. Été est masculin.',
    example: 'la liberté, l’été',
  },
  {
    title: '-eau',
    body: 'Masculin. Eau et peau sont féminins.',
    example: 'le château, l’eau',
  },
  {
    title: '-ment',
    body: 'Masculin. Jument est féminin.',
    example: 'le moment, la jument',
  },
  {
    title: '-ée',
    body: 'Souvent féminin. Musée, lycée et trophée sont masculins.',
    example: 'la journée, le musée',
  },
  {
    title: 'Les pays',
    body: 'En -e, féminin. Sinon, masculin. Mexique, Cambodge, Belize et Zimbabwe sont masculins.',
    example: 'la France, le Mexique',
  },
  {
    title: 'H muet',
    body: 'Le et la deviennent l’. Hockey garde le, parce que son h se prononce.',
    example: 'l’hiver, le hockey',
  },
]

export const levels: Level[] = worlds.flatMap((world) => world.levels)

export function levelById(id: string): Level | undefined {
  return levels.find((level) => level.id === id)
}

export function nextLevelId(id: string): string | null {
  const index = levels.findIndex((level) => level.id === id)
  return levels[index + 1]?.id ?? null
}

export function uniqueCards(): WordCard[] {
  const seen = new Set<string>()
  const cards: WordCard[] = []
  for (const level of levels) {
    for (const card of level.cards) {
      if (seen.has(card.id)) continue
      seen.add(card.id)
      cards.push(card)
    }
  }
  return cards
}

export function worldOf(levelId: string): World | undefined {
  return worlds.find((world) => world.levels.some((level) => level.id === levelId))
}
