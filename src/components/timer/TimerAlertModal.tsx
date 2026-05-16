import { motion, AnimatePresence } from 'framer-motion'
import { Mascot } from '../common/Mascot'
import { BigButton } from '../common/BigButton'
import { useTimerStore } from '../../store/useTimerStore'
import type { ID } from '../../types'

interface Props {
  timerId: ID | null
  onClose(): void
}

export const TimerAlertModal = ({ timerId, onClose }: Props) => {
  const { timers, addTime, remove } = useTimerStore()
  const timer = timerId ? timers[timerId] : null
  const open  = !!timer && timer.status === 'finished'

  const handleDone = () => {
    if (timerId) remove(timerId)
    onClose()
  }
  const handleAdd = (sec: number) => {
    if (timerId) addTime(timerId, sec)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(255,107,107,0.3)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="bg-cream rounded-4xl shadow-2xl p-10 w-full max-w-lg text-center"
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.6 }}
            >
              <Mascot mood="cheer" size={100} bounce />
            </motion.div>

            <h2 className="text-4xl font-black text-cocoa mt-4 mb-2">⏰ 완료!</h2>
            <p className="text-xl text-cocoa-soft mb-8">{timer?.label}</p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <BigButton variant="secondary" onClick={() => handleAdd(60)}>+1분</BigButton>
              <BigButton variant="secondary" onClick={() => handleAdd(180)}>+3분</BigButton>
              <BigButton variant="secondary" onClick={() => handleAdd(300)}>+5분</BigButton>
            </div>
            <BigButton fullWidth onClick={handleDone}>조리 완료 ✓</BigButton>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
