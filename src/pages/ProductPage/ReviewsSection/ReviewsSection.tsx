import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { ReviewCard } from '../../../components/product/ReviewCard/ReviewCard'
import { REVIEWS } from '../../../constants/reviews.constants'

export function ReviewsSection({ hasReviews }: { hasReviews: boolean }) {
  const [sort, setSort] = useState('featured')
  const [showAll, setShowAll] = useState(false)
  const [showReviewNotice, setShowReviewNotice] = useState(false)
  const reviews = hasReviews ? [...REVIEWS] : []
  if (sort === 'newest') reviews.reverse()
  if (sort === 'rating') reviews.sort((first, second) => second.rating - first.rating)

  return (
    <section className="pt-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold lg:text-2xl">All Reviews <span className="text-sm font-normal text-muted">({reviews.length})</span></h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select aria-label="Sort reviews" value={sort} onChange={event => setSort(event.target.value)} className="pill appearance-none bg-surface pr-9">
              <option value="featured">Featured</option>
              <option value="newest">Latest</option>
              <option value="rating">Highest rated</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
          </div>
          <button type="button" className="pill-black" onClick={() => setShowReviewNotice(true)}>Write a Review</button>
        </div>
      </div>
      {showReviewNotice && <p role="status" className="mb-4 text-sm text-muted">Review submission is unavailable in this demo.</p>}
      {reviews.length ? (
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {reviews.map((review, index) => (
            <div key={review.name} className={index >= 3 && !showAll ? 'hidden lg:block' : ''}><ReviewCard review={review} /></div>
          ))}
        </div>
      ) : <p className="text-muted">There are no reviews for this product yet.</p>}
      {reviews.length > 3 && !showAll && (
        <div className="mt-6 text-center lg:hidden"><button type="button" className="pill-outline" onClick={() => setShowAll(true)}>Load More Reviews</button></div>
      )}
    </section>
  )
}
