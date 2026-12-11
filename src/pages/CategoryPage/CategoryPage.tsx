import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs'
import { MAX_PRICE, PAGE_SIZE } from '../../constants/filters.constants'
import { filterProducts } from '../../utils/filterProducts'
import { readFilters } from '../../utils/readFilters'
import { FiltersContent } from './FiltersContent/FiltersContent'
import { FiltersOverlay } from './FiltersOverlay/FiltersOverlay'
import { FiltersSidebar } from './FiltersSidebar/FiltersSidebar'
import { ProductGrid } from './ProductGrid/ProductGrid'

function getCollectionTitle(params: URLSearchParams) {
  if (params.get('q')?.trim()) return 'Search results'
  if (params.has('sale')) return 'On Sale'
  if (params.get('collection') === 'new') return 'New Arrivals'
  if (params.get('collection') === 'top') return 'Top Selling'
  return 'Shop'
}

export function CategoryPage() {
  const params = new URLSearchParams(window.location.search)
  const filters = readFilters(params)
  const [draft, setDraft] = useState(filters)
  const products = filterProducts(params, filters)
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE))
  const page = Math.min(totalPages, Math.max(1, Math.trunc(Number(params.get('page'))) || 1))
  const start = (page - 1) * PAGE_SIZE
  const title = filters.style || filters.category || getCollectionTitle(params)

  function getPageLink(number: number) {
    const next = new URLSearchParams(params)
    next.set('page', String(number))
    return `/shop?${next}`
  }

  function handleApply() {
    const next = new URLSearchParams(params)
    next.delete('page')
    Object.entries(draft).forEach(([name, value]) => {
      if (!value || (name === 'max' && value === MAX_PRICE)) next.delete(name)
      else next.set(name, String(value))
    })
    window.location.assign(`/shop?${next}`)
  }

  function handleSort(value: string) {
    params.set('sort', value)
    params.delete('page')
    window.location.assign(`/shop?${params}`)
  }

  return (
    <div className="container-shop">
      <Breadcrumbs trail={[{ label: title }]} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[295px_minmax(0,1fr)]">
        <FiltersSidebar><FiltersContent draft={draft} onChange={setDraft} onApply={handleApply} /></FiltersSidebar>
        <section>
          <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:flex sm:flex-wrap lg:mb-5">
            <h1 className="mr-auto text-2xl font-bold lg:text-[32px]">{title}</h1>
            <p className="text-right text-sm text-muted lg:text-base">Showing {products.length ? start + 1 : 0}–{Math.min(start + PAGE_SIZE, products.length)} of {products.length} Products</p>
            <label className="flex items-center gap-1 text-sm text-muted lg:text-base">
              <span className="hidden lg:inline">Sort by:</span>
              <span className="relative">
                <select aria-label="Sort products" value={params.get('sort') ?? 'popular'} className="appearance-none pr-5 text-black" onChange={event => handleSort(event.target.value)}>
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-black" aria-hidden="true" />
              </span>
            </label>
            <FiltersOverlay onOpen={() => setDraft(filters)}><FiltersContent draft={draft} onChange={setDraft} onApply={handleApply} /></FiltersOverlay>
          </div>
          <ProductGrid products={products.slice(start, start + PAGE_SIZE)} />
          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-7 flex items-center justify-between gap-2 border-t border-line pt-5 text-sm max-sm:[&>.pill-outline]:px-3">
              {page > 1 ? (
                <a href={getPageLink(page - 1)} className="pill-outline"><ArrowLeft className="size-4" aria-hidden="true" /> Previous</a>
              ) : (
                <button disabled className="pill-outline"><ArrowLeft className="size-4" aria-hidden="true" /> Previous</button>
              )}
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(number => (
                  <a key={number} href={getPageLink(number)} aria-current={page === number ? 'page' : undefined}
                    className="grid size-9 place-items-center rounded-lg aria-[current=page]:bg-surface">{number}</a>
                ))}
              </div>
              {page < totalPages ? (
                <a href={getPageLink(page + 1)} className="pill-outline">Next <ArrowRight className="size-4" aria-hidden="true" /></a>
              ) : (
                <button disabled className="pill-outline">Next <ArrowRight className="size-4" aria-hidden="true" /></button>
              )}
            </nav>
          )}
        </section>
      </div>
    </div>
  )
}
