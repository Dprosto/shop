import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { ReviewCard } from '../../../components/product/ReviewCard/ReviewCard'
import { TESTIMONIALS } from '../../../constants/reviews.constants'

export function HappyCustomers() {
  const carousel = useRef<HTMLDivElement>(null)

  function handleScroll(direction: number) {
    const track = carousel.current
    if (!track) return
    const step = track.firstElementChild?.getBoundingClientRect().width ?? track.clientWidth
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap)
    track.scrollBy({ left: direction * (step + gap) })
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4 lg:mb-10">
        <h2 className="heading-shop text-[32px] lg:text-[48px]">Our happy customers</h2>
        <div className="flex shrink-0 gap-4 lg:hidden">
          <button type="button" aria-label="Previous testimonial" onClick={() => handleScroll(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next testimonial" onClick={() => handleScroll(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={carousel} className="grid auto-cols-[100%] grid-flow-col snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth motion-reduce:scroll-auto lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
        {TESTIMONIALS.map(review => <div key={review.name} className="min-w-0 snap-start [&>article]:h-full"><ReviewCard review={review} /></div>)}
      </div>
    </section>
  )
}
