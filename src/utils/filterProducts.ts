import { NEW_ARRIVALS, PRODUCTS, SIZES, TOP_SELLING } from '../constants/products.constants'
import type { IFilters } from '../types/filters.types'

export function filterProducts(params: URLSearchParams, filters: IFilters) {
  const query = params.get('q')?.trim().toLowerCase() ?? ''
  const collection = params.get('collection')
  const ids = collection === 'new' ? NEW_ARRIVALS : collection === 'top' ? TOP_SELLING : null
  const products = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(query) &&
    (!ids || ids.includes(product.id)) &&
    (!params.has('sale') || product.oldPrice !== undefined) &&
    (!filters.category || product.category === filters.category) &&
    (!filters.style || product.style === filters.style) &&
    (!filters.color || product.color === filters.color) &&
    (!filters.size || SIZES.includes(filters.size)) &&
    product.price >= filters.min && product.price <= filters.max,
  )
  const sort = params.get('sort')
  if (sort === 'price-asc') return products.sort((first, second) => first.price - second.price)
  if (sort === 'price-desc') return products.sort((first, second) => second.price - first.price)
  return products
}
