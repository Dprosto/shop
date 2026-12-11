import { formatPrice } from '../../../utils/formatPrice'

interface IPriceBlockProps {
  price: number
  oldPrice?: number
}

export function PriceBlock({ price, oldPrice }: IPriceBlockProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-bold">
      <span>{formatPrice(price)}</span>
      {oldPrice !== undefined && (
        <>
          <del className="text-neutral-500">{formatPrice(oldPrice)}</del>
          <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-medium text-red-700 lg:text-xs">
            -{Math.round((1 - price / oldPrice) * 100)}%
          </span>
        </>
      )}
    </div>
  )
}
