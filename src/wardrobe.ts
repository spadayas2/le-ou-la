import type { Slot } from './types'

export const CHEST_EVERY = 7
export const CHEST_AT = Array.from({ length: 17 }, (_, index) => CHEST_EVERY * (index + 1))

export type Place = 'eyes' | 'lip' | 'cheek'

export type Item = {
  id: string
  slot: Slot
  name: string
  origin?: 'Québec' | 'France'
  place?: Place
}

export const slots: { id: Slot; label: string }[] = [
  { id: 'tete', label: 'Tête' },
  { id: 'visage', label: 'Visage' },
  { id: 'cou', label: 'Cou' },
  { id: 'cote', label: 'À côté' },
]

export const animals = [
  { id: 'cat', name: 'Chat' },
  { id: 'rabbit', name: 'Lapin' },
  { id: 'fox', name: 'Renard' },
  { id: 'bear', name: 'Ours' },
  { id: 'bird', name: 'Oiseau' },
]

export const items: Item[] = [
  { id: 'tuque', slot: 'tete', name: 'Tuque', origin: 'Québec' },
  { id: 'beret', slot: 'tete', name: 'Béret', origin: 'France' },
  { id: 'toque', slot: 'tete', name: 'Toque de chef', origin: 'France' },
  { id: 'galette', slot: 'tete', name: 'Couronne de la galette', origin: 'France' },
  { id: 'mousquetaire', slot: 'tete', name: 'Chapeau de mousquetaire', origin: 'France' },
  { id: 'hockey', slot: 'tete', name: 'Casque de hockey', origin: 'Québec' },
  { id: 'erable', slot: 'tete', name: 'Feuille d’érable', origin: 'Québec' },
  { id: 'tour', slot: 'tete', name: 'Casquette du Tour', origin: 'France' },
  { id: 'lavande', slot: 'tete', name: 'Couronne de lavande', origin: 'France' },
  { id: 'trappeur', slot: 'tete', name: 'Chapeau de trappeur', origin: 'Québec' },
  { id: 'hautdeforme', slot: 'tete', name: 'Haut-de-forme' },

  { id: 'moustache', slot: 'visage', name: 'Moustache', origin: 'France', place: 'lip' },
  { id: 'rondes', slot: 'visage', name: 'Lunettes rondes', place: 'eyes' },
  { id: 'soleil', slot: 'visage', name: 'Lunettes de soleil', place: 'eyes' },
  { id: 'monocle', slot: 'visage', name: 'Monocle', place: 'eyes' },
  { id: 'ski', slot: 'visage', name: 'Lunettes de ski', origin: 'Québec', place: 'eyes' },
  { id: 'fleurdelis', slot: 'visage', name: 'Fleur de lys', origin: 'Québec', place: 'cheek' },
  { id: 'nezclown', slot: 'visage', name: 'Nez rouge', place: 'eyes' },
  { id: 'masque', slot: 'visage', name: 'Masque de carnaval', origin: 'France', place: 'eyes' },

  { id: 'tricolore', slot: 'cou', name: 'Écharpe tricolore', origin: 'France' },
  { id: 'ceinture', slot: 'cou', name: 'Ceinture fléchée', origin: 'Québec' },
  { id: 'foulard', slot: 'cou', name: 'Foulard rouge', origin: 'France' },
  { id: 'papillon', slot: 'cou', name: 'Nœud papillon' },
  { id: 'fleurdelisee', slot: 'cou', name: 'Écharpe fleurdelisée', origin: 'Québec' },
  { id: 'medaille', slot: 'cou', name: 'Médaille d’or' },
  { id: 'cravate', slot: 'cou', name: 'Cravate rouge' },

  { id: 'baguette', slot: 'cote', name: 'Baguette', origin: 'France' },
  { id: 'croissant', slot: 'cote', name: 'Croissant', origin: 'France' },
  { id: 'poutine', slot: 'cote', name: 'Poutine', origin: 'Québec' },
  { id: 'sirop', slot: 'cote', name: 'Sirop d’érable', origin: 'Québec' },
  { id: 'eiffel', slot: 'cote', name: 'Tour Eiffel', origin: 'France' },
  { id: 'drapeau', slot: 'cote', name: 'Drapeau du Québec', origin: 'Québec' },
  { id: 'bagel', slot: 'cote', name: 'Bagel de Montréal', origin: 'Québec' },
  { id: 'cafe', slot: 'cote', name: 'Café au lait', origin: 'France' },
  { id: 'fromage', slot: 'cote', name: 'Fromage', origin: 'France' },
  { id: 'baton', slot: 'cote', name: 'Bâton de hockey', origin: 'Québec' },
]

export function itemById(id: string): Item | undefined {
  return items.find((item) => item.id === id)
}

function shuffled<T>(list: T[], random: () => number): T[] {
  const copy = [...list]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

export function drawOffer(owned: string[], random: () => number = Math.random): string[] {
  const bag = shuffled(items.filter((item) => !owned.includes(item.id)), random)
  const picked: Item[] = []
  for (const item of bag) {
    if (picked.length < 3 && !picked.some((other) => other.slot === item.slot)) picked.push(item)
  }
  for (const item of bag) {
    if (picked.length < 3 && !picked.includes(item)) picked.push(item)
  }
  return picked.map((item) => item.id)
}
