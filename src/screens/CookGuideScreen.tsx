import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useRecipeStore } from '../store/useRecipeStore'
import { useTimerStore } from '../store/useTimerStore'
import { TimerCircle } from '../components/timer/TimerCircle'
import { TimerAlertModal } from '../components/timer/TimerAlertModal'
import { BigButton } from '../components/common/BigButton'
import { formatAmount } from '../lib/time'
import { METHOD_META } from '../data/methods'

export const CookGuideScreen = () => {
  const { id } = useParams<{ id: string }>()
  const nav    = useNavigate()
  const recipe = useRecipeStore((s) => s.getById(id ?? ''))
  const { timers, create, start, pause, resume } = useTimerStore()

  const [stepIdx,  setStepIdx]  = useState(0)
  const [timerId,  setTimerId]  = useState<string | null>(null)

  const step   = recipe?.guide[stepIdx]
  const meta   = step ? METHOD_META[step.method] : null
  const timer  = timerId ? timers[timerId] : null
  const total  = recipe?.guide.length ?? 0

  // 단계 변경 시 타이머 자동 생성
  useEffect(() => {
    if (!step || step.timerSec === 0) {
      setTimerId(null)
      return
    }
    const id = create({
      label: `${meta?.label ?? ''} 타이머`,
      durationSec: step.timerSec,
      contextEvents: step.timingEvents,
    })
    setTimerId(id)
  }, [stepIdx])

  const handleNext = () => {
    if (stepIdx < total - 1) setStepIdx((i) => i + 1)
    else nav(`/cook/${id}/finish`)
  }

  const handlePrev = () => setStepIdx((i) => Math.max(0, i - 1))

  if (!recipe || !step) return (
    <div className="flex items-center justify-center h-full">
      <p className="text-2xl text-cocoa-soft">레시피를 찾을 수 없어요</p>
    </div>
  )

  return (
    <div className="flex flex-col h-full">
      {/* 진행 상태 */}
      <div className="px-8 pt-5 pb-3 flex items-center gap-4 border-b border-peach/30 bg-white/70">
        <button onClick={() => nav(`/recipes/${id}`)} className="text-2xl text-cocoa-soft hover:text-cocoa">←</button>
        <div className="flex gap-1.5 flex-1">
          {recipe.guide.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full flex-1 transition-colors ${
                i < stepIdx ? 'bg-coral' : i === stepIdx ? 'bg-butter' : 'bg-peach'
              }`}
            />
          ))}
        </div>
        <span className="text-lg font-bold text-cocoa whitespace-nowrap">{stepIdx + 1} / {total}</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* 메인 가이드 */}
        <div className="flex-1 flex flex-col p-8 gap-6 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-6"
            >
              {/* 단계 제목 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-coral text-white rounded-3xl flex items-center justify-center font-black text-2xl">
                  {stepIdx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-4xl">{meta?.emoji}</span>
                    <h2 className="text-4xl font-black text-cocoa">{step.title}</h2>
                  </div>
                </div>
              </div>

              {/* 지시문 */}
              <div className="bg-white rounded-4xl p-8">
                <p className="text-3xl text-cocoa leading-relaxed font-medium">{step.instruction}</p>
              </div>

              {/* 이번 단계 넣을 것 */}
              {step.initialItems.length > 0 && (
                <div className="bg-peach/30 rounded-3xl p-6">
                  <p className="font-bold text-cocoa text-xl mb-4">🥘 지금 넣을 것</p>
                  <div className="flex flex-wrap gap-3">
                    {step.initialItems.map((item) => (
                      <span key={item.id} className="bg-white text-cocoa px-4 py-2 rounded-2xl text-lg font-semibold shadow-sm">
                        {item.emoji} {item.name} {formatAmount(item.amount, item.unit)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 타이밍 이벤트 */}
              {step.timingEvents.length > 0 && (
                <div className="bg-mint/30 rounded-3xl p-6">
                  <p className="font-bold text-cocoa text-xl mb-3">⏰ 타이밍 안내</p>
                  {step.timingEvents.map((e, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-mint/30 last:border-0">
                      <span className="text-lg">{e.emoji}</span>
                      <span className="text-cocoa">
                        {Math.floor(e.atSecond / 60)}분 {e.atSecond % 60 > 0 ? `${e.atSecond % 60}초` : ''} 후 — {e.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 타이머 패널 */}
        {step.timerSec > 0 && (
          <div className="w-72 flex-shrink-0 flex flex-col items-center justify-center gap-6 p-6 bg-white/50 border-l border-peach/30">
            <TimerCircle
              remainingSec={timer?.remainingSec ?? step.timerSec}
              totalSec={timer?.durationSec ?? step.timerSec}
              status={timer?.status ?? 'idle'}
              size={240}
            />
            {timer ? (
              <div className="flex flex-col gap-3 w-full">
                <BigButton
                  fullWidth
                  variant={timer.status === 'running' ? 'secondary' : 'primary'}
                  onClick={() => timer.status === 'running' ? pause(timerId!) : resume(timerId!)}
                >
                  {timer.status === 'running' ? '⏸ 일시정지' : '▶ 재개'}
                </BigButton>
              </div>
            ) : (
              <BigButton fullWidth onClick={() => timerId && start(timerId)}>
                ▶ 타이머 시작
              </BigButton>
            )}
          </div>
        )}
      </div>

      {/* 하단 네비게이션 */}
      <div className="px-8 py-5 flex gap-4 border-t border-peach/30 bg-white/70">
        <BigButton variant="ghost" onClick={handlePrev} disabled={stepIdx === 0}>
          ← 이전 단계
        </BigButton>
        <BigButton fullWidth onClick={handleNext}>
          {stepIdx < total - 1 ? '다음 단계 →' : '✓ 조리 완료!'}
        </BigButton>
      </div>

      <TimerAlertModal timerId={timerId} onClose={() => {}} />
    </div>
  )
}
