import { useEffect } from 'react'
import { useTimerStore } from '../store/useTimerStore'

export const useTimerTick = () => {
  const tick = useTimerStore((s) => s.tick)
  useEffect(() => {
    const id = setInterval(tick, 500)
    return () => clearInterval(id)
  }, [tick])
}
