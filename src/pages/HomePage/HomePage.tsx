import { ProductCollection } from '../../components/product/ProductCard/ProductCollection'
import { NEW_ARRIVALS, TOP_SELLING } from '../../constants/products.constants'
import { BrandsStrip } from './BrandsStrip/BrandsStrip'
import { BrowseByStyle } from './BrowseByStyle/BrowseByStyle'
import { HappyCustomers } from './HappyCustomers/HappyCustomers'
import { Hero } from './Hero/Hero'

export function HomePage() {
  return (
    <>
      <Hero />
      <BrandsStrip />
      <div className="container-shop">
        <div id="new-arrivals" className="border-b border-line py-10 lg:py-16">
          <ProductCollection title="New Arrivals" ids={NEW_ARRIVALS} href="/shop?collection=new" />
        </div>
        <div className="py-10 lg:py-16">
          <ProductCollection title="Top Selling" ids={TOP_SELLING} href="/shop?collection=top" />
        </div>
        <BrowseByStyle />
        <div className="mt-12 lg:mt-20"><HappyCustomers /></div>
      </div>
    </>
  )
}
