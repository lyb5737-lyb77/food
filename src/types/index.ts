export type ID = string
export type ISODate = string

export type IngredientCategory = 'meat' | 'vegetable' | 'seafood' | 'grain' | 'dairy' | 'etc'
export type SeasoningCategory  = 'salty' | 'sweet' | 'sour' | 'spicy' | 'umami' | 'oil' | 'etc'

export type CookMethod =
  | 'boil'      // 끓이기
  | 'steam'     // 찌기
  | 'simmer'    // 삶기
  | 'stirfry'   // 볶기
  | 'deepfry'   // 튀기기
  | 'grill'     // 굽기
  | 'mix'       // 무치기
  | 'marinate'  // 재우기

export type IngredientUnit = 'g' | 'ea' | 'ml'
export type SeasoningUnit  = 'ml' | 'g' | 'tsp' | 'tbsp' | 'pinch'

export const SEASONING_ML_PRESETS = [0.5, 1.25, 2.5, 5, 15] as const
export type SeasoningMlPreset = typeof SEASONING_ML_PRESETS[number]

export interface IngredientDef {
  id: ID
  name: string
  emoji: string
  category: IngredientCategory
  defaultUnit: IngredientUnit
  isCustom: boolean
}

export interface SeasoningDef {
  id: ID
  name: string
  emoji: string
  category: SeasoningCategory
  defaultUnit: SeasoningUnit
  isCustom: boolean
}

export interface AddedItem {
  id: ID
  refId: ID
  kind: 'ingredient' | 'seasoning'
  name: string
  emoji: string
  amount: number
  unit: IngredientUnit | SeasoningUnit
  atSecond: number
}

export interface CookStep {
  id: ID
  order: number
  method: CookMethod
  waterMl?: number
  plannedDurationSec: number
  actualDurationSec: number
  extendedSec: number
  addedItems: AddedItem[]
  note?: string
  startedAt?: ISODate
  endedAt?: ISODate
}

export interface RecipeItemRef {
  refId: ID
  name: string
  emoji: string
  kind: 'ingredient' | 'seasoning'
  prepMethod?: string
}

export interface GuideTimingEvent {
  atSecond: number
  label: string
  emoji: string
}

export interface GuideStep {
  id: ID
  order: number
  method: CookMethod
  title: string
  instruction: string
  initialItems: AddedItem[]
  timingEvents: GuideTimingEvent[]
  timerSec: number
  waterMl?: number
}

export interface Recipe {
  id: ID
  title: string
  emoji: string
  ingredients: RecipeItemRef[]
  seasonings: RecipeItemRef[]
  steps: CookStep[]
  satisfaction: number
  comment?: string
  totalDurationSec: number
  guide: GuideStep[]
  createdAt: ISODate
  updatedAt: ISODate
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'

export interface TimerInstance {
  id: ID
  label: string
  durationSec: number
  remainingSec: number
  status: TimerStatus
  startedAtEpoch?: number
  ownerStepId?: ID
  contextEvents: GuideTimingEvent[]
  firedEventSeconds: number[]
}

export type MakerPhase =
  | 'title'
  | 'ingredients'
  | 'seasonings'
  | 'method-select'
  | 'cooking'
  | 'satisfaction'
  | 'done'

export interface MakerDraft {
  recipeId: ID
  title: string
  emoji: string
  ingredients: RecipeItemRef[]
  seasonings: RecipeItemRef[]
  steps: CookStep[]
  currentStepDraft?: Partial<CookStep>
  satisfaction: number
  comment: string
  createdAt: ISODate
}

export type FontScale = 'normal' | 'large' | 'xlarge'

export interface AppSettings {
  fontScale: FontScale
  soundEnabled: boolean
  soundId: 'bell' | 'ding' | 'cuckoo'
  vibrationEnabled: boolean
}

export interface PersistedState {
  schemaVersion: number
  recipes: Recipe[]
  customIngredients: IngredientDef[]
  customSeasonings: SeasoningDef[]
  settings: AppSettings
  makerDraft: MakerDraft | null
}

export type SortKey = 'newest' | 'satisfaction' | 'name'
