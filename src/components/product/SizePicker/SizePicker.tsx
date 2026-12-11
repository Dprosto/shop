interface ISizePickerProps {
  sizes: readonly string[]
  selected: string
  onChange: (size: string) => void
}

export function SizePicker({ sizes, selected, onChange }: ISizePickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map(size => (
        <button key={size} type="button" aria-pressed={size === selected}
          className="rounded-full bg-surface px-4 py-2 text-sm text-muted aria-pressed:bg-black aria-pressed:text-white lg:px-5"
          onClick={() => onChange(size)}>{size}</button>
      ))}
    </div>
  )
}
