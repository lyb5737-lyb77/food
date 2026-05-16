import { useState } from 'react'
import { useMakerStore } from '../../store/useMakerStore'
import { BigButton } from '../common/BigButton'
import { Mascot } from '../common/Mascot'

export const TitleStep = () => {
  const { draft, setTitle, goPhase } = useMakerStore()
  const [val, setVal] = useState(draft?.title ?? '')

  const handleNext = () => {
    setTitle(val.trim())
    goPhase('ingredients')
  }

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-12">
      <Mascot mood="think" size={100} />
      <div className="text-center">
        <h2 className="text-4xl font-black text-cocoa mb-2">오늘의 요리 이름은?</h2>
        <p className="text-lg text-cocoa-soft">어떤 요리를 만들 건가요?</p>
      </div>

      <div className="w-full max-w-2xl">
        <input
          autoFocus
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && val.trim() && handleNext()}
          placeholder="예) 김치찌개, 된장국, 제육볶음..."
          className="w-full text-4xl font-bold text-cocoa bg-white border-4 border-peach rounded-3xl px-8 py-6 outline-none focus:border-coral transition-colors placeholder:text-cocoa-soft/40 text-center"
          maxLength={30}
        />
        <p className="text-right text-cocoa-soft mt-2 pr-2">{val.length}/30</p>
      </div>

      <BigButton onClick={handleNext} disabled={!val.trim()} className="px-16">
        다음 단계 →
      </BigButton>
    </div>
  )
}
