import { useParams, useNavigate } from 'react-router-dom'
import { useRecipeStore } from '../store/useRecipeStore'
import { BigButton } from '../components/common/BigButton'
import { formatDuration } from '../lib/time'
import { METHOD_META } from '../data/methods'

export const RecipeDetailScreen = () => {
  const { id }   = useParams<{ id: string }>()
  const nav      = useNavigate()
  const getById  = useRecipeStore((s) => s.getById)
  const recipe   = getById(id ?? '')

  if (!recipe) return (
    <div className="flex items-center justify-center h-full">
      <p className="text-2xl text-cocoa-soft">레시피를 찾을 수 없어요</p>
    </div>
  )

  const stars = Math.round(recipe.satisfaction / 2)

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-8 pt-6 pb-4 bg-white/70 border-b border-peach/30 flex items-start gap-5">
        <div className="text-7xl">{recipe.emoji}</div>
        <div className="flex-1">
          <h2 className="text-4xl font-black text-cocoa">{recipe.title}</h2>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < stars ? 'text-butter text-2xl' : 'text-peach text-2xl'}>★</span>
              ))}
            </div>
            <span className="font-bold text-cocoa">{recipe.satisfaction}/10점</span>
            {recipe.totalDurationSec > 0 && (
              <span className="text-cocoa-soft">⏱ {formatDuration(recipe.totalDurationSec)}</span>
            )}
          </div>
          {recipe.comment && (
            <p className="text-cocoa-soft mt-2 italic">"{recipe.comment}"</p>
          )}
        </div>
        <BigButton onClick={() => nav(`/cook/${recipe.id}`)} className="flex-shrink-0">
          🍳 조리 시작!
        </BigButton>
      </div>

      <div className="flex flex-1 gap-6 px-8 py-6 overflow-hidden">
        {/* 재료/조미료 */}
        <div className="w-72 flex-shrink-0 flex flex-col gap-4 overflow-y-auto scrollbar-hide">
          <div className="bg-white rounded-3xl p-5">
            <h3 className="font-black text-cocoa text-xl mb-4">🥦 재료</h3>
            {recipe.ingredients.length === 0
              ? <p className="text-cocoa-soft">없음</p>
              : recipe.ingredients.map((i) => (
                  <div key={i.refId} className="flex items-center gap-2 py-2 border-b border-peach/20 last:border-0">
                    <span>{i.emoji}</span>
                    <div className="flex flex-col">
                      <span className="text-cocoa">{i.name}</span>
                      {i.prepMethod && (
                        <span className="text-xs text-cocoa-soft">{i.prepMethod}</span>
                      )}
                    </div>
                  </div>
                ))
            }
          </div>
          <div className="bg-white rounded-3xl p-5">
            <h3 className="font-black text-cocoa text-xl mb-4">🧂 조미료</h3>
            {recipe.seasonings.length === 0
              ? <p className="text-cocoa-soft">없음</p>
              : recipe.seasonings.map((s) => (
                  <div key={s.refId} className="flex items-center gap-2 py-2 border-b border-peach/20 last:border-0">
                    <span>{s.emoji}</span>
                    <span className="text-cocoa">{s.name}</span>
                  </div>
                ))
            }
          </div>
        </div>

        {/* 조리 단계 타임라인 */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <h3 className="font-black text-cocoa text-xl mb-4">📋 조리 단계</h3>
          <div className="flex flex-col gap-4">
            {recipe.guide.map((g, i) => {
              const meta = METHOD_META[g.method]
              return (
                <div key={g.id} className="bg-white rounded-3xl p-6 flex gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-coral text-white rounded-2xl flex items-center justify-center font-black text-xl">
                      {i + 1}
                    </div>
                    {i < recipe.guide.length - 1 && <div className="w-0.5 flex-1 bg-peach min-h-[24px]" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl">{meta?.emoji}</span>
                      <span className="text-xl font-black text-cocoa">{g.title}</span>
                      {g.timerSec > 0 && (
                        <span className="bg-butter text-cocoa text-sm font-bold px-3 py-1 rounded-xl">
                          ⏱ {Math.round(g.timerSec / 60)}분
                        </span>
                      )}
                    </div>
                    <p className="text-cocoa text-lg">{g.instruction}</p>
                    {g.timingEvents.length > 0 && (
                      <div className="mt-3 flex flex-col gap-1">
                        {g.timingEvents.map((e, j) => (
                          <span key={j} className="text-sm text-cocoa-soft">
                            ⏰ {Math.round(e.atSecond / 60)}분 후: {e.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
