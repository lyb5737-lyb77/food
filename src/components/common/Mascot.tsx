import { motion } from 'framer-motion'

type Mood = 'happy' | 'think' | 'cheer' | 'sleep' | 'cook'

const FACES: Record<Mood, string> = {
  happy: '😊',
  think: '🤔',
  cheer: '🎉',
  sleep: '😴',
  cook:  '👨‍🍳',
}

interface Props {
  mood?: Mood
  size?: number
  bounce?: boolean
}

export const Mascot = ({ mood = 'cook', size = 120, bounce = false }: Props) => (
  <motion.div
    animate={bounce ? { y: [0, -12, 0] } : {}}
    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
    style={{ fontSize: size }}
    className="select-none leading-none"
  >
    {FACES[mood]}
  </motion.div>
)
