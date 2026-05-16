import { motion } from 'framer-motion'
import { useMakerStore } from '../../store/useMakerStore'
import { METHOD_LIST } from '../../data/methods'
import { BigButton } from '../common/BigButton'
import type { CookMethod } from '../../types'

export const MethodSelectStep = () => {
  const { draft, beginStep, goPhase } = useMakerStore()
  const hasSteps = (draft?.steps.length ?? 0) > 0

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-6 pb-4">
        <h2 className="text-3xl font-black text-cocoa">🔥 어떻게 조리할까요?</h2>
        {hasSteps && (
          <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
            {draft?.steps.map((s, i) => (
              <span key={s.id} className="flex-shrink-0 bg-peach text-cocoa text-sm font-bold px-3 py-1 rounded-xl">
                {i + 1}. {METHOD_LIST.find(m => m.id === s.method)?.emoji} {METHOD_LIST.find(m => m.id === s.method)?.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-4">
        <div className="grid grid-cols-4 gap-4">
          {METHOD_LIST.map((m, i) => (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => beginStep(m.id as CookMethod)}
              className="bg-white rounded-3xl shadow-card p-6 flex flex-col items-center gap-3 hover:shadow-xl transition-all hover:border-2 hover:border-coral cursor-pointer"
            >
              <span className="text-6xl">{m.emoji}</span>
              <span className="text-xl font-black text-cocoa">{m.label}</span>
              <span className="text-sm text-cocoa-soft text-center">{m.description}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="px-8 pb-6 flex gap-4">
        <BigButton variant="ghost" onClick={() => goPhase('seasonings')}>← 이전</BigButton>
        {hasSteps && (
          <BigButton
            fullWidth
            variant="secondary"
            onClick={() => goPhase('satisfaction')}
          >
            조리 완료 → 만족도 입력
          </BigButton>
        )}
      </div>
    </div>
  )
}
