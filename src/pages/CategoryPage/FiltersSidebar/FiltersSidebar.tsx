import { SlidersHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'

export function FiltersSidebar({ children }: { children: ReactNode }) {
  return (
    <aside className="hidden self-start rounded-[20px] border border-line p-6 lg:block">
      <h2 className="mb-5 flex items-center justify-between text-xl font-bold">
        Filters <SlidersHorizontal className="size-5 text-muted" aria-hidden="true" />
      </h2>
      {children}
    </aside>
  )
}
