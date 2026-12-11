import { Mail } from 'lucide-react'
import { useState } from 'react'

export function Newsletter() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  return (
    <section id="newsletter" className="container-shop relative z-10 grid gap-6 rounded-[20px] bg-black px-6 py-8 text-white lg:grid-cols-[1fr_349px] lg:items-center lg:gap-12 lg:px-16 lg:py-9">
      <h2 className="heading-shop max-w-[560px] text-[32px] leading-none lg:text-[40px]">Stay upto date about our latest offers</h2>
      <form className="grid gap-3" onSubmit={event => {
        event.preventDefault()
        setIsSubmitted(true)
      }}>
        <label className="flex min-h-11 items-center gap-3 rounded-full bg-white px-4 text-muted">
          <Mail className="size-5 shrink-0" aria-hidden="true" />
          <input type="email" name="email" required aria-label="Email address" placeholder="Enter your email address"
            className="min-w-0 flex-1 text-sm text-black lg:text-base" onChange={() => setIsSubmitted(false)} />
        </label>
        <button className="pill bg-white text-black hover:bg-surface">Subscribe to Newsletter</button>
        {isSubmitted && <p role="status" className="text-sm">Newsletter signup is unavailable in this demo.</p>}
      </form>
    </section>
  )
}
