import { MAX_PRICE } from '../constants/filters.constants'

export function readFilters(params: URLSearchParams) {
  const min = Math.max(0, Math.min(MAX_PRICE - 5, Number(params.get('min')) || 0))
  const max = Math.min(MAX_PRICE, Math.max(min + 5, Number(params.get('max') ?? MAX_PRICE) || MAX_PRICE))

  return {
    category: params.get('category') ?? '',
    min,
    max,
    color: params.get('color') ?? '',
    size: params.get('size') ?? '',
    style: params.get('style') ?? '',
  }
}
