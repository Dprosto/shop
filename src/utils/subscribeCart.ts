import { CART_CHANGE_EVENT, CART_STORAGE_KEY } from '../constants/cartItems.constants'

export function subscribeCart(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key === CART_STORAGE_KEY || event.key === null) onChange()
  }

  window.addEventListener(CART_CHANGE_EVENT, onChange)
  window.addEventListener('pageshow', onChange)
  window.addEventListener('storage', handleStorage)
  return () => {
    window.removeEventListener(CART_CHANGE_EVENT, onChange)
    window.removeEventListener('pageshow', onChange)
    window.removeEventListener('storage', handleStorage)
  }
}
