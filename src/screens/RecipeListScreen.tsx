import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRecipeStore } from '../store/useRecipeStore'
import { RecipeCard } from '../components/recipe/RecipeCard'
import { EmptyState } from '../components/common/EmptyState'
import { BigButton } from '../components/common/BigButton'
import type { SortKey } from '../types'

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'newest',      label: '최신순' },
  { key: 'satisfaction', label: '만족도순' },
  { key: 'name',         label: '이름순' },
]

export const RecipeListScreen = () => {
  const nav = useNavigate()
  const search = useRecipeStore((s) => s.search)
  const [q,    setQ]    = useState('')
  const [sort, setSort] = useState<SortKey>('newest')

  const recipes = search(q, [], sort)

  return (
    <div className="flex flex-col h-full">
      {/* 검색/정렬 바 */}
      <div className="px-8 pt-6 pb-4 flex items-center gap-4 flex-wrap">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 레시피 검색..."
          className="flex-1 min-w-[200px] bg-white border-2 border-peach rounded-2xl px-5 py-3 text-lg text-cocoa outline-none focus:border-coral transition-colors"
        />
        <div className="flex gap-2">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`px-4 py-3 rounded-2xl font-semibold text-base transition-colors cursor-pointer ${
                sort === s.key ? 'bg-coral text-white' : 'bg-white text-cocoa hover:bg-peach/40'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 레시피 목록 */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-8 pb-8">
        {recipes.length === 0 ? (
          <EmptyState
            title="레시피가 없어요"
            description="첫 번째 레시피를 만들어보세요!"
            action={<BigButton onClick={() => nav('/')}>레시피 만들기</BigButton>}
          />
        ) : (
          <div className="grid grid-cols-3 gap-5">
            {recipes.map((r) => (
              <RecipeCard
                key={r.id}
                recipe={r}
                onClick={() => nav(`/recipes/${r.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
