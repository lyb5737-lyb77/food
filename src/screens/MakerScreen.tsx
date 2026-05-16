import { AnimatePresence, motion } from 'framer-motion'
import { useMakerStore } from '../store/useMakerStore'
import { StepProgressBar } from '../components/maker/StepProgressBar'
import { TitleStep } from '../components/maker/TitleStep'
import { IngredientStep } from '../components/maker/IngredientStep'
import { SeasoningStep } from '../components/maker/SeasoningStep'
import { MethodSelectStep } from '../components/maker/MethodSelectStep'
import { CookingStep } from '../components/maker/CookingStep'
import { SatisfactionStep } from '../components/maker/SatisfactionStep'
import { useNavigate } from 'react-router-dom'
import { Mascot } from '../components/common/Mascot'
import { BigButton } from '../components/common/BigButton'

const slide = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -40 },
  transition: { duration: 0.25 },
}

export const MakerScreen = () => {
  const { phase, draft } = useMakerStore()
  const nav = useNavigate()

  if (phase === 'done') {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-8">
        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>
          <Mascot mood="cheer" size={150} bounce />
        </motion.div>
        <div className="text-center">
          <h2 className="text-5xl font-black text-cocoa">레시피 저장 완료! 🎉</h2>
          <p className="text-2xl text-cocoa-soft mt-3">"{draft?.title}"이 저장되었어요</p>
        </div>
        <div className="flex gap-4">
          <BigButton variant="ghost" onClick={() => nav('/recipes')}>📖 목록 보기</BigButton>
          <BigButton onClick={() => nav('/')}>🏠 홈으로</BigButton>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <StepProgressBar phase={phase} />
      <div className="flex-1 overflow-hidden">
        <AnimatePresence>
          <motion.div key={phase} {...slide} className="h-full">
            {phase === 'title'         && <TitleStep />}
            {phase === 'ingredients'   && <IngredientStep />}
            {phase === 'seasonings'    && <SeasoningStep />}
            {phase === 'method-select' && <MethodSelectStep />}
            {phase === 'cooking'       && <CookingStep />}
            {phase === 'satisfaction'  && <SatisfactionStep />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
