import { Check } from 'lucide-react'
import type { IReview } from '../../../types/product.types'
import { StarRating } from '../StarRating/StarRating'

export function ReviewCard({ review }: { review: IReview }) {
  return (
    <article className="rounded-[20px] border border-line p-6 lg:p-8">
      <StarRating rating={review.rating} showScore={false} />
      <h3 className="mb-2 mt-3 flex items-center gap-1 font-bold lg:text-xl">
        {review.name}
        <span role="img" aria-label="Verified" className="grid size-4 place-items-center rounded-full bg-green-700 text-white">
          <Check className="size-3" aria-hidden="true" />
        </span>
      </h3>
      <p className="text-sm leading-relaxed text-muted lg:text-base">“{review.text}”</p>
      {review.date && <p className="mt-5 text-sm font-medium text-muted">Posted on {review.date}</p>}
    </article>
  )
}
