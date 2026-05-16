import { useEffect } from 'react'
import { useSettingsStore } from '../store/useSettingsStore'

const SCALE_MAP = { normal: 1, large: 1.15, xlarge: 1.3 }

export const useFontScale = () => {
  const fontScale = useSettingsStore((s) => s.settings.fontScale)
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--font-scale',
      String(SCALE_MAP[fontScale])
    )
  }, [fontScale])
}
