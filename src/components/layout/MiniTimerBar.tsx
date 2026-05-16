import { useTimerStore } from '../../store/useTimerStore'
import { formatMMSS } from '../../lib/time'
import { AnimatePresence, motion } from 'framer-motion'

export const MiniTimerBar = () => {
  const timers = useTimerStore((s) => s.timers)
  const running = Object.values(timers).filter((t) => t.status === 'running' || t.status === 'finished')

  return (
    <AnimatePresence>
      {running.length > 0 && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-butter/90 backdrop-blur-sm border-b border-peach overflow-hidden"
        >
          <div className="flex items-center gap-4 px-6 py-2 overflow-x-auto scrollbar-hide">
            {running.map((t) => (
              <div key={t.id} className="flex items-center gap-2 whitespace-nowrap">
                <span>{t.status === 'finished' ? '⏰' : '⏱️'}</span>
                <span className="text-cocoa font-bold text-lg">{formatMMSS(t.remainingSec)}</span>
                <span className="text-cocoa-soft text-sm">{t.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
