import { motion } from 'framer-motion'
import type { MakerPhase } from '../../types'

const STEPS: { phase: MakerPhase; label: string; emoji: string }[] = [
  { phase: 'title',         label: '제목',   emoji: '📝' },
  { phase: 'ingredients',   label: '재료',   emoji: '🥦' },
  { phase: 'seasonings',    label: '조미료', emoji: '🧂' },
  { phase: 'method-select', label: '조리법', emoji: '🔥' },
  { phase: 'satisfaction',  label: '완료',   emoji: '⭐' },
]

const PHASE_IDX: Partial<Record<MakerPhase, number>> = {
  title: 0, ingredients: 1, seasonings: 2, 'method-select': 3, cooking: 3, satisfaction: 4, done: 5,
}

interface Props { phase: MakerPhase }

export const StepProgressBar = ({ phase }: Props) => {
  const current = PHASE_IDX[phase] ?? 0

  return (
    <div className="flex items-center justify-center gap-2 px-6 py-4 bg-white/70 backdrop-blur-sm border-b border-peach/30">
      {STEPS.map((s, i) => {
        const done    = i < current
        const active  = i === current
        return (
          <div key={s.phase} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{ scale: active ? 1.15 : 1 }}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold transition-colors ${
                  done   ? 'bg-coral text-white' :
                  active ? 'bg-butter border-2 border-coral text-cocoa' :
                           'bg-peach/40 text-cocoa-soft'
                }`}
              >
                {done ? '✓' : s.emoji}
              </motion.div>
              <span className={`text-xs font-semibold ${active ? 'text-coral' : done ? 'text-cocoa' : 'text-cocoa-soft'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-8 h-1 rounded-full mb-4 ${i < current ? 'bg-coral' : 'bg-peach'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
