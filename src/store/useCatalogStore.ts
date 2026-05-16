import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_INGREDIENTS } from '../data/ingredients'
import { DEFAULT_SEASONINGS } from '../data/seasonings'
import type { IngredientDef, SeasoningDef } from '../types'
import { uuid } from '../lib/id'

interface CatalogState {
  customIngredients: IngredientDef[]
  customSeasonings: SeasoningDef[]
  allIngredients: IngredientDef[]
  allSeasonings: SeasoningDef[]
  addCustomIngredient(name: string, emoji: string, category: IngredientDef['category']): void
  addCustomSeasoning(name: string, emoji: string, category: SeasoningDef['category']): void
}

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      customIngredients: [],
      customSeasonings: [],
      allIngredients: [...DEFAULT_INGREDIENTS],
      allSeasonings: [...DEFAULT_SEASONINGS],
      addCustomIngredient: (name, emoji, category) =>
        set((s) => {
          const newItem: IngredientDef = { id: uuid(), name, emoji, category, defaultUnit: 'g', isCustom: true }
          const customIngredients = [...s.customIngredients, newItem]
          return { customIngredients, allIngredients: [...DEFAULT_INGREDIENTS, ...customIngredients] }
        }),
      addCustomSeasoning: (name, emoji, category) =>
        set((s) => {
          const newItem: SeasoningDef = { id: uuid(), name, emoji, category, defaultUnit: 'ml', isCustom: true }
          const customSeasonings = [...s.customSeasonings, newItem]
          return { customSeasonings, allSeasonings: [...DEFAULT_SEASONINGS, ...customSeasonings] }
        }),
    }),
    {
      name: 'cooklog:catalog',
      partialize: (s) => ({ customIngredients: s.customIngredients, customSeasonings: s.customSeasonings }),
      merge: (persisted, current) => {
        const p = persisted as { customIngredients?: IngredientDef[]; customSeasonings?: SeasoningDef[] } | null
        const customIngredients = p?.customIngredients ?? []
        const customSeasonings  = p?.customSeasonings  ?? []
        return {
          ...current,
          customIngredients,
          customSeasonings,
          allIngredients: [...DEFAULT_INGREDIENTS, ...customIngredients],
          allSeasonings:  [...DEFAULT_SEASONINGS,  ...customSeasonings],
        }
      },
    }
  )
)
