import { useState } from 'react'
import { getAsset } from '../../../utils/getAsset'

interface IProductGalleryProps {
  id: string
  name: string
}

export function ProductGallery({ id, name }: IProductGalleryProps) {
  const [selected, setSelected] = useState(0)
  const images = (id === 'oneLife' ? [id, 'oneLifeBack', 'oneLifeModel'] : [id]).map(getAsset).filter(Boolean)

  return (
    <div className={`grid gap-3 lg:gap-4 ${images.length > 1 ? 'lg:grid-cols-[minmax(90px,27%)_1fr]' : ''}`}>
      <div className={`relative aspect-square overflow-hidden rounded-[20px] bg-[#f0eeed] ${images.length > 1 ? 'lg:col-start-2 lg:row-start-1 lg:aspect-[444/530]' : ''}`}>
        {images[selected] && <img src={images[selected]} alt={name} className="absolute inset-0 size-full object-cover" />}
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 lg:col-start-1 lg:row-start-1 lg:grid-cols-1 lg:gap-4">
          {images.map((image, index) => (
            <button type="button" key={image} aria-label={`View photo ${index + 1}`} aria-pressed={selected === index}
              className="relative aspect-square overflow-hidden rounded-[16px] border border-transparent bg-surface aria-pressed:border-black lg:aspect-auto"
              onClick={() => setSelected(index)}>
              <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
