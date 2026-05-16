import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MakerDraft, MakerPhase, CookStep, CookMethod, AddedItem, IngredientDef, SeasoningDef } from '../types'
import { uuid } from '../lib/id'
import { now } from '../lib/time'
import { buildRecipe } from '../lib/recipeTransform'
import { useRecipeStore } from './useRecipeStore'

interface MakerState {
  phase: MakerPhase
  draft: MakerDraft | null
  startNew(): void
  resumeDraft(): void
  setTitle(t: string): void
  toggleIngredient(def: IngredientDef): void
  toggleSeasoning(def: SeasoningDef): void
  goPhase(p: MakerPhase): void
  setPrepMethod(refId: string, method: string): void
  beginStep(method: CookMethod): void
  setStepConfig(cfg: Partial<CookStep>): void
  addItemToStep(item: AddedItem): void
  commitStep(actualSec: number): void
  setSatisfaction(n: number, comment?: string): void
  finishAndSave(): void
  discard(): void
}

const makeDraft = (): MakerDraft => ({
  recipeId: uuid(),
  title: '',
  emoji: '🍳',
  ingredients: [],
  seasonings: [],
  steps: [],
  satisfaction: 5,
  comment: '',
  createdAt: now(),
})

export const useMakerStore = create<MakerState>()(
  persist(
    (set, get) => ({
      phase: 'title',
      draft: null,

      startNew: () => set({ phase: 'title', draft: makeDraft() }),

      resumeDraft: () => set((s) => ({ phase: s.draft ? s.phase : 'title' })),

      setTitle: (title) =>
        set((s) => ({ draft: s.draft ? { ...s.draft, title } : s.draft })),

      toggleIngredient: (def) =>
        set((s) => {
          if (!s.draft) return s
          const exists = s.draft.ingredients.find((i) => i.refId === def.id)
          const ingredients = exists
            ? s.draft.ingredients.filter((i) => i.refId !== def.id)
            : [...s.draft.ingredients, { refId: def.id, name: def.name, emoji: def.emoji, kind: 'ingredient' as const }]
          return { draft: { ...s.draft, ingredients } }
        }),

      toggleSeasoning: (def) =>
        set((s) => {
          if (!s.draft) return s
          const exists = s.draft.seasonings.find((i) => i.refId === def.id)
          const seasonings = exists
            ? s.draft.seasonings.filter((i) => i.refId !== def.id)
            : [...s.draft.seasonings, { refId: def.id, name: def.name, emoji: def.emoji, kind: 'seasoning' as const }]
          return { draft: { ...s.draft, seasonings } }
        }),

      goPhase: (phase) => set({ phase }),

      setPrepMethod: (refId, method) =>
        set((s) => {
          if (!s.draft) return s
          const ingredients = s.draft.ingredients.map((i) =>
            i.refId === refId ? { ...i, prepMethod: method || undefined } : i
          )
          return { draft: { ...s.draft, ingredients } }
        }),

      beginStep: (method) =>
        set((s) => ({
          draft: s.draft
            ? {
                ...s.draft,
                currentStepDraft: {
                  id: uuid(),
                  order: s.draft.steps.length + 1,
                  method,
                  plannedDurationSec: 0,
                  actualDurationSec: 0,
                  extendedSec: 0,
                  addedItems: [],
                },
              }
            : s.draft,
          phase: 'cooking',
        })),

      setStepConfig: (cfg) =>
        set((s) => ({
          draft: s.draft
            ? { ...s.draft, currentStepDraft: { ...s.draft.currentStepDraft, ...cfg } }
            : s.draft,
        })),

      addItemToStep: (item) =>
        set((s) => {
          if (!s.draft?.currentStepDraft) return s
          return {
            draft: {
              ...s.draft,
              currentStepDraft: {
                ...s.draft.currentStepDraft,
                addedItems: [...(s.draft.currentStepDraft.addedItems ?? []), item],
              },
            },
          }
        }),

      commitStep: (actualSec) =>
        set((s) => {
          if (!s.draft?.currentStepDraft) return s
          const step: CookStep = {
            id: s.draft.currentStepDraft.id ?? uuid(),
            order: s.draft.currentStepDraft.order ?? s.draft.steps.length + 1,
            method: s.draft.currentStepDraft.method!,
            waterMl: s.draft.currentStepDraft.waterMl,
            plannedDurationSec: s.draft.currentStepDraft.plannedDurationSec ?? 0,
            actualDurationSec: actualSec,
            extendedSec: s.draft.currentStepDraft.extendedSec ?? 0,
            addedItems: s.draft.currentStepDraft.addedItems ?? [],
          }
          return {
            draft: {
              ...s.draft,
              steps: [...s.draft.steps, step],
              currentStepDraft: undefined,
            },
            phase: 'method-select',
          }
        }),

      setSatisfaction: (satisfaction, comment) =>
        set((s) => ({
          draft: s.draft ? { ...s.draft, satisfaction, comment: comment ?? s.draft.comment } : s.draft,
        })),

      finishAndSave: () => {
        const { draft } = get()
        if (!draft) return
        const recipe = buildRecipe(draft)
        useRecipeStore.getState().add(recipe)
        set({ phase: 'done' })
      },

      discard: () => set({ phase: 'title', draft: null }),
    }),
    {
      name: 'cooklog:maker',
      partialize: (s) => ({ draft: s.draft, phase: s.phase }),
    }
  )
)
