import { useState } from 'react'
import type { IProduct } from '../../../types/product.types'
import { ReviewsSection } from '../ReviewsSection/ReviewsSection'

const TABS = ['Product Details', 'Rating & Reviews', 'FAQs']

export function Tabs({ product }: { product: IProduct }) {
  const [active, setActive] = useState(1)

  return (
    <div className="mt-10 lg:mt-16">
      <div className="grid grid-cols-3 border-b border-line" aria-label="Product information">
        {TABS.map((tab, index) => (
          <button key={tab} type="button" aria-pressed={active === index} onClick={() => setActive(index)}
            className="-mb-px border-b border-transparent pb-4 text-sm text-muted aria-pressed:border-black aria-pressed:text-black lg:text-xl">{tab}</button>
        ))}
      </div>
      {active === 0 && <p className="py-6 text-muted">{product.name} · {product.category} · {product.style}</p>}
      {active === 1 && <ReviewsSection hasReviews={product.id === 'oneLife'} />}
      {active === 2 && <p className="py-6 text-muted">Available sizes are listed above. Select a size and color before adding the item to your cart.</p>}
    </div>
  )
}
