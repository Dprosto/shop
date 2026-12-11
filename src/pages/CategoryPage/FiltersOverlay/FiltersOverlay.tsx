import { SlidersHorizontal, X } from 'lucide-react'
import { useRef } from 'react'
import type { ReactNode } from 'react'

interface IFiltersOverlayProps {
  children: ReactNode
  onOpen: () => void
}

export function FiltersOverlay({ children, onOpen }: IFiltersOverlayProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  function handleOpen() {
    onOpen()
    dialog.current?.showModal()
  }

  return (
    <div className="justify-self-end lg:hidden">
      <button type="button" aria-label="Open filters" className="grid size-10 place-items-center rounded-full bg-surface" onClick={handleOpen}>
        <SlidersHorizontal className="size-5" aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-labelledby="filter-title" className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full overscroll-contain max-w-none overflow-auto rounded-t-[20px] bg-white p-5 backdrop:bg-black/50">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="filter-title" className="text-xl font-bold">Filters</h2>
          <button type="button" aria-label="Close filters" className="grid size-8 place-items-center" onClick={() => dialog.current?.close()}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </dialog>
    </div>
  )
}
