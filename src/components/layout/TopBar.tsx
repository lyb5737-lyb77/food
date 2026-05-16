import { useNavigate } from 'react-router-dom'

interface Props {
  title?: string
  showBack?: boolean
  right?: React.ReactNode
}

export const TopBar = ({ title = '🍳 오늘의 레시피', showBack, right }: Props) => {
  const nav = useNavigate()
  return (
    <div className="flex items-center justify-between px-6 h-20 bg-cream/95 backdrop-blur-sm border-b border-peach/50 flex-shrink-0">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => nav(-1)}
            className="w-12 h-12 rounded-2xl bg-peach/60 flex items-center justify-center text-2xl hover:bg-peach active:scale-95 transition"
          >
            ←
          </button>
        )}
        <h1 className="text-2xl font-black text-cocoa">{title}</h1>
      </div>
      {right}
    </div>
  )
}
