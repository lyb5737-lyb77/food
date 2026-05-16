export const formatMMSS = (sec: number): string => {
  const s = Math.max(0, Math.round(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export const formatDuration = (sec: number): string => {
  if (sec < 60) return `${sec}초`
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return s > 0 ? `${m}분 ${s}초` : `${m}분`
}

export const formatAmount = (amount: number, unit: string): string => {
  if (unit === 'ml') {
    if (amount === 5)  return '1티스푼'
    if (amount === 15) return '1테이블스푼'
    return `${amount}ml`
  }
  if (unit === 'g')   return `${amount}g`
  if (unit === 'ea')  return `${amount}개`
  return `${amount}${unit}`
}

export const now = (): string => new Date().toISOString()
