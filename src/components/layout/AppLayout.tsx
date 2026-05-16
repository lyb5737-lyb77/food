import { Outlet } from 'react-router-dom'
import { TopBar } from './TopBar'
import { MiniTimerBar } from './MiniTimerBar'
import { useTimerTick } from '../../hooks/useTimerTick'
import { useFontScale } from '../../hooks/useFontScale'

export const AppLayout = () => {
  useTimerTick()
  useFontScale()

  return (
    <div className="flex flex-col w-screen h-screen bg-cream overflow-hidden">
      <TopBar
        right={
          <a href="/settings" className="w-12 h-12 rounded-2xl bg-peach/60 flex items-center justify-center text-2xl hover:bg-peach transition">
            ⚙️
          </a>
        }
      />
      <MiniTimerBar />
      <div className="flex-1 overflow-auto scrollbar-hide">
        <Outlet />
      </div>
    </div>
  )
}
