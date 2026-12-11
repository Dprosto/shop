import { CART_STORAGE_KEY } from '../constants/cartItems.constants'
import { PRODUCTS, SIZES } from '../constants/products.constants'
import type { ICartItem } from '../types/product.types'

function isCartItem(value: unknown): value is ICartItem {
  return typeof value === 'object' && value !== null
    && 'productId' in value && PRODUCTS.some(product => product.id === value.productId)
    && 'color' in value && typeof value.color === 'string' && value.color.trim() !== ''
    && 'size' in value && typeof value.size === 'string' && SIZES.includes(value.size)
    && 'quantity' in value && typeof value.quantity === 'number'
    && Number.isSafeInteger(value.quantity) && value.quantity > 0
}

export function readCart(): ICartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    const items: unknown = stored === null ? [] : JSON.parse(stored)
    return Array.isArray(items) ? items.filter(isCartItem) : []
  } catch {
    return []
  }
}
