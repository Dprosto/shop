import { useEffect, useState } from 'react'
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs'
import { PRODUCTS } from '../../constants/products.constants'
import type { ICartItem } from '../../types/product.types'
import { getCartItemKey } from '../../utils/getCartItemKey'
import { readCart } from '../../utils/readCart'
import { saveCart } from '../../utils/saveCart'
import { subscribeCart } from '../../utils/subscribeCart'
import { CartItemList } from './CartItemList/CartItemList'
import { OrderSummary } from './OrderSummary/OrderSummary'

export function CartPage() {
  const [items, setItems] = useState(readCart)
  const [hasSaveError, setHasSaveError] = useState(false)
  const subtotal = items.reduce((total, item) => {
    const price = PRODUCTS.find(product => product.id === item.productId)?.price ?? 0
    return total + price * item.quantity
  }, 0)

  useEffect(() => subscribeCart(() => setItems(readCart())), [])

  function handleChange(item: ICartItem, quantity: number) {
    const key = getCartItemKey(item)
    const current = readCart()
    const updated = quantity
      ? current.map(entry => getCartItemKey(entry) === key ? { ...entry, quantity } : entry)
      : current.filter(entry => getCartItemKey(entry) !== key)
    const isSaved = saveCart(updated)
    setHasSaveError(!isSaved)
  }

  return (
    <div className="container-shop">
      <Breadcrumbs trail={[{ label: 'Cart' }]} />
      <h1 className="heading-shop mb-5 text-[32px] lg:mb-6 lg:text-[40px]">Your cart</h1>
      {hasSaveError && <p role="alert" className="mb-4 text-sm">Could not save your cart. Please try again.</p>}
      {items.length ? (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
          <CartItemList items={items} onChange={handleChange} />
          <OrderSummary subtotal={subtotal} />
        </div>
      ) : <div className="rounded-[20px] border border-line p-6"><p className="mb-4">Your cart is empty.</p><a className="pill-black" href="/shop">Continue shopping</a></div>}
    </div>
  )
}
