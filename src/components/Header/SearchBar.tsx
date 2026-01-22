import { Search, Mic, Camera, Sparkles, X, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function SearchBar() {
  const [search, setSearch] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [trendingSearches] = useState([
    'iPhone 15 Pro Max',
    'Air Jordan 1',
    'MacBook Air M3',
    'PlayStation 5',
    'Nike Air Force 1',
    'Samsung Galaxy S24',
    'Gaming Chair',
    'Smart Watch Series 9',
    'Wireless Earbuds',
    '4K TV 55 inch'
  ])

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

  const handleSearch = () => {
    if (search.trim()) {
      console.log('Searching for:', search)
    }
  }

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative group">
        {/* Main Search Container */}
        <div className="flex bg-white rounded-lg md:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-[#91E92E]">
          {/* Category Dropdown */}
          <div className="hidden md:flex items-center">
            <button className="flex items-center gap-1 px-3 py-2 border-r hover:border-[#91E92E] border-gray-200 hover:bg-gray-50 rounded-l-lg transition-colors text-sm">
              <span className="text-gray-700 font-medium">All</span>
              <ChevronDown size={14} className="text-gray-500" />
            </button>
          </div>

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
            onClick={handleSearch}
            className="bg-[#91E92E] hover:from-primary-600 hover:[#91E92E] text-black font-bold px-3 md:px-4 rounded-r-lg md:rounded-r-xl flex items-center gap-1 md:gap-2 transition-all duration-300 hover:shadow group/btn text-sm"
          >
            <Search size={18} className="group-hover/btn:rotate-12 transition-transform text-[#91E92E]" />
          </button>
        </div>



      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full mt-1 w-full bg-white shadow-xl rounded-lg md:rounded-xl border border-gray-200 overflow-hidden z-50 animate-fadeIn text-sm">
          {/* Popular Searches */}
          <div className="p-2 border-b border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900 flex items-center gap-1">
                <Sparkles size={14} className="text-primary-500" />
                Popular Searches
              </h4>
              <span className="text-xs text-gray-500">Updated today</span>
            </div>

            <div className="flex flex-wrap gap-1">
              {trendingSearches.slice(0, 5).map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSearch(item)
                    setShowSuggestions(false)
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
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-1">
              <svg className="w-3 h-3 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
              </svg>
              Quick Categories
            </h4>

            <div className="grid grid-cols-2 gap-1">
              {[
                { icon: '📱', label: 'Mobiles', color: 'bg-blue-50 text-blue-700' },
                { icon: '👗', label: 'Fashion', color: 'bg-pink-50 text-pink-700' },
                { icon: '💻', label: 'Laptops', color: 'bg-purple-50 text-purple-700' },
                { icon: '🏠', label: 'Home', color: 'bg-green-50 text-green-700' },
                { icon: '🎮', label: 'Gaming', color: 'bg-orange-50 text-orange-700' },
                { icon: '💄', label: 'Beauty', color: 'bg-red-50 text-red-700' },
              ].map((cat, index) => (
                <button
                  key={index}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md hover:scale-105 transition-all ${cat.color} text-xs`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span className="font-medium">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches */}
          <div className="p-2 bg-gray-50">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900 text-sm">Recent Searches</h4>
              <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                Clear All
              </button>
            </div>

            <div className="mt-2 space-y-1">
              {['iPhone cases', 'Running shoes', 'Wireless keyboard'].map((item, index) => (
                <button
                  key={index}
                  className="flex items-center justify-between w-full p-1 hover:bg-white rounded-md transition-colors text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Search size={14} className="text-gray-400" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                  <X size={14} className="text-gray-400 hover:text-gray-700" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
