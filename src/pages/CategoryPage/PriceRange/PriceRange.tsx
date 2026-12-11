import { MAX_PRICE } from '../../../constants/filters.constants'
import { formatPrice } from '../../../utils/formatPrice'
import './PriceRange.css'

interface IPriceRangeProps {
  min: number
  max: number
  onChange: (min: number, max: number) => void
}

export function PriceRange({ min, max, onChange }: IPriceRangeProps) {
  return (
    <>
      <div className="relative my-2 h-6">
        <div className="absolute inset-x-0 top-2.5 h-1.5 rounded-full bg-surface">
          <div className="absolute h-full rounded-full bg-black" style={{ left: `${min / MAX_PRICE * 100}%`, right: `${(1 - max / MAX_PRICE) * 100}%` }} />
        </div>
        <input aria-label="Minimum price" className="price-range__input absolute inset-0 w-full"
          type="range" min="0" max={MAX_PRICE} step="5" value={min}
          onChange={event => onChange(Math.min(Number(event.target.value), max - 5), max)} />
        <input aria-label="Maximum price" className="price-range__input absolute inset-0 w-full"
          type="range" min="0" max={MAX_PRICE} step="5" value={max}
          onChange={event => onChange(min, Math.max(Number(event.target.value), min + 5))} />
      </div>
      <div className="flex justify-between text-sm"><output>{formatPrice(min)}</output><output>{formatPrice(max)}</output></div>
    </>
  )
}
