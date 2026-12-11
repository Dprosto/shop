import { ChevronRight } from 'lucide-react'

interface ICrumb {
  label: string
  href?: string
}

export function Breadcrumbs({ trail }: { trail: ICrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 mt-5 text-sm lg:mb-8 lg:mt-6 lg:text-base">
      <ol className="flex flex-wrap items-center gap-2.5">
        <li><a href="/" className="text-muted hover:underline">Home</a></li>
        {trail.map(({ label, href }) => (
          <li key={label} className="flex items-center gap-2.5">
            <ChevronRight className="size-4 text-muted" aria-hidden="true" />
            {href ? <a href={href} className="text-muted hover:underline">{label}</a> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
