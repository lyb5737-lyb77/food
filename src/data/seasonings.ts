import type { SeasoningDef } from '../types'

export const DEFAULT_SEASONINGS: SeasoningDef[] = [
  // 짠맛 (salty)
  { id: 'sea_salt',      name: '소금',        emoji: '🧂', category: 'salty', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_soysauce',  name: '간장',        emoji: '🫙', category: 'salty', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_darksoy',   name: '진간장',      emoji: '🫙', category: 'salty', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_lightsoy',  name: '국간장',      emoji: '🫙', category: 'salty', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_fishsauce', name: '액젓',        emoji: '🐟', category: 'salty', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_anchosauce',name: '멸치액젓',    emoji: '🐟', category: 'salty', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_shrimpsalt',name: '새우젓',      emoji: '🦐', category: 'salty', defaultUnit: 'g',   isCustom: false },

  // 단맛 (sweet)
  { id: 'sea_sugar',     name: '설탕',        emoji: '🍬', category: 'sweet', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_syrup',     name: '물엿',        emoji: '🍯', category: 'sweet', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_oligo',     name: '올리고당',    emoji: '🍯', category: 'sweet', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_honey',     name: '꿀',          emoji: '🍯', category: 'sweet', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_maesil',    name: '매실청',      emoji: '🟢', category: 'sweet', defaultUnit: 'ml',  isCustom: false },

  // 신맛 (sour)
  { id: 'sea_vinegar',   name: '식초',        emoji: '🍶', category: 'sour',  defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_lemon',     name: '레몬즙',      emoji: '🍋', category: 'sour',  defaultUnit: 'ml',  isCustom: false },

  // 매운맛 (spicy)
  { id: 'sea_chili',     name: '고춧가루',    emoji: '🌶️', category: 'spicy', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_gochujang', name: '고추장',      emoji: '🌶️', category: 'spicy', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_pepper',    name: '후춧가루',    emoji: '⬛', category: 'spicy', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_hotchili',  name: '청양고추가루',emoji: '🌶️', category: 'spicy', defaultUnit: 'g',   isCustom: false },

  // 감칠맛 (umami)
  { id: 'sea_msg',       name: '미원',        emoji: '✨', category: 'umami', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_dashida',   name: '다시다',      emoji: '✨', category: 'umami', defaultUnit: 'g',   isCustom: false },
  { id: 'sea_tuna',      name: '참치액',      emoji: '🐟', category: 'umami', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_katsuobushi',name:'가쓰오부시액', emoji: '🐠', category: 'umami', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_oyster',    name: '굴소스',      emoji: '🦪', category: 'umami', defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_doenjang',  name: '된장',        emoji: '🟫', category: 'umami', defaultUnit: 'g',   isCustom: false },

  // 기름 (oil)
  { id: 'sea_oil',       name: '식용유',      emoji: '🛢️', category: 'oil',   defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_sesame',    name: '참기름',      emoji: '🫙', category: 'oil',   defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_perilla',   name: '들기름',      emoji: '🫙', category: 'oil',   defaultUnit: 'ml',  isCustom: false },
  { id: 'sea_olive',     name: '올리브유',    emoji: '🫒', category: 'oil',   defaultUnit: 'ml',  isCustom: false },

  // 기타 (etc)
  { id: 'sea_mincedgarlic',name:'다진마늘',   emoji: '🧄', category: 'etc',   defaultUnit: 'g',   isCustom: false },
  { id: 'sea_sesameseed', name: '통깨',       emoji: '⚪', category: 'etc',   defaultUnit: 'g',   isCustom: false },
]

export const SEASONING_CATEGORY_LABEL: Record<string, string> = {
  salty: '짠맛',
  sweet: '단맛',
  sour:  '신맛',
  spicy: '매운맛',
  umami: '감칠맛',
  oil:   '기름',
  etc:   '기타',
}

export const SEASONING_ML_PRESETS = [0.5, 1.25, 2.5, 5, 15] as const

export const ML_PRESET_LABELS: Record<number, string> = {
  0.5:  '0.5ml',
  1.25: '1.25ml',
  2.5:  '2.5ml',
  5:    '1티스푼(5ml)',
  15:   '1테이블스푼(15ml)',
}
