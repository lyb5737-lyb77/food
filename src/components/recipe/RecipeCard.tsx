import { motion } from 'framer-motion'
import type { Recipe } from '../../types'
import { formatDuration } from '../../lib/time'
import { METHOD_META } from '../../data/methods'

interface Props {
  recipe: Recipe
  onClick(): void
}

export const RecipeCard = ({ recipe, onClick }: Props) => {
  const methods = [...new Set(recipe.steps.map((s) => s.method))]
  const stars = Math.round(recipe.satisfaction / 2)

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="bg-white rounded-4xl shadow-card p-6 flex flex-col gap-4 text-left hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-peach w-full"
    >
      {/* 이모지 + 제목 */}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-peach/40 rounded-3xl flex items-center justify-center text-4xl flex-shrink-0">
          {recipe.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-2xl font-black text-cocoa truncate">{recipe.title}</h3>
          <p className="text-cocoa-soft text-sm mt-1">{new Date(recipe.createdAt).toLocaleDateString('ko-KR')}</p>
        </div>
      </div>

      {/* 만족도 */}
      <div className="flex items-center gap-2">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < stars ? 'text-butter text-2xl' : 'text-peach text-2xl'}>★</span>
          ))}
        </div>
        <span className="text-cocoa font-bold text-lg">{recipe.satisfaction}/10</span>
      </div>

      {/* 조리법 + 소요 시간 */}
      <div className="flex items-center gap-3 flex-wrap">
        {methods.map((m) => (
          <span key={m} className="bg-peach/60 text-cocoa text-sm font-semibold px-3 py-1 rounded-xl">
            {METHOD_META[m]?.emoji} {METHOD_META[m]?.label}
          </span>
        ))}
        {recipe.totalDurationSec > 0 && (
          <span className="ml-auto text-cocoa-soft text-sm">
            ⏱ {formatDuration(recipe.totalDurationSec)}
          </span>
        )}
      </div>
    </motion.button>
  )
}
