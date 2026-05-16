import { useState, useRef } from 'react'
import { useMakerStore } from '../../store/useMakerStore'
import { useCatalogStore } from '../../store/useCatalogStore'
import { useTimerStore } from '../../store/useTimerStore'
import { TimerCircle } from '../timer/TimerCircle'
import { TimerAlertModal } from '../timer/TimerAlertModal'
import { BigButton } from '../common/BigButton'
import { Stepper } from '../common/Stepper'
import { METHOD_META } from '../../data/methods'
import { formatMMSS, formatAmount } from '../../lib/time'
import { ML_PRESET_LABELS, SEASONING_ML_PRESETS } from '../../data/seasonings'
import { uuid } from '../../lib/id'
import type { AddedItem, IngredientDef } from '../../types'

type KindTab = 'ingredient' | 'seasoning'

const unitStep = (unit: string) => unit === 'ea' ? 1 : unit === 'ml' ? 5 : 50

// ── 재료 목록 (수량 입력) ──────────────────────────────────────────────
interface IngListProps {
  refs: { refId: string; name: string; emoji: string; prepMethod?: string }[]
  ingMap: Map<string, IngredientDef>
  amounts: Record<string, number>
  onChange: (refId: string, val: number) => void
}
const IngList = ({ refs, ingMap, amounts, onChange }: IngListProps) => (
  <div className="flex flex-col">
    {refs.length === 0 && <p className="text-cocoa-soft text-center py-6">선택한 재료가 없어요</p>}
    {refs.map((ref) => {
      const unit = ingMap.get(ref.refId)?.defaultUnit ?? 'g'
      return (
        <div key={ref.refId} className="flex items-center gap-4 py-3 border-b border-peach/30 last:border-0">
          <span className="text-2xl">{ref.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-cocoa truncate">{ref.name}</p>
            {ref.prepMethod && <p className="text-xs text-cocoa-soft">{ref.prepMethod}</p>}
          </div>
          <Stepper
            value={amounts[ref.refId] ?? 0}
            onChange={(v) => onChange(ref.refId, v)}
            min={0} max={9999} step={unitStep(unit)} unit={unit}
          />
        </div>
      )
    })}
  </div>
)

// ── 조미료 목록 (ml 프리셋) ───────────────────────────────────────────
interface SeaListProps {
  refs: { refId: string; name: string; emoji: string }[]
  amounts: Record<string, number>
  onChange: (refId: string, val: number) => void
}
const SeaList = ({ refs, amounts, onChange }: SeaListProps) => (
  <div className="flex flex-col">
    {refs.length === 0 && <p className="text-cocoa-soft text-center py-6">선택한 조미료가 없어요</p>}
    {refs.map((ref) => {
      const cur = amounts[ref.refId] ?? 0
      return (
        <div key={ref.refId} className="py-3 border-b border-peach/30 last:border-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{ref.emoji}</span>
            <span className="font-bold text-cocoa">{ref.name}</span>
            {cur > 0 && (
              <span className="ml-auto text-sm text-coral font-bold">
                {ML_PRESET_LABELS[cur] ?? `${cur}ml`}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onChange(ref.refId, 0)}
              className={`px-3 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                cur === 0 ? 'bg-cocoa-soft text-white' : 'bg-peach/40 text-cocoa hover:bg-peach'
              }`}
            >
              안 넣기
            </button>
            {(SEASONING_ML_PRESETS as readonly number[]).map((ml) => (
              <button
                key={ml}
                onClick={() => onChange(ref.refId, ml)}
                className={`px-3 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  cur === ml ? 'bg-coral text-white' : 'bg-peach/40 text-cocoa hover:bg-peach'
                }`}
              >
                {ML_PRESET_LABELS[ml]}
              </button>
            ))}
          </div>
        </div>
      )
    })}
  </div>
)

// ── 탭 토글 버튼 ──────────────────────────────────────────────────────
const TabBtn = ({ label, active, onClick }: { label: string; active: boolean; onClick(): void }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-3 rounded-2xl font-bold text-lg transition-colors cursor-pointer ${
      active ? 'bg-coral text-white' : 'bg-peach/40 text-cocoa hover:bg-peach'
    }`}
  >
    {label}
  </button>
)

// ── CookingStep ───────────────────────────────────────────────────────
export const CookingStep = () => {
  const { draft, setStepConfig, commitStep, addItemToStep } = useMakerStore()
  const allIngredients = useCatalogStore((s) => s.allIngredients)
  const { timers, create, start, pause, resume, remove } = useTimerStore()

  const step   = draft?.currentStepDraft
  const method = step?.method
  const meta   = method ? METHOD_META[method] : null

  const [waterMl, setWaterMl] = useState(step?.waterMl ?? 500)
  const [minutes, setMinutes] = useState(
    step?.plannedDurationSec ? Math.round(step.plannedDurationSec / 60) : 10
  )
  const [started, setStarted] = useState(false)
  const [timerId, setTimerId] = useState<string | null>(null)
  const startTimeRef = useRef<number>(0)

  // 조리 전 탭 + 수량
  const [preTab,      setPreTab]      = useState<KindTab>('ingredient')
  const [preIngAmt,   setPreIngAmt]   = useState<Record<string, number>>({})
  const [preSeaAmt,   setPreSeaAmt]   = useState<Record<string, number>>({})

  // 조리 중 추가 패널
  const [showAdd,   setShowAdd]   = useState<KindTab | null>(null)
  const [addAmounts, setAddAmounts] = useState<Record<string, number>>({})

  const timer   = timerId ? timers[timerId] : null
  const elapsed = started && startTimeRef.current
    ? Math.round((Date.now() - startTimeRef.current) / 1000)
    : 0

  const ingMap = new Map(allIngredients.map((i) => [i.id, i as IngredientDef]))

  const draftIng = draft?.ingredients ?? []
  const draftSea = draft?.seasonings  ?? []

  // 투입 기록 헬퍼
  const recordItems = (
    refs: typeof draftIng,
    kind: KindTab,
    amounts: Record<string, number>,
    atSec: number
  ) => {
    refs.forEach((ref) => {
      const amount = amounts[ref.refId] ?? 0
      if (amount <= 0) return
      const unit = kind === 'ingredient'
        ? (ingMap.get(ref.refId)?.defaultUnit ?? 'g')
        : 'ml'
      const item: AddedItem = {
        id: uuid(), refId: ref.refId, kind,
        name: ref.name, emoji: ref.emoji, amount, unit, atSecond: atSec,
      }
      addItemToStep(item)
    })
  }

  const handleStart = () => {
    const planned = minutes * 60
    setStepConfig({ waterMl: meta?.usesWater ? waterMl : undefined, plannedDurationSec: planned })
    recordItems(draftIng, 'ingredient', preIngAmt, 0)
    recordItems(draftSea, 'seasoning',  preSeaAmt, 0)
    const id = create({ label: `${meta?.label ?? '조리'} 타이머`, durationSec: planned })
    setTimerId(id)
    start(id)
    startTimeRef.current = Date.now()
    setStarted(true)
  }

  const handlePause = () =>
    timerId && (timer?.status === 'running' ? pause(timerId) : resume(timerId))

  const handleFinish = () => {
    if (timerId) remove(timerId)
    commitStep(elapsed)
    setStarted(false)
    setTimerId(null)
    startTimeRef.current = 0
  }

  const handleBatchAdd = () => {
    if (!showAdd) return
    recordItems(
      showAdd === 'ingredient' ? draftIng : draftSea,
      showAdd, addAmounts, elapsed
    )
    setShowAdd(null)
    setAddAmounts({})
  }

  const openAdd = (kind: KindTab) => {
    setShowAdd((prev) => (prev === kind ? null : kind))
    setAddAmounts({})
  }

  if (!step || !meta) return null

  const hasAnyAddAmt = Object.values(addAmounts).some((v) => v > 0)

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-8 pt-5 pb-3">
        <h2 className="text-3xl font-black text-cocoa">
          {meta.emoji} {meta.label} — {(draft?.steps.length ?? 0) + 1}번째 단계
        </h2>
      </div>

      <div className="flex flex-1 gap-6 px-8 pb-4 overflow-hidden">
        {/* ── 왼쪽 패널 ── */}
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto scrollbar-hide">

          {!started ? (
            /* ── 조리 전 ── */
            <>
              {meta.usesWater && (
                <div className="bg-white rounded-3xl p-6">
                  <p className="font-bold text-cocoa text-xl mb-4">💧 물량</p>
                  <Stepper value={waterMl} onChange={setWaterMl} min={0} max={5000} step={100} unit="ml" />
                </div>
              )}

              {meta.usesTimer && (
                <div className="bg-white rounded-3xl p-6">
                  <p className="font-bold text-cocoa text-xl mb-4">⏱️ 조리 시간</p>
                  <Stepper value={minutes} onChange={setMinutes} min={0} max={180} step={1} unit="분" />
                </div>
              )}

              {/* 재료 & 조미료 탭 패널 */}
              <div className="bg-white rounded-3xl p-6 flex flex-col">
                <p className="font-bold text-cocoa text-xl mb-1">처음 넣을 재료 / 조미료</p>
                <p className="text-sm text-cocoa-soft mb-4">양을 입력하세요. 안 넣을 항목은 0으로 두세요.</p>

                <div className="flex gap-2 mb-4">
                  <TabBtn label={`🥦 재료 (${draftIng.length})`} active={preTab === 'ingredient'} onClick={() => setPreTab('ingredient')} />
                  <TabBtn label={`🧂 조미료 (${draftSea.length})`} active={preTab === 'seasoning'} onClick={() => setPreTab('seasoning')} />
                </div>

                {preTab === 'ingredient' && (
                  <IngList refs={draftIng} ingMap={ingMap} amounts={preIngAmt}
                    onChange={(id, v) => setPreIngAmt((p) => ({ ...p, [id]: v }))} />
                )}
                {preTab === 'seasoning' && (
                  <SeaList refs={draftSea} amounts={preSeaAmt}
                    onChange={(id, v) => setPreSeaAmt((p) => ({ ...p, [id]: v }))} />
                )}
              </div>

              <BigButton fullWidth onClick={handleStart}>▶ 시작하기!</BigButton>
            </>
          ) : (
            /* ── 조리 중 ── */
            <>
              {/* 추가 버튼 */}
              <div className="bg-white rounded-3xl p-4">
                <p className="font-bold text-cocoa text-lg mb-3">🥘 투입 기록</p>
                <div className="flex gap-3">
                  <BigButton fullWidth
                    variant={showAdd === 'ingredient' ? 'primary' : 'secondary'}
                    onClick={() => openAdd('ingredient')}
                  >
                    {showAdd === 'ingredient' ? '✕ 닫기' : '🥦 재료'}
                  </BigButton>
                  <BigButton fullWidth
                    variant={showAdd === 'seasoning' ? 'primary' : 'secondary'}
                    onClick={() => openAdd('seasoning')}
                  >
                    {showAdd === 'seasoning' ? '✕ 닫기' : '🧂 조미료'}
                  </BigButton>
                </div>
              </div>

              {/* 조리 중 배치 추가 패널 */}
              {showAdd && (
                <div className="bg-white rounded-3xl p-6 flex flex-col">
                  <p className="font-bold text-cocoa text-xl mb-1">
                    {showAdd === 'ingredient' ? '🥦 재료 투입량' : '🧂 조미료 투입량'}
                  </p>
                  {elapsed > 0 && (
                    <p className="text-sm text-cocoa-soft mb-4">
                      ⏱ {formatMMSS(elapsed)} 시점으로 기록됩니다
                    </p>
                  )}

                  {showAdd === 'ingredient' && (
                    <IngList refs={draftIng} ingMap={ingMap} amounts={addAmounts}
                      onChange={(id, v) => setAddAmounts((p) => ({ ...p, [id]: v }))} />
                  )}
                  {showAdd === 'seasoning' && (
                    <SeaList refs={draftSea} amounts={addAmounts}
                      onChange={(id, v) => setAddAmounts((p) => ({ ...p, [id]: v }))} />
                  )}

                  <BigButton fullWidth onClick={handleBatchAdd}
                    disabled={!hasAnyAddAmt} className="mt-4">
                    지금 투입 기록하기
                  </BigButton>
                </div>
              )}

              {/* 조리 로그 */}
              {!showAdd && (
                <div className="bg-white rounded-3xl p-6 flex-1 overflow-y-auto scrollbar-hide">
                  <p className="font-bold text-cocoa text-xl mb-3">📋 조리 로그</p>
                  {(step.addedItems ?? []).length === 0 && (
                    <p className="text-cocoa-soft">아직 기록이 없어요</p>
                  )}
                  {(step.addedItems ?? []).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 py-2 border-b border-peach/30 last:border-0">
                      <span className="text-cocoa-soft text-sm w-14">{formatMMSS(item.atSecond)}</span>
                      <span>{item.emoji}</span>
                      <span className="text-cocoa">
                        {item.name} {formatAmount(item.amount, item.unit)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* ── 오른쪽: 타이머 ── */}
        {(started || meta.usesTimer) && (
          <div className="w-72 flex-shrink-0 flex flex-col items-center justify-center gap-6">
            <TimerCircle
              remainingSec={timer?.remainingSec ?? minutes * 60}
              totalSec={timer?.durationSec ?? minutes * 60}
              status={timer?.status ?? 'idle'}
              size={260}
            />
            {started && timer && (
              <div className="flex flex-col gap-3 w-full">
                <BigButton fullWidth
                  variant={timer.status === 'running' ? 'secondary' : 'primary'}
                  onClick={handlePause}
                >
                  {timer.status === 'running' ? '⏸ 일시정지' : '▶ 재개'}
                </BigButton>
                <BigButton fullWidth variant="ghost" onClick={handleFinish}>
                  ✓ 단계 완료
                </BigButton>
              </div>
            )}
          </div>
        )}
      </div>

      {!started && (
        <div className="px-8 pb-6">
          <BigButton variant="ghost" onClick={() => useMakerStore.getState().goPhase('method-select')}>
            ← 조리법 변경
          </BigButton>
        </div>
      )}

      <TimerAlertModal timerId={timerId} onClose={() => {}} />
    </div>
  )
}
