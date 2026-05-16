import { motion } from 'framer-motion'

interface Props {
  label: string
  emoji?: string
  selected?: boolean
  onClick?(): void
  size?: 'sm' | 'md' | 'lg'
}

const SIZE = {
  sm: 'px-3 py-2 text-base min-h-[48px]',
  md: 'px-4 py-3 text-lg min-h-[60px]',
  lg: 'px-5 py-4 text-xl min-h-[72px]',
}

export const Chip = ({ label, emoji, selected, onClick, size = 'md' }: Props) => (
  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`
      relative flex items-center gap-2 rounded-2xl font-semibold border-2 transition-all cursor-pointer
      ${SIZE[size]}
      ${selected
        ? 'bg-coral text-white border-coral shadow-btn'
        : 'bg-white text-cocoa border-peach hover:border-coral hover:bg-peach/30'
      }
    `}
  >
    {emoji && <span className="text-2xl">{emoji}</span>}
    <span>{label}</span>
    {selected && (
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute -top-1 -right-1 bg-white text-coral text-xs w-5 h-5 rounded-full flex items-center justify-center shadow"
      >
        ✓
      </motion.span>
    )}
  </motion.button>
)
