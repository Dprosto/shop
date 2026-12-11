import { Minus, Plus } from 'lucide-react'

interface IQuantityStepperProps {
  quantity: number
  onChange: (quantity: number) => void
}

export function QuantityStepper({ quantity, onChange }: IQuantityStepperProps) {
  return (
    <div className="inline-flex items-center justify-between gap-2 rounded-full bg-surface px-2 lg:px-3">
      <button type="button" className="grid size-8 place-items-center" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>
        <Minus className="size-5" aria-hidden="true" />
      </button>
      <output className="min-w-4 text-center text-sm" aria-label="Quantity">{quantity}</output>
      <button type="button" className="grid size-8 place-items-center" aria-label="Increase quantity" onClick={() => onChange(quantity + 1)}>
        <Plus className="size-5" aria-hidden="true" />
      </button>
    </div>
  )
}
