import { useState } from 'react'
import { ColorPicker } from '../../../components/product/ColorPicker/ColorPicker'
import { PriceBlock } from '../../../components/product/PriceBlock/PriceBlock'
import { QuantityStepper } from '../../../components/product/QuantityStepper/QuantityStepper'
import { SizePicker } from '../../../components/product/SizePicker/SizePicker'
import { StarRating } from '../../../components/product/StarRating/StarRating'
import { FILTER_COLORS } from '../../../constants/filters.constants'
import { SIZES } from '../../../constants/products.constants'
import type { ICartItem, IProduct } from '../../../types/product.types'

const ONE_LIFE_COLORS = { Olive: '#4f4631', Green: '#314f4a', Navy: '#31344f' }

interface IProductInfoProps {
  product: IProduct
  onAdd: (item: ICartItem) => boolean
}

export function ProductInfo({ product, onAdd }: IProductInfoProps) {
  const [color, setColor] = useState(product.color)
  const [size, setSize] = useState('Large')
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState<boolean | null>(null)
  const shade = Object.entries(FILTER_COLORS).find(([name]) => name === product.color)?.[1] ?? '#4f4631'
  const colors: Readonly<Record<string, string>> = product.id === 'oneLife' ? ONE_LIFE_COLORS : { [product.color]: shade }

  function handleAdd() {
    setIsAdded(onAdd({ productId: product.id, color, size, quantity }))
  }

  return (
    <section>
      <h1 className="heading-shop mb-3 text-[32px] lg:text-[40px]">{product.name}</h1>
      <StarRating rating={product.rating} />
      <div className="my-3 text-2xl lg:text-[32px]"><PriceBlock price={product.price} oldPrice={product.oldPrice} /></div>
      <p className="border-b border-line pb-5 text-sm leading-relaxed text-muted lg:text-base">
        {product.id === 'oneLife'
          ? 'This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.'
          : `${product.name} from the ${product.style.toLowerCase()} collection.`}
      </p>
      <div className="border-b border-line py-5">
        <h2 className="mb-3 text-sm text-muted lg:text-base">Select Colors</h2>
        <ColorPicker colors={colors} selected={color} onChange={setColor} />
      </div>
      <div className="border-b border-line py-5">
        <h2 className="mb-3 text-sm text-muted lg:text-base">Choose Size</h2>
        <SizePicker sizes={SIZES} selected={size} onChange={setSize} />
      </div>
      <div className="mt-5 flex gap-3">
        <QuantityStepper quantity={quantity} onChange={setQuantity} />
        <button type="button" className="pill-black min-h-12 flex-1" onClick={handleAdd}>Add to Cart</button>
      </div>
      {isAdded && <p role="status" className="mt-3 text-sm">Added to cart. <a className="underline" href="/cart">View cart</a></p>}
      {isAdded === false && <p role="alert" className="mt-3 text-sm">Could not save your cart. Please try again.</p>}
    </section>
  )
}
