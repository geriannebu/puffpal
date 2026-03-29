export type AnimalType = 'cat' | 'dog' | 'rabbit' | 'giraffe' | 'capybara'
export type EarVariant = 'classic' | 'folded' | 'fluffy'
export type Expression = 'happy' | 'focused' | 'sleepy' | 'excited' | 'cozy'
export type Accessory = 'bow' | 'scarf' | 'glasses' | 'tiny_backpack' | 'flower_crown' | null

export interface AvatarConfig {
  id?: string
  name: string
  animalType: AnimalType
  bodyColor: string
  earVariant: EarVariant
  expression: Expression
  accessory: Accessory
}

export const BODY_COLORS = [
  { label: 'Cream', value: '#F5E6D3' },
  { label: 'Peach', value: '#FFCBA4' },
  { label: 'Lavender', value: '#C8B4E8' },
  { label: 'Mint', value: '#B4E8C8' },
  { label: 'Sky', value: '#B4D4E8' },
  { label: 'Rose', value: '#E8B4C8' },
  { label: 'Honey', value: '#E8D4B4' },
  { label: 'Silver', value: '#D4D4E8' },
  { label: 'Caramel', value: '#C8A87E' },
  { label: 'Snow', value: '#F5F5F5' },
]

export const ANIMAL_LABELS: Record<AnimalType, string> = {
  cat: 'Cat',
  dog: 'Dog',
  rabbit: 'Rabbit',
  giraffe: 'Giraffe',
  capybara: 'Capybara',
}

export const ACCESSORY_LABELS: Record<string, string> = {
  bow: 'Bow',
  scarf: 'Scarf',
  glasses: 'Glasses',
  tiny_backpack: 'Tiny Backpack',
  flower_crown: 'Flower Crown',
}

export const EXPRESSION_LABELS: Record<Expression, string> = {
  happy: 'Happy',
  focused: 'Focused',
  sleepy: 'Sleepy',
  excited: 'Excited',
  cozy: 'Cozy',
}

export const EAR_VARIANT_LABELS: Record<EarVariant, string> = {
  classic: 'Classic',
  folded: 'Folded',
  fluffy: 'Fluffy',
}
