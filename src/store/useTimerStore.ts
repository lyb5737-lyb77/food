import { create } from 'zustand'
import type { TimerInstance, GuideTimingEvent, ID } from '../types'
import { uuid } from '../lib/id'
import { playSound, vibrate } from '../lib/sound'

interface TimerCreateOpts {
  label: string
  durationSec: number
  ownerStepId?: ID
  contextEvents?: GuideTimingEvent[]
}

interface TimerState {
  timers: Record<ID, TimerInstance>
  activeTimerId: ID | null
  soundEnabled: boolean
  soundId: 'bell' | 'ding' | 'cuckoo'
  vibrationEnabled: boolean
  setSoundConfig(enabled: boolean, soundId: 'bell'|'ding'|'cuckoo', vibration: boolean): void
  create(opts: TimerCreateOpts): ID
  start(id: ID): void
  pause(id: ID): void
  resume(id: ID): void
  addTime(id: ID, sec: number): void
  finish(id: ID): void
  remove(id: ID): void
  tick(): void
}

export const useTimerStore = create<TimerState>()((set, get) => ({
  timers: {},
  activeTimerId: null,
  soundEnabled: true,
  soundId: 'bell',
  vibrationEnabled: true,

  setSoundConfig: (soundEnabled, soundId, vibrationEnabled) =>
    set({ soundEnabled, soundId, vibrationEnabled }),

  create: (opts) => {
    const id = uuid()
    const timer: TimerInstance = {
      id,
      label: opts.label,
      durationSec: opts.durationSec,
      remainingSec: opts.durationSec,
      status: 'idle',
      ownerStepId: opts.ownerStepId,
      contextEvents: opts.contextEvents ?? [],
      firedEventSeconds: [],
    }
    set((s) => ({ timers: { ...s.timers, [id]: timer } }))
    return id
  },

  start: (id) => {
    set((s) => {
      const t = s.timers[id]
      if (!t) return s
      return {
        timers: {
          ...s.timers,
          [id]: { ...t, status: 'running', startedAtEpoch: Date.now() },
        },
        activeTimerId: id,
      }
    })
  },

  pause: (id) => {
    set((s) => {
      const t = s.timers[id]
      if (!t || t.status !== 'running') return s
      const elapsed = t.startedAtEpoch
        ? (Date.now() - t.startedAtEpoch) / 1000
        : 0
      const remaining = Math.max(0, t.durationSec - elapsed)
      return {
        timers: {
          ...s.timers,
          [id]: { ...t, status: 'paused', remainingSec: remaining, durationSec: remaining, startedAtEpoch: undefined },
        },
      }
    })
  },

  resume: (id) => {
    set((s) => {
      const t = s.timers[id]
      if (!t || t.status !== 'paused') return s
      return {
        timers: {
          ...s.timers,
          [id]: { ...t, status: 'running', startedAtEpoch: Date.now() },
        },
        activeTimerId: id,
      }
    })
  },

  addTime: (id, sec) => {
    set((s) => {
      const t = s.timers[id]
      if (!t) return s
      const wasFinished = t.status === 'finished'
      const newDuration = (wasFinished ? 0 : t.durationSec) + sec
      return {
        timers: {
          ...s.timers,
          [id]: {
            ...t,
            durationSec: newDuration,
            remainingSec: newDuration,
            status: 'running',
            startedAtEpoch: Date.now(),
          },
        },
        activeTimerId: id,
      }
    })
  },

  finish: (id) => {
    set((s) => {
      const t = s.timers[id]
      if (!t) return s
      return {
        timers: { ...s.timers, [id]: { ...t, status: 'finished', remainingSec: 0 } },
      }
    })
    const { soundEnabled, soundId, vibrationEnabled } = get()
    if (soundEnabled) playSound(soundId)
    if (vibrationEnabled) vibrate([200, 100, 200])
  },

  remove: (id) => {
    set((s) => {
      const { [id]: _, ...rest } = s.timers
      return {
        timers: rest,
        activeTimerId: s.activeTimerId === id ? null : s.activeTimerId,
      }
    })
  },

  tick: () => {
    set((s) => {
      const now = Date.now()
      const updated: Record<ID, TimerInstance> = {}
      let anyChanged = false

      for (const [id, t] of Object.entries(s.timers)) {
        if (t.status !== 'running' || !t.startedAtEpoch) {
          updated[id] = t
          continue
        }
        const elapsed = (now - t.startedAtEpoch) / 1000
        const remaining = Math.max(0, t.durationSec - elapsed)

        // 타이밍 이벤트 발화 체크
        const firedEventSeconds = [...t.firedEventSeconds]
        for (const evt of t.contextEvents) {
          const elapsedFromEnd = t.durationSec - elapsed
          const atFromEnd = t.durationSec - evt.atSecond
          if (
            elapsedFromEnd <= atFromEnd + 1 &&
            !firedEventSeconds.includes(evt.atSecond)
          ) {
            firedEventSeconds.push(evt.atSecond)
            // 이벤트 발화는 tick 밖에서 처리 (토스트 등)
          }
        }

        if (remaining === 0 && t.remainingSec > 0) {
          updated[id] = { ...t, remainingSec: 0, status: 'finished', firedEventSeconds }
          anyChanged = true
          // finish 사이드이펙트 (소리/진동)는 아래서 처리
        } else {
          updated[id] = { ...t, remainingSec: remaining, firedEventSeconds }
          anyChanged = true
        }
      }

      if (!anyChanged) return s

      // 완료된 타이머 사이드이펙트
      for (const [id, t] of Object.entries(updated)) {
        const prev = s.timers[id]
        if (t.status === 'finished' && prev?.status === 'running') {
          const { soundEnabled, soundId, vibrationEnabled } = s
          if (soundEnabled) playSound(soundId)
          if (vibrationEnabled) vibrate([200, 100, 200])
        }
      }

      return { timers: updated }
    })
  },
}))
