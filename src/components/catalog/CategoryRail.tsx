interface Props {
  categories: { id: string; label: string }[]
  selected: string
  onSelect(id: string): void
}

export const CategoryRail = ({ categories, selected, onSelect }: Props) => (
  <div className="flex flex-col gap-2 w-44 flex-shrink-0 overflow-y-auto scrollbar-hide pr-2">
    {categories.map((c) => (
      <button
        key={c.id}
        onClick={() => onSelect(c.id)}
        className={`text-left px-4 py-3 rounded-2xl text-lg font-semibold transition-colors cursor-pointer ${
          selected === c.id
            ? 'bg-coral text-white shadow-btn'
            : 'bg-white/70 text-cocoa hover:bg-peach/40'
        }`}
      >
        {c.label}
      </button>
    ))}
  </div>
)
