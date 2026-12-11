import { STYLES } from '../../../constants/products.constants'
import { getAsset } from '../../../utils/getAsset'

export function BrowseByStyle() {
  return (
    <section className="rounded-[20px] bg-surface px-6 py-9 lg:rounded-[40px] lg:px-16 lg:py-16">
      <h2 className="heading-shop mb-7 text-center text-[32px] lg:mb-14 lg:text-[48px]">Browse by dress style</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-8 lg:gap-5">
        {STYLES.map((style, index) => {
          const image = getAsset(style.toLowerCase())
          const imageLayout = style === 'Formal'
            ? 'max-w-[85%] object-right'
            : 'w-[65%] object-[center_8%] mask-l-from-85%'
          return (
            <a key={style} href={`/shop?style=${style}`} className={`relative isolate min-h-[190px] overflow-hidden rounded-[20px] bg-white p-5 text-2xl font-bold hover:underline lg:min-h-[289px] lg:px-9 lg:text-4xl ${index === 0 || index === 3 ? 'lg:col-span-3' : 'lg:col-span-5'}`}>
              {image && (
                <img src={image} alt="" loading="lazy"
                  className={`absolute inset-y-0 right-0 -z-10 h-full object-cover ${imageLayout}`} />
              )}
              {style}
            </a>
          )
        })}
      </div>
    </section>
  )
}
