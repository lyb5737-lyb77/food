import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppSettings, FontScale } from '../types'

interface SettingsState {
  settings: AppSettings
  setFontScale(scale: FontScale): void
  setSoundEnabled(v: boolean): void
  setSoundId(id: AppSettings['soundId']): void
  setVibrationEnabled(v: boolean): void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: {
        fontScale: 'normal',
        soundEnabled: true,
        soundId: 'bell',
        vibrationEnabled: true,
      },
      setFontScale: (fontScale) =>
        set((s) => ({ settings: { ...s.settings, fontScale } })),
      setSoundEnabled: (soundEnabled) =>
        set((s) => ({ settings: { ...s.settings, soundEnabled } })),
      setSoundId: (soundId) =>
        set((s) => ({ settings: { ...s.settings, soundId } })),
      setVibrationEnabled: (vibrationEnabled) =>
        set((s) => ({ settings: { ...s.settings, vibrationEnabled } })),
    }),
    { name: 'cooklog:settings' }
  )
)
