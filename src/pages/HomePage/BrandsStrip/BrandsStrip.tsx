const BRANDS = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein']

export function BrandsStrip() {
  return (
    <section id="brands" aria-label="Brands" className="bg-black py-6 text-white lg:py-9">
      <ul tabIndex={0} aria-label="Brands"
        className="container-shop scrollbar-hidden flex items-center gap-6 overflow-x-auto font-serif text-[26px] whitespace-nowrap sm:gap-8 lg:justify-between lg:overflow-visible lg:text-[42px]">
        {BRANDS.map(brand => (
          <li key={brand}
            className={`min-w-max shrink-0 basis-[34%] text-center sm:basis-[23%] lg:basis-auto ${brand === 'Calvin Klein' ? 'font-sans font-light tracking-tighter' : ''}`}>
            {brand}
          </li>
        ))}
      </ul>
    </section>
  )
}
