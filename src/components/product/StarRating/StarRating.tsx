import { Star } from 'lucide-react'

interface IStarRatingProps {
  rating: number
  showScore?: boolean
}

export function StarRating({ rating, showScore = true }: IStarRatingProps) {
  return (
    <span className="inline-flex items-center gap-2 text-xs lg:text-sm" role="img" aria-label={`Rated ${rating} out of 5`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.min(1, Math.max(0, rating - index))

          return (
            <span key={index} className="relative">
              <Star className={`size-3.5 fill-current lg:size-[18px] ${fill === 1 ? 'text-[#ffc633]' : 'text-neutral-300'}`} />
              {fill > 0 && fill < 1 && (
                <Star className="absolute inset-0 size-3.5 fill-current text-[#ffc633] lg:size-[18px]"
                  style={{ clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)` }} />
              )}
            </span>
          )
        })}
      </span>
      {showScore && <span aria-hidden="true">{rating.toFixed(1)}/<span className="text-muted">5</span></span>}
    </span>
  )
}
