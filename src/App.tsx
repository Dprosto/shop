import { RootLayout } from './components/layout/RootLayout/RootLayout'
import { PRODUCTS } from './constants/products.constants'
import { CartPage } from './pages/CartPage/CartPage'
import { CategoryPage } from './pages/CategoryPage/CategoryPage'
import { HomePage } from './pages/HomePage/HomePage'
import { ProductPage } from './pages/ProductPage/ProductPage'

function getPage(pathname: string) {
  const path = pathname.replace(/\/$/, '')

  if (!path) return <HomePage />
  if (path === '/shop') return <CategoryPage />
  if (path === '/cart') return <CartPage />

  const productId = /^\/product\/([^/]+)$/.exec(path)?.[1]
  const product = PRODUCTS.find(item => item.id === productId)
  if (product) return <ProductPage product={product} />

  return (
    <div className="container-shop py-12">
      <h1 className="heading-shop mb-5 text-[32px]">Page not found</h1>
      <a href="/shop" className="pill-black">Browse products</a>
    </div>
  )
}

function App() {
  return <RootLayout>{getPage(window.location.pathname)}</RootLayout>
}

export default App
