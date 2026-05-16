import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  onClick?(): void
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
  className?: string
  fullWidth?: boolean
}

const VARIANTS = {
  primary:   'bg-coral text-white shadow-btn hover:bg-coral-dark active:bg-coral-dark',
  secondary: 'bg-peach text-cocoa hover:bg-amber-200',
  danger:    'bg-alert text-white hover:opacity-90',
  ghost:     'bg-white/60 text-cocoa border-2 border-peach hover:bg-peach/30',
}

export const BigButton = ({ onClick, children, variant = 'primary', disabled, className = '', fullWidth }: Props) => (
  <motion.button
    whileTap={{ scale: disabled ? 1 : 0.96 }}
    onClick={onClick}
    disabled={disabled}
    className={`
      flex items-center justify-center gap-2 rounded-3xl font-bold
      min-h-[72px] px-8 text-xl transition-colors
      ${VARIANTS[variant]}
      ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
      ${fullWidth ? 'w-full' : ''}
      ${className}
    `}
  >
    {children}
  </motion.button>
)
