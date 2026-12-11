import { CART_CHANGE_EVENT, CART_STORAGE_KEY } from '../constants/cartItems.constants'
import type { ICartItem } from '../types/product.types'

export function saveCart(items: ICartItem[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    return false
  }

  window.dispatchEvent(new Event(CART_CHANGE_EVENT))
  return true
}
