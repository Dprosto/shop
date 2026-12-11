import { PRODUCTS } from '../../../constants/products.constants'
import type { ICartItem } from '../../../types/product.types'
import { getCartItemKey } from '../../../utils/getCartItemKey'
import { CartItem } from './CartItem/CartItem'

interface ICartItemListProps {
  items: ICartItem[]
  onChange: (item: ICartItem, quantity: number) => void
}

export function CartItemList({ items, onChange }: ICartItemListProps) {
  return (
    <ul className="divide-y divide-line rounded-[20px] border border-line p-3.5 lg:px-6 lg:py-5">
      {items.map(item => {
        const product = PRODUCTS.find(product => product.id === item.productId)
        return product && <CartItem key={getCartItemKey(item)} item={item} product={product} onChange={quantity => onChange(item, quantity)} />
      })}
    </ul>
  )
}
