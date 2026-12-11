import { Trash2 } from 'lucide-react'
import { QuantityStepper } from '../../../../components/product/QuantityStepper/QuantityStepper'
import type { ICartItem, IProduct } from '../../../../types/product.types'
import { formatPrice } from '../../../../utils/formatPrice'
import { getAsset } from '../../../../utils/getAsset'

interface ICartItemProps {
  item: ICartItem
  product: IProduct
  onChange: (quantity: number) => void
}

export function CartItem({ item, product, onChange }: ICartItemProps) {
  const image = getAsset(product.id)

  return (
    <li className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 py-4 first:pt-0 last:pb-0 min-[430px]:grid-cols-[80px_minmax(0,1fr)_auto] lg:grid-cols-[124px_minmax(0,1fr)_auto] lg:gap-4 lg:py-6">
      <a href={`/product/${product.id}`} aria-label={product.name} className="aspect-square self-start overflow-hidden rounded-lg bg-[#f0eeed]">
        {image && <img src={image} alt="" className="size-full object-cover" />}
      </a>
      <div className="flex min-w-0 flex-col items-start wrap-anywhere">
        <a href={`/product/${product.id}`} className="font-bold leading-tight hover:underline lg:text-xl">{product.name}</a>
        <p className="mt-1 text-xs lg:text-sm">Size: <span className="text-muted">{item.size}</span></p>
        <p className="text-xs lg:text-sm">Color: <span className="text-muted">{item.color}</span></p>
        <p className="mt-auto pt-2 text-xl font-bold lg:text-2xl">{formatPrice(product.price)}</p>
      </div>
      <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 min-[430px]:col-span-1 min-[430px]:flex-col min-[430px]:items-end">
        <button type="button" className="grid size-7 place-items-center text-red-600" aria-label={`Remove ${product.name}`} onClick={() => onChange(0)}>
          <Trash2 className="size-5" aria-hidden="true" />
        </button>
        <QuantityStepper quantity={item.quantity} onChange={onChange} />
      </div>
    </li>
  )
}
