import { useState } from 'react'
import { getPrepMethods } from '../../data/prepMethods'
import type { IngredientCategory, RecipeItemRef } from '../../types'

interface Props {
  item: RecipeItemRef
  category: IngredientCategory
  onSelect(method: string): void
}

export const PrepMethodPicker = ({ item, category, onSelect }: Props) => {
  const methods = getPrepMethods(item.refId, category)
  const current = item.prepMethod ?? ''
  const [customMode, setCustomMode] = useState(false)
  const [customVal,  setCustomVal]  = useState('')

  const handleCustomSubmit = () => {
    const v = customVal.trim()
    if (v) { onSelect(v); setCustomVal(''); setCustomMode(false) }
  }

  return (
    <div className="mt-1 mb-3 pb-3 border-b border-peach/40 last:border-0">
      {/* 재료명 */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{item.emoji}</span>
        <span className="font-bold text-cocoa text-sm">{item.name}</span>
        {current && (
          <span className="ml-auto text-xs bg-coral text-white px-2 py-0.5 rounded-xl font-semibold">
            {current}
          </span>
        )}
      </div>

      {/* 준비방법 칩 */}
      <div className="flex flex-wrap gap-1.5">
        {methods.map((m) => (
          <button
            key={m}
            onClick={() => onSelect(current === m ? '' : m)}
            className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              current === m
                ? 'bg-coral text-white'
                : 'bg-peach/60 text-cocoa hover:bg-peach'
            }`}
          >
            {m}
          </button>
        ))}

        {/* 직접 입력 */}
        {!customMode ? (
          <button
            onClick={() => setCustomMode(true)}
            className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white border border-peach text-cocoa-soft hover:border-coral hover:text-coral transition-colors cursor-pointer"
          >
            ✏️ 직접입력
          </button>
        ) : (
          <div className="flex items-center gap-1 w-full mt-1">
            <input
              autoFocus
              value={customVal}
              onChange={(e) => setCustomVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCustomSubmit()
                if (e.key === 'Escape') { setCustomMode(false); setCustomVal('') }
              }}
              placeholder="예) 손질 후 냉동..."
              className="flex-1 text-xs bg-white border-2 border-coral rounded-xl px-2.5 py-1.5 outline-none text-cocoa placeholder:text-cocoa-soft/40"
            />
            <button
              onClick={handleCustomSubmit}
              disabled={!customVal.trim()}
              className="px-2.5 py-1.5 bg-coral text-white rounded-xl text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              확인
            </button>
            <button
              onClick={() => { setCustomMode(false); setCustomVal('') }}
              className="px-2 py-1.5 text-cocoa-soft text-xs cursor-pointer hover:text-cocoa"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
