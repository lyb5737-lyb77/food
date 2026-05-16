import { useState } from 'react'
import { useMakerStore } from '../../store/useMakerStore'
import { useCatalogStore } from '../../store/useCatalogStore'
import { CategoryRail } from '../catalog/CategoryRail'
import { Chip } from '../common/Chip'
import { BigButton } from '../common/BigButton'
import { AddCustomItemModal } from '../catalog/AddCustomItemModal'
import { SEASONING_CATEGORY_LABEL } from '../../data/seasonings'
import type { SeasoningCategory } from '../../types'

const CATS = Object.entries(SEASONING_CATEGORY_LABEL).map(([id, label]) => ({ id, label }))

export const SeasoningStep = () => {
  const { draft, toggleSeasoning, goPhase } = useMakerStore()
  const allSeasonings = useCatalogStore((s) => s.allSeasonings)
  const [cat, setCat]       = useState<string>('salty')
  const [addModal, setAddModal] = useState(false)

  const filtered = allSeasonings.filter((s) => s.category === (cat as SeasoningCategory))
  const selected  = new Set(draft?.seasonings.map((s) => s.refId) ?? [])

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-6 pb-3">
        <h2 className="text-3xl font-black text-cocoa">🧂 사용할 조미료를 선택하세요</h2>
        <p className="text-cocoa-soft mt-1">여러 개 선택 가능해요</p>
      </div>

      <div className="flex flex-1 gap-4 px-8 pb-4 overflow-hidden">
        <CategoryRail categories={CATS} selected={cat} onSelect={setCat} />

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="grid grid-cols-3 gap-3 pb-4">
            {filtered.map((sea) => (
              <Chip
                key={sea.id}
                label={sea.name}
                emoji={sea.emoji}
                selected={selected.has(sea.id)}
                onClick={() => toggleSeasoning(sea)}
                size="lg"
              />
            ))}
          </div>
        </div>

        <div className="w-52 flex-shrink-0 bg-white/70 rounded-3xl p-4 overflow-y-auto scrollbar-hide">
          <p className="font-bold text-cocoa mb-3 text-lg">
            선택한 조미료 ({draft?.seasonings.length ?? 0})
          </p>
          {draft?.seasonings.length === 0 && (
            <p className="text-cocoa-soft text-sm">조미료를 선택해주세요</p>
          )}
          {draft?.seasonings.map((s) => (
            <div key={s.refId} className="flex items-center gap-2 py-2 border-b border-peach/30 last:border-0">
              <span>{s.emoji}</span>
              <span className="text-cocoa text-sm flex-1">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 pb-6 flex gap-4">
        <BigButton variant="ghost" onClick={() => goPhase('ingredients')}>← 이전</BigButton>
        <BigButton variant="secondary" onClick={() => setAddModal(true)}>+ 직접 추가</BigButton>
        <BigButton fullWidth onClick={() => goPhase('method-select')}>조리 시작 →</BigButton>
      </div>

      <AddCustomItemModal open={addModal} onClose={() => setAddModal(false)} kind="seasoning" />
    </div>
  )
}
