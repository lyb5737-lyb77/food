import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  open: boolean
  onClose?(): void
  title?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

const SIZE = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }

export const Modal = ({ open, onClose, title, children, size = 'md' }: Props) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{ background: 'rgba(107,79,58,0.4)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className={`bg-cream rounded-4xl shadow-2xl p-8 w-full ${SIZE[size]}`}
          onClick={(e) => e.stopPropagation()}
        >
          {title && (
            <h2 className="text-2xl font-bold text-cocoa mb-6 text-center">{title}</h2>
          )}
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)
