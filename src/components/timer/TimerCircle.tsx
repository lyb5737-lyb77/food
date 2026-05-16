import { formatMMSS } from '../../lib/time'

interface Props {
  remainingSec: number
  totalSec: number
  status: string
  size?: number
}

export const TimerCircle = ({ remainingSec, totalSec, status, size = 220 }: Props) => {
  const r = (size / 2) - 16
  const circ = 2 * Math.PI * r
  const progress = totalSec > 0 ? Math.max(0, remainingSec / totalSec) : 0
  const dash = progress * circ
  const isFinished = status === 'finished'
  const isRunning  = status === 'running'

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#FFD6A5" strokeWidth={14} />
        <circle
          cx={size/2} cy={size/2} r={r}
          fill="none"
          stroke={isFinished ? '#FF6B6B' : isRunning ? '#FF8B6B' : '#FFE08C'}
          strokeWidth={14}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.5s linear, stroke 0.3s' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className={`font-black tabular-nums ${isFinished ? 'text-alert' : 'text-cocoa'}`}
          style={{ fontSize: size * 0.22 }}
        >
          {formatMMSS(remainingSec)}
        </span>
        <span className="text-cocoa-soft text-sm mt-1">
          {isFinished ? '⏰ 완료!' : isRunning ? '조리 중' : status === 'paused' ? '일시정지' : '대기 중'}
        </span>
      </div>
    </div>
  )
}
