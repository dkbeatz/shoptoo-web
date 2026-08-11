import { ShoppingCart, User, Heart, Menu, ChevronDown, MapPin, Bell, Package, LogOut } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import SearchBar from './SearchBar'
import CategoryNav from './CategoryNav'
import CartBadge from '../cart/CartBadge'
import { useUiStore } from '../../store/ui.store'
import { useAuthStore } from '../../store/auth.store'
import { useWishlistStore } from '../../store/wishlist.store'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false)
  const accountMenuRef = useRef<HTMLDivElement>(null)

  const openCart = useUiStore((s) => s.openCart)
  const openWishlist = useUiStore((s) => s.openWishlist)
  const openAuth = useUiStore((s) => s.openAuth)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const wishlistCount = useWishlistStore((s) => s.items.length)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setIsAccountMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const comingSoon = (label: string) => () => toast(`${label} — coming soon`, { icon: '🚧' })

  return (
    <header className="sticky top-0 z-50 bg-[#91E92E] shadow-xl">
      {/* Top Notification Bar */}
     <div className="bg-[#91E92E] text-white py-0.5 px-3">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1 text-xs">
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 animate-pulse-slow">
        <div className="w-1.5 h-1.5 bg-accent-400 rounded-full"></div>
        <p className="font-medium text-[11px]">🚚 FREE shipping on orders over $50</p>
      </div>
      <span className="hidden md:inline text-primary-200">|</span>
      <p className="hidden md:flex items-center gap-1 text-[11px]">
        <Bell size={12} />
        <span>Get 10% off your first order!</span>
      </p>
    </div>

    <div className="flex items-center gap-2">
      <button onClick={comingSoon('Track Order')} className="flex items-center gap-1 text-black hover:text-primary-100 transition-colors py-1 px-2  text-xs">
        <MapPin size={14} />
        <span className="hidden sm:inline">Track Order</span>
      </button>

      <span className="text-primary-300">|</span>
      <Link to="/custom-request" className="flex items-center gap-1 text-black hover:text-primary-100 transition-colors py-0.5 px-2 text-xs">
        <Package size={14} />
        <span className="hidden sm:inline">Custom Request</span>
      </Link>
      <span className="text-primary-300 hidden md:inline">|</span>
      <button onClick={comingSoon('Help Center')} className="hidden md:flex items-center text-black gap-1 hover:text-primary-100 transition-colors py-0.5 px-2 text-xs">
        <span>Help Center</span>
        <ChevronDown size={12} />
      </button>
    </div>
  </div>
</div>


      {/* Main Header */}
      <div className="bg-white/95 backdrop-blur-md py-0 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo & Mobile Menu */}
            <div className="flex items-center gap-4 md:gap-8">
              <button
                className="lg:hidden p-2 hover:bg-primary-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu size={24} className="text-primary-600" />
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2">
                <div className="relative w-15 h-15">
                  <img
                    src="/logo_icon.png"
                    alt="Shoptoo Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="flex-1 max-w-2xl mx-8 hidden lg:block">
              <SearchBar />
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-3 md:gap-6">
              <div className="relative hidden md:block" ref={accountMenuRef}>
                <button
                  onClick={() => (user ? setIsAccountMenuOpen((o) => !o) : openAuth('login'))}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-primary-50 transition-all group"
                >
                  <div className="relative">
                    <User size={22} className="text-primary-600 group-hover:scale-110 transition-transform" />
                    {user && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full animate-ping opacity-75"></div>
                    )}
                  </div>
                  <div className="hidden lg:block">
                    <span className="text-sm font-medium text-gray-700">
                      {user ? `Hi, ${user.name.split(' ')[0]}` : 'Account'}
                    </span>
                    <ChevronDown size={14} className="inline ml-1" />
                  </div>
                </button>

                {isAccountMenuOpen && user && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                    <button
                      onClick={() => {
                        logout()
                        setIsAccountMenuOpen(false)
                        toast.success('Logged out')
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={openWishlist}
                className="relative p-2 rounded-lg hover:bg-primary-50 transition-all group"
              >
                <Heart size={22} className="text-gray-700 group-hover:text-red-500 transition-colors" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={openCart}
                className="relative p-2 rounded-lg hover:bg-primary-50 transition-all group"
              >
                <ShoppingCart size={22} className="text-gray-700 group-hover:text-primary-600 transition-colors" />
                <CartBadge />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="mt-4 lg:hidden">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <CategoryNav isOpen={isMenuOpen} onNavigate={() => setIsMenuOpen(false)} />
    </header>
  )
}
