import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { formatPrice } from '../../../utils/formatPrice'

export function OrderSummary({ subtotal }: { subtotal: number }) {
  const [discountRate, setDiscountRate] = useState(0.2)
  const [promoMessage, setPromoMessage] = useState('')
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false)
  const discount = subtotal * discountRate
  const delivery = 15

  return (
    <section className="rounded-[20px] border border-line p-5 lg:p-6">
      <h2 className="mb-5 text-xl font-bold lg:text-2xl">Order Summary</h2>
      <dl className="grid gap-4 text-base lg:text-xl [&_dd]:min-w-0 [&_dd]:wrap-anywhere [&_dd]:text-right [&_div]:gap-3">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-bold">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">
            Discount (-{Math.round(discountRate * 100)}%)
          </dt>
          <dd className="font-bold text-red-600">-{formatPrice(discount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery Fee</dt>
          <dd className="font-bold">{formatPrice(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-4">
          <dt>Total</dt>
          <dd className="text-xl font-bold lg:text-2xl">
            {formatPrice(subtotal - discount + delivery)}
          </dd>
        </div>
      </dl>
      <form
        className="mt-5 flex gap-3"
        onSubmit={event => {
          event.preventDefault()
          const code = String(
            new FormData(event.currentTarget).get('promo') ?? ''
          )
            .trim()
            .toUpperCase()
          if (code === 'SHOP20') setDiscountRate(0.2)
          setPromoMessage(
            code === 'SHOP20'
              ? 'The 20% discount is applied.'
              : 'Invalid promo code.'
          )
        }}
      >
        <input
          required
          name="promo"
          aria-label="Promo code"
          placeholder="Add promo code"
          className="min-w-0 flex-1 rounded-full bg-surface px-4 text-sm lg:text-base"
        />
        <button className="pill-black px-5 min-[360px]:px-7">Apply</button>
      </form>
      {promoMessage && (
        <p
          role="status"
          className="mt-2 text-sm"
        >
          {promoMessage}
        </p>
      )}
      <button
        type="button"
        className="pill-black mt-5 min-h-12 w-full lg:min-h-15"
        onClick={() => setShowCheckoutNotice(true)}
      >
        Go to Checkout <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      {showCheckoutNotice && (
        <p
          role="status"
          className="mt-2 text-sm"
        >
          Checkout is unavailable in this demo.
        </p>
      )}
    </section>
  )
}
