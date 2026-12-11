import type { IProduct } from '../../../types/product.types'
import { getAsset } from '../../../utils/getAsset'
import { PriceBlock } from '../PriceBlock/PriceBlock'
import { StarRating } from '../StarRating/StarRating'

export function ProductCard({ product }: { product: IProduct }) {
  const image = getAsset(product.id)

  return (
    <article className="min-w-0">
      <a href={`/product/${product.id}`} className="group block">
        <div className="aspect-square overflow-hidden rounded-[20px] bg-[#f0eeed]">
          {image && <img src={image} alt="" loading="lazy" className="size-full object-cover" />}
        </div>
        <h3 className="mb-1 mt-2.5 text-base font-bold group-hover:underline lg:mt-4 lg:text-xl">{product.name}</h3>
      </a>
      <StarRating rating={product.rating} />
      <div className="mt-1 text-xl lg:text-2xl"><PriceBlock price={product.price} oldPrice={product.oldPrice} /></div>
    </article>
  )
}
