import { useState } from 'react'
import { Modal } from '../common/Modal'
import { Chip } from '../common/Chip'
import { BigButton } from '../common/BigButton'
import { Stepper } from '../common/Stepper'
import { useCatalogStore } from '../../store/useCatalogStore'
import { useMakerStore } from '../../store/useMakerStore'
import { uuid } from '../../lib/id'
import { ML_PRESET_LABELS, SEASONING_ML_PRESETS } from '../../data/seasonings'
import type { AddedItem, IngredientDef, SeasoningDef } from '../../types'

interface Props {
  open: boolean
  onClose(): void
  kind: 'ingredient' | 'seasoning'
  timerElapsed: number
}

export const AddItemModal = ({ open, onClose, kind, timerElapsed }: Props) => {
  const draft         = useMakerStore((s) => s.draft)
  const addItemToStep = useMakerStore((s) => s.addItemToStep)
  const allIngredients = useCatalogStore((s) => s.allIngredients)
  const allSeasonings  = useCatalogStore((s) => s.allSeasonings)

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [amount,     setAmount]     = useState<number>(100)
  const [mlPreset,   setMlPreset]   = useState<number>(5)

  // 이 레시피에서 선택한 재료/조미료의 refId 집합
  const selectedRefs = kind === 'ingredient'
    ? (draft?.ingredients ?? [])
    : (draft?.seasonings  ?? [])

  // 선택된 항목만 카탈로그에서 찾아 표시
  const catalogMap = kind === 'ingredient'
    ? new Map(allIngredients.map((i) => [i.id, i]))
    : new Map(allSeasonings.map((s) => [s.id, s]))

  const items = selectedRefs
    .map((ref) => catalogMap.get(ref.refId))
    .filter((item): item is IngredientDef | SeasoningDef => item !== undefined)

  const selected = items.find((i) => i.id === selectedId)

  const handleClose = () => {
    setSelectedId(null)
    setAmount(100)
    setMlPreset(5)
    onClose()
  }

  const handleAdd = () => {
    if (!selected) return
    const item: AddedItem = {
      id: uuid(),
      refId: selected.id,
      kind,
      name: selected.name,
      emoji: selected.emoji,
      amount: kind === 'ingredient' ? amount : mlPreset,
      unit: kind === 'ingredient' ? (selected as IngredientDef).defaultUnit : 'ml',
      atSecond: timerElapsed,
    }
    addItemToStep(item)
    setSelectedId(null)
    setAmount(100)
    setMlPreset(5)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={kind === 'ingredient' ? '🥦 재료 추가' : '🧂 조미료 추가'}
      size="lg"
    >
      <div className="flex flex-col gap-6">
        {/* 선택 가능한 재료/조미료 */}
        <div className="max-h-52 overflow-y-auto scrollbar-hide">
          {items.length === 0 ? (
            <p className="text-cocoa-soft text-center py-6">
              {kind === 'ingredient'
                ? '앞 단계에서 재료를 선택하면 여기 나타나요'
                : '앞 단계에서 조미료를 선택하면 여기 나타나요'}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {items.map((i) => (
                <Chip
                  key={i.id}
                  label={i.name}
                  emoji={i.emoji}
                  selected={selectedId === i.id}
                  onClick={() => setSelectedId(i.id)}
                  size="sm"
                />
              ))}
            </div>
          )}
        </div>

        {/* 수량 입력 */}
        {selected && (
          <div className="flex flex-col items-center gap-4 p-4 bg-peach/20 rounded-3xl">
            <p className="font-bold text-cocoa text-lg">
              {selected.emoji} {selected.name} — 얼마나 넣을까요?
            </p>

            {kind === 'ingredient' ? (
              <Stepper value={amount} onChange={setAmount} min={1} max={9999} step={50} unit="g" />
            ) : (
              <div className="flex flex-wrap gap-2 justify-center">
                {(SEASONING_ML_PRESETS as readonly number[]).map((ml) => (
                  <button
                    key={ml}
                    onClick={() => setMlPreset(ml)}
                    className={`px-4 py-3 rounded-2xl text-base font-bold transition-colors cursor-pointer ${
                      mlPreset === ml ? 'bg-coral text-white' : 'bg-white text-cocoa hover:bg-peach/40'
                    }`}
                  >
                    {ML_PRESET_LABELS[ml]}
                  </button>
                ))}
              </div>
            )}

            {timerElapsed > 0 && (
              <p className="text-sm text-cocoa-soft">
                ⏱ 조리 {Math.round(timerElapsed / 60)}분 후 투입으로 기록됩니다
              </p>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <BigButton variant="ghost" onClick={handleClose} className="flex-1">취소</BigButton>
          <BigButton onClick={handleAdd} disabled={!selected} className="flex-[2]">
            추가하기
          </BigButton>
        </div>
      </div>
    </Modal>
  )
}
