import { Check } from 'lucide-react'

interface IColorPickerProps {
  colors: Readonly<Record<string, string>>
  selected: string
  onChange: (color: string) => void
}

export function ColorPicker({ colors, selected, onChange }: IColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(colors).map(([name, value]) => (
        <button key={name} type="button" aria-label={name} aria-pressed={name === selected}
          className="grid size-9 place-items-center rounded-full border border-black/10 text-white"
          style={{ backgroundColor: value }} onClick={() => onChange(name)}>
          {name === selected && (
            <Check size={16} className={name === 'White' || name === 'Yellow' ? 'text-black' : undefined} aria-hidden="true" />
          )}
        </button>
      ))}
    </div>
  )
}
