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
]

export const worlds: World[] = [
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
    body: 'Il suit le nom : grand devient grande.',
    example: 'la maison est grande',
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
