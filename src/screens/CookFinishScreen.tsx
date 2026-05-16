import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mascot } from '../components/common/Mascot'
import { BigButton } from '../components/common/BigButton'
import { useRecipeStore } from '../store/useRecipeStore'

export const CookFinishScreen = () => {
  const { id } = useParams<{ id: string }>()
  const nav    = useNavigate()
  const recipe = useRecipeStore((s) => s.getById(id ?? ''))

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-10 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 250, delay: 0.1 }}
      >
        <Mascot mood="cheer" size={160} bounce />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-5xl font-black text-cocoa">맛있게 드세요! 🍽️</h2>
        {recipe && (
          <p className="text-2xl text-cocoa-soft mt-3">"{recipe.title}" 완성!</p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex gap-4"
      >
        <BigButton variant="ghost" onClick={() => nav(`/recipes/${id}`)}>
          📋 레시피 보기
        </BigButton>
        <BigButton onClick={() => nav('/')}>🏠 홈으로</BigButton>
      </motion.div>
    </div>
  )
}
