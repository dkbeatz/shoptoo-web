import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from '../Header/Header'
import Footer from './Footer'
import CartDrawer from '../cart/CartDrawer'
import WishlistDrawer from '../wishlist/WishlistDrawer'
import AuthModal from '../auth/AuthModal'
import { useAbandonedCart } from '../../hooks/useAbandonedCart'

export default function AppLayout() {
  const location = useLocation()
  useAbandonedCart()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Toaster position="top-center" />
      <Header />
      <main className="w-full max-w-[100vw] overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />
    </div>
  )
}
