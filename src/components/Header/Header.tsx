import { Search, ShoppingCart, User, Heart, Menu, ChevronDown, MapPin, Bell, Package } from 'lucide-react'
import { useState } from 'react'
import SearchBar from './SearchBar'
import CategoryNav from './CategoryNav'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary-500 to-emerald-500 shadow-xl">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-800 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 animate-pulse-slow">
              <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
              <p className="font-medium">🚚 FREE shipping on orders over $50</p>
            </div>
            <span className="hidden md:inline text-primary-200">|</span>
            <p className="hidden md:flex items-center gap-1">
              <Bell size={14} />
              <span>Get 10% off your first order!</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-primary-100 transition-colors">
              <MapPin size={16} />
              <span className="hidden sm:inline">Track Order</span>
            </button>
            <span className="text-primary-300">|</span>
            <button className="flex items-center gap-1 hover:text-primary-100 transition-colors">
              <Package size={16} />
              <span className="hidden sm:inline">Sell on Shoptoo</span>
            </button>
            <span className="text-primary-300 hidden md:inline">|</span>
            <button className="hidden md:flex items-center gap-1 hover:text-primary-100 transition-colors">
              <span>Help Center</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white/95 backdrop-blur-md py-4 px-4 md:px-6">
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
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-2xl">S</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-emerald-600 bg-clip-text text-transparent">
                    Shoptoo!
                  </h1>
                  <p className="text-xs text-gray-500 hidden md:block">Your Happy Shopping Place</p>
                </div>
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="flex-1 max-w-2xl mx-8 hidden lg:block">
              <SearchBar />
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-3 md:gap-6">
              <button className="hidden md:flex items-center gap-2 p-2 rounded-lg hover:bg-primary-50 transition-all group">
                <div className="relative">
                  <User size={22} className="text-primary-600 group-hover:scale-110 transition-transform" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full animate-ping opacity-75"></div>
                </div>
                <div className="hidden lg:block">
                  <span className="text-sm font-medium text-gray-700">Account</span>
                  <ChevronDown size={14} className="inline ml-1" />
                </div>
              </button>
              
              <button className="relative p-2 rounded-lg hover:bg-primary-50 transition-all group">
                <Heart size={22} className="text-gray-700 group-hover:text-red-500 transition-colors" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                  3
                </span>
              </button>
              
              <button className="relative p-2 rounded-lg hover:bg-primary-50 transition-all group">
                <ShoppingCart size={22} className="text-gray-700 group-hover:text-primary-600 transition-colors" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-accent-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                  5
                </span>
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
      <CategoryNav isOpen={isMenuOpen} />
    </header>
  )
}