import type { ReactNode } from 'react'
import { AnnouncementBar } from '../AnnouncementBar/AnnouncementBar'
import { Footer } from '../Footer/Footer'
import { Header } from '../Header/Header'
import { Newsletter } from '../Newsletter/Newsletter'

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="mb-12 lg:mb-20">{children}</main>
      <Newsletter />
      <Footer />
    </>
  )
}
