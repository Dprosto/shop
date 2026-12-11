import { PRODUCTS } from '../../../constants/products.constants'
import { ProductCard } from './ProductCard'

interface IProductCollectionProps {
  title: string
  ids: string[]
  href?: string
}

export function ProductCollection({ title, ids, href }: IProductCollectionProps) {
  return (
    <section>
      <h2 className="heading-shop mb-8 text-center text-[32px] lg:mb-12 lg:text-[48px]">{title}</h2>
      <div className="scrollbar-hidden grid auto-cols-[47%] grid-flow-col gap-4 overflow-x-auto pb-2 sm:auto-cols-[31%] lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
        {ids.map(id => {
          const product = PRODUCTS.find(item => item.id === id)
          return product && <ProductCard key={id} product={product} />
        })}
      </div>
      {href && <div className="mt-5 text-center lg:mt-8"><a href={href} className="pill-outline w-full lg:w-[218px]">View All</a></div>}
    </section>
  )
}
