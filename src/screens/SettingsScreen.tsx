import { useSettingsStore } from '../store/useSettingsStore'
import { useRecipeStore } from '../store/useRecipeStore'
import { BigButton } from '../components/common/BigButton'
import type { FontScale } from '../types'

const FONT_SCALES: { key: FontScale; label: string }[] = [
  { key: 'normal', label: '보통' },
  { key: 'large',  label: '크게' },
  { key: 'xlarge', label: '아주 크게' },
]

const SOUNDS = [
  { key: 'bell'  as const, label: '🔔 벨' },
  { key: 'ding'  as const, label: '🎵 딩' },
  { key: 'cuckoo'as const, label: '🐦 뻐꾸기' },
]

export const SettingsScreen = () => {
  const { settings, setFontScale, setSoundEnabled, setSoundId, setVibrationEnabled } = useSettingsStore()
  const recipes = useRecipeStore((s) => s.recipes)

  const exportData = () => {
    const data = JSON.stringify(recipes, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `cooklog-${new Date().toISOString().slice(0,10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-2xl mx-auto px-8 py-8 flex flex-col gap-8">
      <h2 className="text-4xl font-black text-cocoa">⚙️ 설정</h2>

      {/* 글자 크기 */}
      <div className="bg-white rounded-4xl p-6">
        <h3 className="font-bold text-cocoa text-2xl mb-4">글자 크기</h3>
        <div className="flex gap-3">
          {FONT_SCALES.map((s) => (
            <button
              key={s.key}
              onClick={() => setFontScale(s.key)}
              className={`flex-1 py-4 rounded-2xl text-xl font-bold transition-colors cursor-pointer ${
                settings.fontScale === s.key ? 'bg-coral text-white' : 'bg-peach/40 text-cocoa hover:bg-peach'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 알림음 */}
      <div className="bg-white rounded-4xl p-6">
        <h3 className="font-bold text-cocoa text-2xl mb-4">알림음</h3>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-lg text-cocoa">알림음 사용</span>
          <button
            onClick={() => setSoundEnabled(!settings.soundEnabled)}
            className={`w-14 h-8 rounded-full transition-colors cursor-pointer ${
              settings.soundEnabled ? 'bg-coral' : 'bg-peach'
            } relative`}
          >
            <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${
              settings.soundEnabled ? 'left-7' : 'left-1'
            }`} />
          </button>
        </div>
        {settings.soundEnabled && (
          <div className="flex gap-3">
            {SOUNDS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSoundId(s.key)}
                className={`flex-1 py-3 rounded-2xl text-lg font-bold transition-colors cursor-pointer ${
                  settings.soundId === s.key ? 'bg-coral text-white' : 'bg-peach/40 text-cocoa hover:bg-peach'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 진동 */}
      <div className="bg-white rounded-4xl p-6">
        <div className="flex items-center gap-4">
          <span className="text-lg text-cocoa flex-1">진동 알림 (모바일)</span>
          <button
            onClick={() => setVibrationEnabled(!settings.vibrationEnabled)}
            className={`w-14 h-8 rounded-full transition-colors cursor-pointer ${
              settings.vibrationEnabled ? 'bg-coral' : 'bg-peach'
            } relative`}
          >
            <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all ${
              settings.vibrationEnabled ? 'left-7' : 'left-1'
            }`} />
          </button>
        </div>
      </div>

      {/* 데이터 */}
      <div className="bg-white rounded-4xl p-6 flex flex-col gap-3">
        <h3 className="font-bold text-cocoa text-2xl mb-2">데이터 관리</h3>
        <p className="text-cocoa-soft">저장된 레시피: {recipes.length}개</p>
        <BigButton variant="secondary" onClick={exportData}>
          📤 레시피 내보내기 (JSON)
        </BigButton>
      </div>
    </div>
  )
}
