import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs'
import { ProductCollection } from '../../components/product/ProductCard/ProductCollection'
import { RELATED_PRODUCTS } from '../../constants/products.constants'
import type { ICartItem, IProduct } from '../../types/product.types'
import { getCartItemKey } from '../../utils/getCartItemKey'
import { readCart } from '../../utils/readCart'
import { saveCart } from '../../utils/saveCart'
import { ProductGallery } from './ProductGallery/ProductGallery'
import { ProductInfo } from './ProductInfo/ProductInfo'
import { Tabs } from './Tabs/Tabs'

interface IProductPageProps {
  product: IProduct
}

export function ProductPage({ product }: IProductPageProps) {
  function handleAdd(item: ICartItem) {
    const items = readCart()
    const key = getCartItemKey(item)
    const index = items.findIndex(entry => getCartItemKey(entry) === key)
    const existing = items[index]

    if (existing) items[index] = { ...existing, quantity: existing.quantity + item.quantity }
    else items.push(item)

    return saveCart(items)
  }

  return (
    <div className="container-shop">
      <Breadcrumbs trail={[{ label: 'Shop', href: '/shop' }, { label: 'Men', href: '/shop' }, { label: product.category }]} />
      <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-10">
        <ProductGallery key={`gallery-${product.id}`} id={product.id} name={product.name} />
        <ProductInfo key={`info-${product.id}`} product={product} onAdd={handleAdd} />
      </div>
      <Tabs product={product} />
      <div className="mt-12 lg:mt-[72px]">
        <ProductCollection title="You might also like" ids={RELATED_PRODUCTS.filter(id => id !== product.id)} />
      </div>
    </div>
  )
}
