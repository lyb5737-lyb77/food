import type { MakerDraft, Recipe, GuideStep, CookStep, GuideTimingEvent } from '../types'
import { uuid, } from './id'
import { now, formatAmount } from './time'
import { generateInstruction } from './instructionGen'
import { METHOD_META } from '../data/methods'

const EMOJI_BY_METHOD: Record<string, string> = {
  boil: '🔥', steam: '♨️', simmer: '💧', stirfry: '🍳',
  deepfry: '🛢️', grill: '🔆', mix: '🥗', marinate: '⏱️',
}

const pickEmoji = (draft: MakerDraft): string => {
  if (draft.steps.length > 0) return EMOJI_BY_METHOD[draft.steps[0].method] ?? '🍳'
  if (draft.ingredients.length > 0) return draft.ingredients[0].emoji
  return '🍳'
}

const stepToGuide = (step: CookStep): GuideStep => {
  const initialItems = step.addedItems.filter((i) => i.atSecond === 0)

  const timingEvents: GuideTimingEvent[] = step.addedItems
    .filter((i) => i.atSecond > 0)
    .sort((a, b) => a.atSecond - b.atSecond)
    .map((i) => ({
      atSecond: i.atSecond,
      emoji: i.emoji,
      label: `${i.name} ${formatAmount(i.amount, i.unit)} 넣기`,
    }))

  return {
    id: uuid(),
    order: step.order,
    method: step.method,
    title: METHOD_META[step.method]?.label ?? step.method,
    instruction: generateInstruction(step, initialItems),
    initialItems,
    timingEvents,
    timerSec: step.plannedDurationSec || step.actualDurationSec,
    waterMl: step.waterMl,
  }
}

export const buildRecipe = (draft: MakerDraft): Recipe => {
  const guide = draft.steps.map(stepToGuide)
  const totalDurationSec = draft.steps.reduce((acc, s) => acc + s.actualDurationSec, 0)

  return {
    id: draft.recipeId,
    title: draft.title || '이름 없는 레시피',
    emoji: pickEmoji(draft),
    ingredients: draft.ingredients,
    seasonings: draft.seasonings,
    steps: draft.steps,
    satisfaction: draft.satisfaction,
    comment: draft.comment || undefined,
    totalDurationSec,
    guide,
    createdAt: draft.createdAt,
    updatedAt: now(),
  }
}
