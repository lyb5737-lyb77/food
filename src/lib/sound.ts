// Web Audio API로 알림음 생성
const createBeep = (ctx: AudioContext, freq: number, dur: number, vol = 0.5) => {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.frequency.value = freq
  osc.type = 'sine'
  gain.gain.setValueAtTime(vol, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur)
  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + dur)
}

let audioCtx: AudioContext | null = null

const getCtx = (): AudioContext => {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

export type SoundId = 'bell' | 'ding' | 'cuckoo'

export const playSound = (soundId: SoundId) => {
  try {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    if (soundId === 'bell') {
      createBeep(ctx, 880, 0.3)
      setTimeout(() => createBeep(ctx, 1100, 0.3), 350)
      setTimeout(() => createBeep(ctx, 880, 0.5), 700)
    } else if (soundId === 'ding') {
      createBeep(ctx, 1200, 0.4)
    } else {
      createBeep(ctx, 660, 0.2)
      setTimeout(() => createBeep(ctx, 880, 0.2), 250)
      setTimeout(() => createBeep(ctx, 660, 0.4), 500)
    }
  } catch {
    // 오디오 미지원 환경 무시
  }
}

export const vibrate = (pattern: number | number[] = 200) => {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(pattern)
  }
}
