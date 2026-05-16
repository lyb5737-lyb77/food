import type { IngredientDef } from '../types'

export const DEFAULT_INGREDIENTS: IngredientDef[] = [
  // 육류 (meat)
  { id: 'ing_pork',         name: '돼지고기',    emoji: '🥩', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_beef',         name: '소고기',      emoji: '🥩', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_chicken',      name: '닭고기',      emoji: '🍗', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_chicken_leg',  name: '닭다리',      emoji: '🍗', category: 'meat',      defaultUnit: 'ea', isCustom: false },
  { id: 'ing_duck',         name: '오리고기',    emoji: '🦆', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_bacon',        name: '베이컨',      emoji: '🥓', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_ham',          name: '햄',          emoji: '🍖', category: 'meat',      defaultUnit: 'g',  isCustom: false },
  { id: 'ing_sausage',      name: '소시지',      emoji: '🌭', category: 'meat',      defaultUnit: 'ea', isCustom: false },
  { id: 'ing_minced',       name: '다짐육',      emoji: '🥩', category: 'meat',      defaultUnit: 'g',  isCustom: false },

  // 채소 (vegetable)
  { id: 'ing_onion',        name: '양파',        emoji: '🧅', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_greenonion',   name: '대파',        emoji: '🌿', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_chive',        name: '쪽파',        emoji: '🌿', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_garlic',       name: '마늘',        emoji: '🧄', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_ginger',       name: '생강',        emoji: '🫚', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_carrot',       name: '당근',        emoji: '🥕', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_potato',       name: '감자',        emoji: '🥔', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_sweetpotato',  name: '고구마',      emoji: '🍠', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_zucchini',     name: '애호박',      emoji: '🥒', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_eggplant',     name: '가지',        emoji: '🍆', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_cucumber',     name: '오이',        emoji: '🥒', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_cabbage',      name: '양배추',      emoji: '🥬', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_baechu',       name: '배추',        emoji: '🥬', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_radish',       name: '무',          emoji: '🫒', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_beansprout',   name: '콩나물',      emoji: '🌱', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_spinach',      name: '시금치',      emoji: '🌿', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_leek',         name: '부추',        emoji: '🌿', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_perilla',      name: '깻잎',        emoji: '🌿', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_hotpepper',    name: '청양고추',    emoji: '🌶️', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_greenpepper',  name: '풋고추',      emoji: '🫑', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_broccoli',     name: '브로콜리',    emoji: '🥦', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_mushroom',     name: '버섯',        emoji: '🍄', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_enoki',        name: '팽이버섯',    emoji: '🍄', category: 'vegetable', defaultUnit: 'g',  isCustom: false },
  { id: 'ing_shiitake',     name: '표고버섯',    emoji: '🍄', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_tomato',       name: '토마토',      emoji: '🍅', category: 'vegetable', defaultUnit: 'ea', isCustom: false },
  { id: 'ing_paprika',      name: '파프리카',    emoji: '🫑', category: 'vegetable', defaultUnit: 'ea', isCustom: false },

  // 해산물 (seafood)
  { id: 'ing_anchovy',      name: '멸치',        emoji: '🐟', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_shrimp',       name: '새우',        emoji: '🦐', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_squid',        name: '오징어',      emoji: '🦑', category: 'seafood',   defaultUnit: 'ea', isCustom: false },
  { id: 'ing_nakji',        name: '낙지',        emoji: '🐙', category: 'seafood',   defaultUnit: 'ea', isCustom: false },
  { id: 'ing_clam',         name: '조개',        emoji: '🦪', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_bajil',        name: '바지락',      emoji: '🦪', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_mussel',       name: '홍합',        emoji: '🦪', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_oyster',       name: '굴',          emoji: '🦪', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_pollack',      name: '명태',        emoji: '🐟', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_mackerel',     name: '고등어',      emoji: '🐟', category: 'seafood',   defaultUnit: 'ea', isCustom: false },
  { id: 'ing_seaweed',      name: '김',          emoji: '🟫', category: 'seafood',   defaultUnit: 'ea', isCustom: false },
  { id: 'ing_miyeok',       name: '미역',        emoji: '🌊', category: 'seafood',   defaultUnit: 'g',  isCustom: false },
  { id: 'ing_dashima',      name: '다시마',      emoji: '🌊', category: 'seafood',   defaultUnit: 'g',  isCustom: false },

  // 곡물/면 (grain)
  { id: 'ing_rice',         name: '쌀',          emoji: '🌾', category: 'grain',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_cooked_rice',  name: '밥',          emoji: '🍚', category: 'grain',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_somyeon',      name: '소면',        emoji: '🍜', category: 'grain',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_kalguksu',     name: '칼국수면',    emoji: '🍜', category: 'grain',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_ramen',        name: '라면사리',    emoji: '🍜', category: 'grain',     defaultUnit: 'ea', isCustom: false },
  { id: 'ing_tteok',        name: '떡',          emoji: '🍡', category: 'grain',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_mandu',        name: '만두',        emoji: '🥟', category: 'grain',     defaultUnit: 'ea', isCustom: false },
  { id: 'ing_bread',        name: '식빵',        emoji: '🍞', category: 'grain',     defaultUnit: 'ea', isCustom: false },

  // 유제품 (dairy)
  { id: 'ing_egg',          name: '계란',        emoji: '🥚', category: 'dairy',     defaultUnit: 'ea', isCustom: false },
  { id: 'ing_milk',         name: '우유',        emoji: '🥛', category: 'dairy',     defaultUnit: 'ml', isCustom: false },
  { id: 'ing_cheese',       name: '치즈',        emoji: '🧀', category: 'dairy',     defaultUnit: 'ea', isCustom: false },
  { id: 'ing_butter',       name: '버터',        emoji: '🧈', category: 'dairy',     defaultUnit: 'g',  isCustom: false },
  { id: 'ing_cream',        name: '생크림',      emoji: '🥛', category: 'dairy',     defaultUnit: 'ml', isCustom: false },

  // 기타 (etc)
  { id: 'ing_tofu',         name: '두부',        emoji: '⬜', category: 'etc',       defaultUnit: 'g',  isCustom: false },
  { id: 'ing_fishcake',     name: '어묵',        emoji: '🟧', category: 'etc',       defaultUnit: 'g',  isCustom: false },
  { id: 'ing_kimchi',       name: '김치',        emoji: '🥬', category: 'etc',       defaultUnit: 'g',  isCustom: false },
  { id: 'ing_bean',         name: '콩',          emoji: '🫘', category: 'etc',       defaultUnit: 'g',  isCustom: false },
]

export const INGREDIENT_CATEGORY_LABEL: Record<string, string> = {
  meat:      '육류',
  vegetable: '채소',
  seafood:   '해산물',
  grain:     '곡물/면',
  dairy:     '유제품',
  etc:       '기타',
}
