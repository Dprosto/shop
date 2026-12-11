const FOOTER_COLUMNS = [
  ['Company', 'About', 'Features', 'Works', 'Career'],
  ['Help', 'Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'],
  ['FAQ', 'Account', 'Manage Deliveries', 'Orders', 'Payments'],
  ['Resources', 'Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'],
]

const PAYMENTS = ['VISA', 'Mastercard', 'PayPal', 'Apple Pay', 'G Pay']

export function Footer() {
  return (
    <footer className="-mt-22 bg-surface pb-8 pt-30 lg:-mt-[90px] lg:pb-20 lg:pt-34">
      <div className="container-shop">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <a href="/" className="heading-shop text-[34px]">SHOP.CO</a>
            <p className="mt-4 max-w-60 text-sm leading-relaxed text-muted">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
          </div>
          {FOOTER_COLUMNS.map(([heading, ...items]) => (
            <section key={heading}>
              <h2 className="mb-4 text-sm font-medium uppercase tracking-[.18em] lg:text-base">{heading}</h2>
              <ul className="grid gap-3 text-sm text-muted lg:gap-4 lg:text-base">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-5 text-sm text-muted lg:mt-12 lg:flex-row">
          <p>Shop.co © 2000-2023, All Rights Reserved</p>
          <ul aria-label="Payment methods" className="flex flex-wrap justify-center gap-2">
            {PAYMENTS.map(payment => <li key={payment} className="rounded border border-line bg-white px-2 py-1 text-[10px] font-bold text-black">{payment}</li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
