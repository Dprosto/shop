import { CircleUserRound, Menu, Search, ShoppingCart } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { readCart } from '../../../utils/readCart'
import { subscribeCart } from '../../../utils/subscribeCart'

const NAV_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/shop?sale=1', label: 'On Sale' },
  { href: '/#new-arrivals', label: 'New Arrivals' },
  { href: '/#brands', label: 'Brands' },
]

function getCartQuantity() {
  return readCart().reduce((total, item) => total + item.quantity, 0)
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const cartQuantity = useSyncExternalStore(subscribeCart, getCartQuantity)

  return (
    <header className="container-shop relative border-b border-line">
      <div className="flex min-h-16 flex-wrap items-center gap-3 lg:min-h-24 lg:flex-nowrap lg:gap-8">
        <button type="button" className="grid size-7 place-items-center lg:hidden" aria-label="Menu" aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}><Menu aria-hidden="true" /></button>
        <a href="/" className="heading-shop mr-auto text-[27px] lg:mr-0 lg:text-[34px]">SHOP.CO</a>
        <nav aria-label="Main" className={`w-full gap-6 text-sm lg:order-0 lg:flex lg:w-auto lg:items-center lg:text-base ${isMenuOpen ? 'order-last grid pb-4' : 'hidden'}`}>
          {NAV_LINKS.map(link => <a key={link.href} className="whitespace-nowrap hover:underline" href={link.href}>{link.label}</a>)}
        </nav>
        <form action="/shop" role="search" className={`relative order-last w-full pb-3 lg:order-0 lg:block lg:flex-1 lg:pb-0 ${isSearchOpen ? 'block' : 'hidden'}`}>
          <input type="search" name="q" aria-label="Search for products" placeholder="Search for products..."
            className="min-h-12 w-full rounded-full bg-surface px-5 text-base" />
        </form>
        <button type="button" className="grid size-7 place-items-center lg:hidden" aria-label="Toggle search" aria-expanded={isSearchOpen}
          onClick={() => setIsSearchOpen(!isSearchOpen)}><Search aria-hidden="true" /></button>
        <a href="/cart" className="relative grid size-6 shrink-0 place-items-center"
          aria-label={`Cart, ${cartQuantity} ${cartQuantity === 1 ? 'item' : 'items'}`}>
          <ShoppingCart aria-hidden="true" />
          {cartQuantity > 0 && (
            <span aria-hidden="true" className="absolute -top-2 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-black px-1 text-[10px]/none font-bold tabular-nums text-white ring-1 ring-white">
              {cartQuantity > 99 ? '99+' : cartQuantity}
            </span>
          )}
        </a>
        <a href="#newsletter" aria-label="Sign up"><CircleUserRound aria-hidden="true" /></a>
      </div>
    </header>
  )
}
