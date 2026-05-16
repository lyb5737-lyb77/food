import { useState } from 'react'
import { motion } from 'framer-motion'
import { useMakerStore } from '../../store/useMakerStore'
import { BigButton } from '../common/BigButton'
import { Mascot } from '../common/Mascot'

const MOODS = ['😞','😕','😐','🙂','😊','😄','🤩','🥰','👨‍🍳','🏆']

export const SatisfactionStep = () => {
  const { draft, setSatisfaction, finishAndSave, goPhase } = useMakerStore()
  const [score, setScore] = useState(draft?.satisfaction ?? 5)
  const [comment, setComment] = useState(draft?.comment ?? '')

  const handleSave = () => {
    setSatisfaction(score, comment)
    finishAndSave()
  }

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-10">
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Mascot mood="happy" size={100} bounce />
      </motion.div>

      <div className="text-center">
        <h2 className="text-4xl font-black text-cocoa">{draft?.title} 완성! 🎉</h2>
        <p className="text-xl text-cocoa-soft mt-2">만족도를 평가해주세요</p>
      </div>

      {/* 만족도 슬라이더 */}
      <div className="flex flex-col items-center gap-4 w-full max-w-2xl">
        <div className="flex gap-2">
          {MOODS.map((m, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.9 }}
              onClick={() => setScore(i + 1)}
              className={`text-5xl p-2 rounded-2xl transition-all cursor-pointer ${
                score === i + 1 ? 'bg-butter scale-125 shadow-btn' : 'opacity-40 hover:opacity-70'
              }`}
            >
              {m}
            </motion.button>
          ))}
        </div>
        <p className="text-3xl font-black text-cocoa">
          {score}점 / 10점
        </p>
      </div>

      {/* 코멘트 */}
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="요리 후기를 남겨보세요 (선택)"
        rows={3}
        className="w-full max-w-2xl bg-white border-2 border-peach rounded-3xl px-6 py-4 text-lg text-cocoa outline-none focus:border-coral resize-none transition-colors"
      />

      <div className="flex gap-4 w-full max-w-2xl">
        <BigButton variant="ghost" onClick={() => goPhase('method-select')}>← 이전</BigButton>
        <BigButton fullWidth onClick={handleSave}>
          💾 레시피 저장하기
        </BigButton>
      </div>
    </div>
  )
}
