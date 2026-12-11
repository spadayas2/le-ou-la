import type { Level, WordCard, World } from './types'

const tion = 'Ends in -tion or -sion, so it is feminine.'
const ette = 'Ends in -ette, so it is feminine.'
const age = 'Ends in -age, so it is usually masculine.'
const ageBreak = 'Most -age words are masculine. Plage, page, cage, image, and rage are feminine.'
const etteBreak = 'Most -ette words are feminine. Squelette is masculine.'
const noEnding = 'No ending rule here. Learn the article with the noun.'
const phraseHint = 'Swipe the gender of the noun. The phrase uses its article.'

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
    title: '-tion',
    rule: 'Words ending in -tion or -sion are feminine.',
    example: 'la nation',
    starRule: 'perfect',
    cards: [
      word('nation', 'f', 'la nation', tion),
      word('station', 'f', 'la station', tion),
      word('conversation', 'f', 'la conversation', tion),
      word('décision', 'f', 'la décision', tion),
      word('télévision', 'f', 'la télévision', tion),
      word('solution', 'f', 'la solution', tion),
      word('passion', 'f', 'la passion', tion),
      word('attention', 'f', "l’attention", 'Attention is feminine. Before a vowel, la becomes l’.'),
    ],
  },
  {
    id: 'ette',
    title: '-ette',
    rule: 'Words ending in -ette are feminine.',
    example: 'la baguette',
    starRule: 'perfect',
    cards: [
      word('baguette', 'f', 'la baguette', ette),
      word('fourchette', 'f', 'la fourchette', ette),
      word('chaussette', 'f', 'la chaussette', ette),
      word('serviette', 'f', 'la serviette', ette),
      word('recette', 'f', 'la recette', ette),
      word('trompette', 'f', 'la trompette', ette),
      word('casquette', 'f', 'la casquette', ette),
      word('raquette', 'f', 'la raquette', ette),
    ],
  },
  {
    id: 'age',
    title: '-age',
    rule: 'Words ending in -age are masculine.',
    example: 'le fromage',
    starRule: 'perfect',
    cards: [
      word('fromage', 'm', 'le fromage', age),
      word('voyage', 'm', 'le voyage', age),
      word('village', 'm', 'le village', age),
      word('message', 'm', 'le message', age),
      word('courage', 'm', 'le courage', age),
      word('paysage', 'm', 'le paysage', age),
      word('nuage', 'm', 'le nuage', age),
      word('garage', 'm', 'le garage', age),
    ],
  },
  {
    id: 'mix',
    title: 'Mixed',
    rule: 'The endings you just learned, shuffled together.',
    example: 'la nation',
    starRule: 'oneMiss',
    cards: [
      word('nation', 'f', 'la nation', tion),
      word('fromage', 'm', 'le fromage', age),
      word('baguette', 'f', 'la baguette', ette),
      word('voyage', 'm', 'le voyage', age),
      word('télévision', 'f', 'la télévision', tion),
      word('recette', 'f', 'la recette', ette),
      word('courage', 'm', 'le courage', age),
      word('serviette', 'f', 'la serviette', ette),
    ],
  },
  {
    id: 'exceptions',
    title: 'Exceptions',
    rule: 'A few common words break the ending rule.',
    example: 'la plage',
    starRule: 'oneMiss',
    cards: [
      word('plage', 'f', 'la plage', ageBreak),
      word('page', 'f', 'la page', ageBreak),
      word('cage', 'f', 'la cage', ageBreak),
      word('image', 'f', "l’image", 'Image is one of the feminine -age words. Before a vowel: l’image.'),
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
    title: 'Time',
    rule: 'Time words you already meet in class. No ending will save you.',
    example: 'le jour',
    starRule: 'oneMiss',
    cards: [
      word('temps', 'm', 'le temps', noEnding),
      word('fois', 'f', 'la fois', noEnding),
      word('jour', 'm', 'le jour', noEnding),
      word('nuit', 'f', 'la nuit', noEnding),
      word('matin', 'm', 'le matin', noEnding),
      word('semaine', 'f', 'la semaine', noEnding),
      word('année', 'f', "l’année", 'Année is feminine. Before a vowel: l’année.'),
      word('heure', 'f', "l’heure", 'Heure is feminine. The h is silent: l’heure.'),
    ],
  },
  {
    id: 'life',
    title: 'Life',
    rule: 'People and everyday things. Say the article with the noun.',
    example: 'la vie',
    starRule: 'oneMiss',
    cards: [
      word('vie', 'f', 'la vie', noEnding),
      word('monde', 'm', 'le monde', noEnding),
      word('homme', 'm', "l’homme", 'Homme is masculine. The h is silent: l’homme.'),
      word('femme', 'f', 'la femme', noEnding),
      word('personne', 'f', 'la personne', 'Personne is always feminine, even when you mean a man.'),
      word('travail', 'm', 'le travail', noEnding),
      word('école', 'f', "l’école", 'École is feminine. Before a vowel: l’école.'),
      word('chose', 'f', 'la chose', noEnding),
    ],
  },
  {
    id: 'home',
    title: 'Home',
    rule: 'The room around you.',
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
    title: 'Town',
    rule: 'Out in town. Same idea: the chunk, not the bare noun.',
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
  word(noun, gender, reveal, hint, { kicker: 'Which article?', prompt })

const sentences: Level[] = [
  {
    id: 'at-home',
    title: 'At home',
    rule: 'Swipe the gender. The card shows the phrase you are building.',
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
    title: 'Outside',
    rule: 'Same swipe, now that you are out of the house.',
    example: 'le train est rapide',
    starRule: 'oneMiss',
    cards: [
      sentence('gare', 'f', 'la gare est proche', '___ gare est proche'),
      sentence('train', 'm', 'le train est rapide', '___ train est rapide'),
      sentence('voiture', 'f', 'la voiture est rouge', '___ voiture est rouge'),
      sentence('parc', 'm', 'le parc est grand', '___ parc est grand'),
      sentence('rue', 'f', 'la rue est longue', '___ rue est longue'),
      sentence('magasin', 'm', 'le magasin est ouvert', '___ magasin est ouvert'),
      sentence('école', 'f', "l’école est grande", '___ école est grande', 'École is feminine. Before a vowel, la becomes l’.'),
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
) => word(noun, gender, reveal, hint, { kicker: 'Make it agree', prompt })

const agreement: Level[] = [
  {
    id: 'adjectives',
    title: 'Adjectives',
    rule: 'You already know the gender. The adjective has to follow it.',
    example: 'la maison est grande',
    starRule: 'oneMiss',
    cards: [
      agree('maison', 'f', 'la maison est grande', 'grand or grande?', 'Maison is feminine, so grand becomes grande.'),
      agree('jardin', 'm', 'le jardin est grand', 'grand or grande?', 'Jardin is masculine, so the adjective stays grand.'),
      agree('chat', 'm', 'le chat est petit', 'petit or petite?', 'Chat is masculine, so the adjective stays petit.'),
      agree('fleur', 'f', 'la fleur est petite', 'petit or petite?', 'Fleur is feminine, so petit becomes petite.'),
      agree('jour', 'm', 'le jour est beau', 'beau or belle?', 'Jour is masculine: beau. The feminine form is belle.'),
      agree('nuit', 'f', 'la nuit est belle', 'beau or belle?', 'Nuit is feminine: belle.'),
      agree('gâteau', 'm', 'le gâteau est bon', 'bon or bonne?', 'Gâteau is masculine, so the adjective stays bon.'),
      agree('soupe', 'f', 'la soupe est bonne', 'bon or bonne?', 'Soupe is feminine, so bon becomes bonne.'),
    ],
  },
]

export const worlds: World[] = [
  {
    id: 'endings',
    title: 'Endings',
    subtitle: 'Trust the pattern',
    accent: '#1496A6',
    onAccent: '#FFFFFF',
    levels: endings,
  },
  {
    id: 'everyday',
    title: 'Everyday',
    subtitle: 'Words from class',
    accent: '#E23B6C',
    onAccent: '#FFFFFF',
    levels: everyday,
  },
  {
    id: 'sentences',
    title: 'Sentences',
    subtitle: 'Gender in a phrase',
    accent: '#5B45C6',
    onAccent: '#FFFFFF',
    levels: sentences,
  },
  {
    id: 'agreement',
    title: 'Agreement',
    subtitle: 'The adjective follows',
    accent: '#F5B400',
    onAccent: '#3D2C24',
    levels: agreement,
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
