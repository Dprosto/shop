import { ProductCard } from '../../../components/product/ProductCard/ProductCard'
import type { IProduct } from '../../../types/product.types'

export function ProductGrid({ products }: { products: IProduct[] }) {
  if (!products.length) return <p className="rounded-[20px] bg-surface p-6 text-muted">No products match your filters.</p>
  return (
    <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-3 lg:gap-x-5 lg:gap-y-9">
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}
