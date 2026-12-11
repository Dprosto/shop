import { getAsset } from '../../../utils/getAsset'

const STATS = [
  ['200+', 'International Brands'],
  ['2,000+', 'High-Quality Products'],
  ['30,000+', 'Happy Customers'],
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f2f0f1] md:max-lg:grid md:max-lg:grid-cols-[1.15fr_1fr] md:max-lg:items-center lg:min-h-[663px]">
      <img src={getAsset('hero')} alt="" className="absolute inset-0 hidden size-full object-cover object-top lg:block" />
      <div className="container-shop relative pt-10 md:max-lg:py-10 lg:pt-[98px]">
        <div className="mx-auto max-w-[585px] lg:mx-0 lg:w-1/2">
          <h1 className="heading-shop max-w-[550px] text-[36px] lg:text-[clamp(44px,4.45vw,64px)]">Find clothes that matches your style</h1>
          <p className="my-5 max-w-[545px] text-sm leading-relaxed text-muted lg:my-8 lg:text-base">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
          </p>
          <a href="/shop" className="pill-black min-h-[52px] w-full lg:w-[210px]">Shop Now</a>
          <dl className="mt-6 grid grid-cols-3 gap-2 text-center lg:mt-12 lg:gap-0 lg:text-left">
            {STATS.map(([value, label]) => (
              <div key={label} className="lg:border-r lg:border-line lg:px-3 lg:first:pl-0 lg:last:border-0 lg:last:pr-0">
                <dt className="text-[clamp(21px,6vw,24px)] font-bold lg:text-[clamp(30px,2.8vw,40px)]">{value}</dt>
                <dd className="text-xs text-balance text-muted lg:text-sm xl:text-base">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[450px] md:max-lg:self-end lg:absolute lg:inset-0 lg:max-w-none lg:pointer-events-none">
        <img src={getAsset('hero-mobile')} alt="Two models wearing black jackets" className="block w-full lg:hidden" />
        <img src={getAsset('sparkle')} alt="" className="absolute right-[5.5%] top-[12%] w-[19%] max-w-[104px] lg:top-[14%] lg:right-4 lg:w-15 xl:right-[6%] xl:w-[104px]" />
        <img src={getAsset('sparkle')} alt="" className="absolute left-[7%] top-[35%] w-[11%] max-w-14 lg:left-[52%] lg:top-[45%]" />
      </div>
    </section>
  )
}
