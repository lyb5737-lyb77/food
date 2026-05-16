interface Props {
  value: number
  onChange(v: number): void
  min?: number
  max?: number
  step?: number
  unit?: string
}

export const Stepper = ({ value, onChange, min = 0, max = 9999, step = 10, unit }: Props) => {
  const dec = () => onChange(Math.max(min, value - step))
  const inc = () => onChange(Math.min(max, value + step))

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={dec}
        className="w-16 h-16 rounded-2xl bg-peach text-cocoa text-3xl font-bold flex items-center justify-center hover:bg-amber-200 active:scale-95 transition"
      >
        −
      </button>
      <div className="flex items-baseline gap-1 min-w-[100px] justify-center">
        <span className="text-4xl font-bold text-cocoa">{value}</span>
        {unit && <span className="text-lg text-cocoa-soft">{unit}</span>}
      </div>
      <button
        onClick={inc}
        className="w-16 h-16 rounded-2xl bg-coral text-white text-3xl font-bold flex items-center justify-center hover:bg-coral-dark active:scale-95 transition"
      >
        ＋
      </button>
    </div>
  )
}
