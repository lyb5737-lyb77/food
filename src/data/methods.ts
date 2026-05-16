import type { CookMethod } from '../types'

export interface MethodMeta {
  id: CookMethod
  label: string
  emoji: string
  usesWater: boolean
  usesTimer: boolean
  description: string
}

export const METHOD_META: Record<CookMethod, MethodMeta> = {
  boil:     { id: 'boil',     label: '끓이기',  emoji: '🔥', usesWater: true,  usesTimer: true,  description: '냄비에 물을 붓고 끓이기' },
  steam:    { id: 'steam',    label: '찌기',    emoji: '♨️', usesWater: true,  usesTimer: true,  description: '찜기로 수증기로 익히기' },
  simmer:   { id: 'simmer',   label: '삶기',    emoji: '💧', usesWater: true,  usesTimer: true,  description: '물에 넣고 삶기' },
  stirfry:  { id: 'stirfry',  label: '볶기',    emoji: '🍳', usesWater: false, usesTimer: false, description: '팬에 기름두르고 볶기' },
  deepfry:  { id: 'deepfry',  label: '튀기기',  emoji: '🛢️', usesWater: false, usesTimer: true,  description: '기름에 튀기기' },
  grill:    { id: 'grill',    label: '굽기',    emoji: '🔆', usesWater: false, usesTimer: true,  description: '직화 또는 팬에 굽기' },
  mix:      { id: 'mix',      label: '무치기',  emoji: '🥗', usesWater: false, usesTimer: false, description: '양념에 버무리기' },
  marinate: { id: 'marinate', label: '재우기',  emoji: '⏱️', usesWater: false, usesTimer: true,  description: '양념에 재워두기' },
}

export const METHOD_LIST = Object.values(METHOD_META)
