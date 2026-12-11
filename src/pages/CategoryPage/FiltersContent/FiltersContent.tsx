import { ChevronDown, ChevronRight } from 'lucide-react'
import { ColorPicker } from '../../../components/product/ColorPicker/ColorPicker'
import { SizePicker } from '../../../components/product/SizePicker/SizePicker'
import { CATEGORIES, FILTER_COLORS, FILTER_SIZES } from '../../../constants/filters.constants'
import { STYLES } from '../../../constants/products.constants'
import type { IFilters } from '../../../types/filters.types'
import { PriceRange } from '../PriceRange/PriceRange'

interface IFiltersContentProps {
  draft: IFilters
  onChange: (filters: IFilters) => void
  onApply: () => void
}

export function FiltersContent({ draft, onChange, onApply }: IFiltersContentProps) {
  return (
    <form onSubmit={event => { event.preventDefault(); onApply() }}>
      <div className="grid gap-3 border-y border-line py-5">
        {CATEGORIES.map(category => (
          <button key={category} type="button" aria-pressed={draft.category === category}
            className="flex items-center justify-between text-left text-muted aria-pressed:font-bold aria-pressed:text-black"
            onClick={() => onChange({ ...draft, category: draft.category === category ? '' : category })}>
            {category}<ChevronRight className="size-4" aria-hidden="true" />
          </button>
        ))}
      </div>
      <details open className="group border-b border-line py-5">
        <summary className="mb-4 flex list-none items-center justify-between text-xl font-bold [&::-webkit-details-marker]:hidden">
          Price <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <PriceRange min={draft.min} max={draft.max} onChange={(min, max) => onChange({ ...draft, min, max })} />
      </details>
      <details open className="group border-b border-line py-5">
        <summary className="mb-4 flex list-none items-center justify-between text-xl font-bold [&::-webkit-details-marker]:hidden">
          Colors <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ColorPicker colors={FILTER_COLORS} selected={draft.color} onChange={color => onChange({ ...draft, color: draft.color === color ? '' : color })} />
      </details>
      <details open className="group border-b border-line py-5">
        <summary className="mb-4 flex list-none items-center justify-between text-xl font-bold [&::-webkit-details-marker]:hidden">
          Size <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <SizePicker sizes={FILTER_SIZES} selected={draft.size} onChange={size => onChange({ ...draft, size: draft.size === size ? '' : size })} />
      </details>
      <details open className="group py-5">
        <summary className="mb-4 flex list-none items-center justify-between text-xl font-bold [&::-webkit-details-marker]:hidden">
          Dress Style <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="grid gap-3">
          {STYLES.map(style => (
            <button key={style} type="button" aria-pressed={draft.style === style}
              className="flex items-center justify-between text-left text-muted aria-pressed:font-bold aria-pressed:text-black"
              onClick={() => onChange({ ...draft, style: draft.style === style ? '' : style })}>
              {style}<ChevronRight className="size-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </details>
      <button className="pill-black min-h-12 w-full">Apply Filter</button>
    </form>
  )
}
