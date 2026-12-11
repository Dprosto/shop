import type { ICartItem } from '../types/product.types'

export function getCartItemKey({ productId, color, size }: ICartItem) {
  return JSON.stringify([productId, color, size])
}
