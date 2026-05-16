import { useState } from 'react'
import { Modal } from '../common/Modal'
import { BigButton } from '../common/BigButton'
import { useCatalogStore } from '../../store/useCatalogStore'
import { INGREDIENT_CATEGORY_LABEL } from '../../data/ingredients'
import { SEASONING_CATEGORY_LABEL } from '../../data/seasonings'
import type { IngredientDef, SeasoningDef } from '../../types'

interface Props {
  open: boolean
  onClose(): void
  kind: 'ingredient' | 'seasoning'
}

const ING_CATS  = Object.entries(INGREDIENT_CATEGORY_LABEL) as [IngredientDef['category'],  string][]
const SEA_CATS  = Object.entries(SEASONING_CATEGORY_LABEL)  as [SeasoningDef['category'],   string][]

const COMMON_EMOJIS = ['🥩','🍗','🐟','🥦','🧅','🥕','🌽','🍄','🥚','🧀','🍚','🍜','🫘','🦐','🦑','🍖','🥬','🫛','🫚','🌿','🫙','🧄','🫑','🍋','🍅']

export const AddCustomItemModal = ({ open, onClose, kind }: Props) => {
  const { addCustomIngredient, addCustomSeasoning } = useCatalogStore()
  const cats = kind === 'ingredient' ? ING_CATS : SEA_CATS

  const [emoji, setEmoji]   = useState('🍽️')
  const [name,  setName]    = useState('')
  const [cat,   setCat]     = useState(cats[0][0])

  const reset = () => { setEmoji('🍽️'); setName(''); setCat(cats[0][0]) }

  const handleAdd = () => {
    if (!name.trim()) return
    if (kind === 'ingredient') {
      addCustomIngredient(name.trim(), emoji, cat as IngredientDef['category'])
    } else {
      addCustomSeasoning(name.trim(), emoji, cat as SeasoningDef['category'])
    }
    reset()
    onClose()
  }

  const handleClose = () => { reset(); onClose() }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={kind === 'ingredient' ? '🥦 재료 직접 추가' : '🧂 조미료 직접 추가'}
    >
      <div className="flex flex-col gap-5">

        {/* 이모지 선택 */}
        <div>
          <p className="font-bold text-cocoa mb-2">이모지</p>
          <div className="flex flex-wrap gap-2 mb-2">
            {COMMON_EMOJIS.map((e) => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className={`text-2xl w-11 h-11 rounded-2xl transition-colors cursor-pointer ${
                  emoji === e ? 'bg-coral' : 'bg-white hover:bg-peach/40'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-cocoa-soft">직접 입력:</span>
            <input
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              maxLength={4}
              className="w-20 text-2xl text-center bg-white border-2 border-peach rounded-2xl p-2 outline-none focus:border-coral"
            />
            <span className="text-3xl">{emoji}</span>
          </div>
        </div>

        {/* 이름 */}
        <div>
          <p className="font-bold text-cocoa mb-2">이름</p>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder={kind === 'ingredient' ? '예) 두부, 팽이버섯...' : '예) 쌈장, 청주...'}
            className="w-full text-xl bg-white border-2 border-peach rounded-2xl px-5 py-3 outline-none focus:border-coral text-cocoa placeholder:text-cocoa-soft/40"
          />
        </div>

        {/* 카테고리 */}
        <div>
          <p className="font-bold text-cocoa mb-2">카테고리</p>
          <div className="flex flex-wrap gap-2">
            {cats.map(([id, label]) => (
              <button
                key={id}
                onClick={() => setCat(id)}
                className={`px-4 py-2 rounded-2xl text-base font-bold transition-colors cursor-pointer ${
                  cat === id ? 'bg-coral text-white' : 'bg-white text-cocoa hover:bg-peach/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <BigButton variant="ghost" onClick={handleClose} className="flex-1">취소</BigButton>
          <BigButton onClick={handleAdd} disabled={!name.trim()} className="flex-[2]">
            추가하기
          </BigButton>
        </div>
      </div>
    </Modal>
  )
}
