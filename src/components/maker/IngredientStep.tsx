import { useState } from 'react'
import { useMakerStore } from '../../store/useMakerStore'
import { useCatalogStore } from '../../store/useCatalogStore'
import { CategoryRail } from '../catalog/CategoryRail'
import { Chip } from '../common/Chip'
import { BigButton } from '../common/BigButton'
import { AddCustomItemModal } from '../catalog/AddCustomItemModal'
import { PrepMethodPicker } from './PrepMethodPicker'
import { INGREDIENT_CATEGORY_LABEL } from '../../data/ingredients'
import type { IngredientCategory } from '../../types'

const CATS = Object.entries(INGREDIENT_CATEGORY_LABEL).map(([id, label]) => ({ id, label }))

export const IngredientStep = () => {
  const { draft, toggleIngredient, setPrepMethod, goPhase } = useMakerStore()
  const allIngredients = useCatalogStore((s) => s.allIngredients)
  const [cat, setCat]           = useState<string>('meat')
  const [addModal, setAddModal] = useState(false)

  const filtered   = allIngredients.filter((i) => i.category === (cat as IngredientCategory))
  const selectedSet = new Set(draft?.ingredients.map((i) => i.refId) ?? [])

  // refId → category 맵 (PrepMethodPicker에 카테고리 전달용)
  const categoryMap = new Map(allIngredients.map((i) => [i.id, i.category]))

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-6 pb-3">
        <h2 className="text-3xl font-black text-cocoa">🥦 사용할 재료를 선택하세요</h2>
        <p className="text-cocoa-soft mt-1">선택 후 오른쪽에서 준비방법을 지정할 수 있어요</p>
      </div>

      <div className="flex flex-1 gap-4 px-8 pb-4 overflow-hidden">
        {/* 카테고리 레일 */}
        <CategoryRail categories={CATS} selected={cat} onSelect={setCat} />

        {/* 재료 칩 그리드 */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="grid grid-cols-3 gap-3 pb-4">
            {filtered.map((ing) => (
              <Chip
                key={ing.id}
                label={ing.name}
                emoji={ing.emoji}
                selected={selectedSet.has(ing.id)}
                onClick={() => toggleIngredient(ing)}
                size="lg"
              />
            ))}
          </div>
        </div>

        {/* 선택 목록 + 준비방법 패널 */}
        <div className="w-72 flex-shrink-0 bg-white/70 rounded-3xl p-4 overflow-y-auto scrollbar-hide">
          <p className="font-bold text-cocoa mb-3 text-lg">
            선택한 재료 ({draft?.ingredients.length ?? 0})
          </p>
          {(draft?.ingredients.length ?? 0) === 0 && (
            <p className="text-cocoa-soft text-sm">재료를 선택해주세요</p>
          )}
          {draft?.ingredients.map((item) => (
            <PrepMethodPicker
              key={item.refId}
              item={item}
              category={categoryMap.get(item.refId) ?? 'etc'}
              onSelect={(method) => setPrepMethod(item.refId, method)}
            />
          ))}
        </div>
      </div>

      <div className="px-8 pb-6 flex gap-4">
        <BigButton variant="ghost" onClick={() => goPhase('title')}>← 이전</BigButton>
        <BigButton variant="secondary" onClick={() => setAddModal(true)}>+ 직접 추가</BigButton>
        <BigButton fullWidth onClick={() => goPhase('seasonings')}>다음 단계 →</BigButton>
      </div>

      <AddCustomItemModal open={addModal} onClose={() => setAddModal(false)} kind="ingredient" />
    </div>
  )
}
