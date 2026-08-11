import { Search, Sparkles, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { products } from '../../data/products'
import { useSearchStore } from '../../store/ui.store'

const trendingSearches = [
  'iPhone 15 Pro Max',
  'Air Jordan 1',
  'MacBook Air M3',
  'PlayStation 5',
  'Nike Air Force 1',
  'Samsung Galaxy S24',
]

const quickCategories = [
  { slug: 'electronics', icon: '📱', label: 'Electronics', color: 'bg-blue-50 text-blue-700' },
  { slug: 'fashion', icon: '👗', label: 'Fashion', color: 'bg-pink-50 text-pink-700' },
  { slug: 'home-kitchen', icon: '🏠', label: 'Home & Kitchen', color: 'bg-green-50 text-green-700' },
  { slug: 'beauty', icon: '💄', label: 'Beauty', color: 'bg-red-50 text-red-700' },
  { slug: 'sports', icon: '⚽', label: 'Sports', color: 'bg-orange-50 text-orange-700' },
  { slug: 'toys-games', icon: '🎮', label: 'Toys & Games', color: 'bg-purple-50 text-purple-700' },
]

export default function SearchBar() {
  const [search, setSearch] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const navigate = useNavigate()
  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches } =
    useSearchStore()

  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const runSearch = (query: string) => {
    const trimmed = query.trim()
    if (!trimmed) return
    addRecentSearch(trimmed)
    setShowSuggestions(false)
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  const liveMatches = search.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.brand.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 5)
    : []

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative group">
        {/* Main Search Container */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            runSearch(search)
          }}
          className="flex bg-white rounded-lg md:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-[#91E92E]"
        >
          {/* Search Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSuggestions(true)
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search for products, brands, categories..."
              className="w-full pl-3 pr-10 py-2 md:py-3 text-gray-900 placeholder-gray-500 focus:outline-none text-sm bg-transparent rounded-none"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="bg-[#91E92E] hover:from-primary-600 hover:[#91E92E] text-black font-bold px-3 md:px-4 rounded-r-lg md:rounded-r-xl flex items-center gap-1 md:gap-2 transition-all duration-300 hover:shadow group/btn text-sm"
          >
            <Search size={18} className="group-hover/btn:rotate-12 transition-transform text-[#91E92E]" />
          </button>
        </form>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full mt-1 w-full bg-white shadow-xl rounded-lg md:rounded-xl border border-gray-200 overflow-hidden z-50 animate-fadeIn text-sm">
          {liveMatches.length > 0 ? (
            <div className="p-2">
              <h4 className="font-semibold text-gray-900 mb-2 px-1">Matching Products</h4>
              {liveMatches.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={() => {
                    addRecentSearch(search.trim())
                    setShowSuggestions(false)
                  }}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-medium truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.brand}</p>
                  </div>
                  <span className="font-semibold text-gray-900">${product.price.toFixed(2)}</span>
                </Link>
              ))}
              <button
                onClick={() => runSearch(search)}
                className="w-full text-center text-xs text-primary-600 hover:text-primary-700 font-medium mt-1 py-1"
              >
                View all results →
              </button>
            </div>
          ) : (
            <>
              {/* Popular Searches */}
              <div className="p-2 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 flex items-center gap-1">
                    <Sparkles size={14} className="text-primary-500" />
                    Popular Searches
                  </h4>
                </div>

                <div className="flex flex-wrap gap-1">
                  {trendingSearches.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSearch(item)
                        runSearch(item)
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-primary-50 hover:bg-primary-100 rounded-md transition-all hover:scale-105 active:scale-95 text-xs"
                    >
                      <span className="font-medium text-primary-700">{item}</span>
                      <span className="text-[10px] text-primary-500">🔥</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Categories */}
              <div className="p-2">
                <h4 className="font-semibold text-gray-900 mb-2">Quick Categories</h4>

                <div className="grid grid-cols-2 gap-1">
                  {quickCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      onClick={() => setShowSuggestions(false)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md hover:scale-105 transition-all ${cat.color} text-xs`}
                    >
                      <span className="text-lg">{cat.icon}</span>
                      <span className="font-medium">{cat.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="p-2 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-900 text-sm">Recent Searches</h4>
                    <button
                      onClick={clearRecentSearches}
                      className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="mt-2 space-y-1">
                    {recentSearches.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between w-full p-1 hover:bg-white rounded-md transition-colors text-xs"
                      >
                        <button
                          onClick={() => runSearch(item)}
                          className="flex items-center gap-2 flex-1 text-left"
                        >
                          <Search size={14} className="text-gray-400" />
                          <span className="text-gray-700">{item}</span>
                        </button>
                        <button onClick={() => removeRecentSearch(item)}>
                          <X size={14} className="text-gray-400 hover:text-gray-700" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
