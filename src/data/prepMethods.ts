import type { IngredientCategory } from '../types'

// 카테고리별 기본 준비방법
export const PREP_METHODS_BY_CATEGORY: Record<IngredientCategory, string[]> = {
  meat:      ['얇게 썰기', '굵게 썰기', '깍둑썰기', '채썰기', '다지기', '저미기', '통째로'],
  vegetable: ['얇게 썰기', '굵게 썰기', '채썰기', '다지기', '갈기', '어슷썰기', '반달썰기', '큼직하게', '통째로'],
  seafood:   ['통째로', '손질 후', '얇게 썰기', '다지기', '저미기'],
  grain:     ['그대로', '씻기', '불리기', '삶기'],
  dairy:     ['그대로', '썰기', '강판에 갈기', '녹이기'],
  etc:       ['그대로', '썰기', '다지기', '갈기'],
}

// 재료 ID별 세부 오버라이드
export const PREP_METHODS_BY_ID: Record<string, string[]> = {
  ing_pork:        ['얇게 썰기', '굵게 썰기', '깍둑썰기', '채썰기', '다지기', '통째로'],
  ing_beef:        ['얇게 썰기', '굵게 썰기', '깍둑썰기', '채썰기', '다지기', '통째로'],
  ing_chicken:     ['통째로', '굵게 썰기', '뼈 발라내기', '다지기'],
  ing_chicken_leg: ['통째로', '칼집 내기', '뼈 발라내기'],
  ing_duck:        ['얇게 썰기', '굵게 썰기', '통째로'],
  ing_minced:      ['그대로 (다짐육)'],
  ing_onion:       ['얇게 썰기', '굵게 썰기', '채썰기', '반달썰기', '다지기', '갈기'],
  ing_greenonion:  ['어슷썰기', '송송 썰기', '큼직하게'],
  ing_chive:       ['송송 썰기', '큼직하게', '채썰기'],
  ing_garlic:      ['다지기', '편 썰기', '갈기', '으깨기', '통째로'],
  ing_ginger:      ['다지기', '편 썰기', '강판에 갈기'],
  ing_potato:      ['얇게 썰기', '굵게 썰기', '깍둑썰기', '채썰기', '으깨기'],
  ing_sweetpotato: ['얇게 썰기', '굵게 썰기', '깍둑썰기', '으깨기'],
  ing_carrot:      ['얇게 썰기', '굵게 썰기', '채썰기', '어슷썰기', '반달썰기', '깍둑썰기'],
  ing_radish:      ['얇게 썰기', '굵게 썰기', '깍둑썰기', '채썰기', '강판에 갈기'],
  ing_zucchini:    ['반달썰기', '얇게 썰기', '채썰기', '깍둑썰기'],
  ing_eggplant:    ['어슷썰기', '반달썰기', '굵게 썰기'],
  ing_mushroom:    ['얇게 썰기', '굵게 썰기', '찢기', '통째로'],
  ing_kimchi:      ['썰기', '통째로', '다지기'],
  ing_tofu:        ['깍둑썰기', '굵게 썰기', '으깨기', '통째로'],
  ing_egg:         ['풀기 (계란물)', '통째로 (삶기)', '스크램블'],
  ing_cabbage:     ['채썰기', '굵게 썰기', '뜯기'],
  ing_spinach:     ['손질 후 그대로', '큼직하게 썰기'],
  ing_rice:        ['씻기', '불리기', '그대로'],
}

export const getPrepMethods = (ingredientId: string, category: IngredientCategory): string[] =>
  PREP_METHODS_BY_ID[ingredientId] ?? PREP_METHODS_BY_CATEGORY[category] ?? []
