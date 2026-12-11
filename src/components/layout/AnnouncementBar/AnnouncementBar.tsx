import { X } from 'lucide-react'
import { useState } from 'react'

export function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true)
  if (!isOpen) return null

  return (
    <div className="bg-black text-white">
      <div className="container-shop relative flex min-h-9 items-center justify-center text-xs lg:min-h-[38px] lg:text-sm">
        <p>Sign up and get 20% off to your first order. <a className="font-medium underline underline-offset-2" href="#newsletter">Sign Up Now</a></p>
        <button type="button" className="absolute right-0 hidden size-7 place-items-center lg:grid" aria-label="Dismiss announcement" onClick={() => setIsOpen(false)}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
