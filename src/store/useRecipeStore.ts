import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Recipe, ID, SortKey } from '../types'

interface RecipeState {
  recipes: Recipe[]
  add(r: Recipe): void
  update(id: ID, patch: Partial<Recipe>): void
  remove(id: ID): void
  getById(id: ID): Recipe | undefined
  search(q: string, filter?: string[], sort?: SortKey): Recipe[]
}

export const useRecipeStore = create<RecipeState>()(
  persist(
    (set, get) => ({
      recipes: [],
      add: (r) => set((s) => ({ recipes: [r, ...s.recipes] })),
      update: (id, patch) =>
        set((s) => ({
          recipes: s.recipes.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
      remove: (id) =>
        set((s) => ({ recipes: s.recipes.filter((r) => r.id !== id) })),
      getById: (id) => get().recipes.find((r) => r.id === id),
      search: (q, filter, sort = 'newest') => {
        let list = get().recipes
        if (q) {
          const lq = q.toLowerCase()
          list = list.filter((r) => r.title.toLowerCase().includes(lq))
        }
        if (filter && filter.length > 0) {
          list = list.filter((r) =>
            r.steps.some((s) => filter.includes(s.method))
          )
        }
        if (sort === 'newest')      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        if (sort === 'satisfaction') return [...list].sort((a, b) => b.satisfaction - a.satisfaction)
        if (sort === 'name')         return [...list].sort((a, b) => a.title.localeCompare(b.title, 'ko'))
        return list
      },
    }),
    { name: 'cooklog:recipes' }
  )
)
