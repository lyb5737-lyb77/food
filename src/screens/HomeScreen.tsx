import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mascot } from '../components/common/Mascot'
import { useMakerStore } from '../store/useMakerStore'
import { useRecipeStore } from '../store/useRecipeStore'

export const HomeScreen = () => {
  const nav = useNavigate()
  const { draft, startNew, resumeDraft } = useMakerStore()
  const recipeCount = useRecipeStore((s) => s.recipes.length)

  const handleCreate = () => {
    startNew()
    nav('/maker')
  }

  const handleResume = () => {
    resumeDraft()
    nav('/maker')
  }

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <Mascot mood="cook" size={160} bounce />
        <p className="text-3xl font-bold text-cocoa">오늘은 무엇을 만들어 볼까요?</p>
        <p className="text-lg text-cocoa-soft">나만의 레시피를 기록하고 활용해보세요</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-6 w-full max-w-2xl"
      >
        {/* 레시피 만들기 */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleCreate}
          className="flex-1 bg-white rounded-4xl shadow-card p-8 flex flex-col items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-coral"
        >
          <span className="text-7xl">✏️</span>
          <div className="text-center">
            <p className="text-2xl font-black text-cocoa">레시피 만들기</p>
            <p className="text-base text-cocoa-soft mt-1">조리하면서 실시간 기록</p>
          </div>
        </motion.button>

        {/* 레시피 따라하기 */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => nav('/recipes')}
          className="flex-1 bg-white rounded-4xl shadow-card p-8 flex flex-col items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-mint"
        >
          <span className="text-7xl">📖</span>
          <div className="text-center">
            <p className="text-2xl font-black text-cocoa">레시피 따라하기</p>
            <p className="text-base text-cocoa-soft mt-1">
              {recipeCount > 0 ? `저장된 레시피 ${recipeCount}개` : '저장된 레시피가 없어요'}
            </p>
          </div>
        </motion.button>
      </motion.div>

      {/* 이어서 만들기 배너 */}
      {draft && draft.title && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleResume}
          className="w-full max-w-2xl bg-butter rounded-3xl px-6 py-4 flex items-center gap-4 shadow-card cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="text-3xl">🔄</span>
          <div className="text-left flex-1">
            <p className="font-bold text-cocoa text-lg">이어서 만들기</p>
            <p className="text-cocoa-soft">"{draft.title}" — 작성 중인 레시피가 있어요</p>
          </div>
          <span className="text-2xl text-coral">→</span>
        </motion.button>
      )}
    </div>
  )
}
