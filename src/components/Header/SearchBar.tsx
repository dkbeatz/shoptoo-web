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
      // Handle search logic
    }
  }

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative group">
        {/* Main Search Container */}
        <div className="flex bg-white rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-primary-200 group-hover:border-primary-300">
          {/* Category Dropdown */}
          <div className="hidden md:flex items-center">
            <button className="flex items-center gap-2 px-4 py-3 border-r border-gray-200 hover:bg-gray-50 rounded-l-xl transition-colors">
              <span className="text-gray-700 font-medium">All</span>
              <ChevronDown size={16} className="text-gray-500" />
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
              className="w-full pl-4 pr-12 py-3 md:py-4 text-gray-900 placeholder-gray-500 focus:outline-none bg-transparent"
            />
            
            {/* Search Actions */}
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={18} className="text-gray-400" />
                </button>
              )}
              
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
                <Camera size={20} className="text-gray-400 group-hover:text-primary-600" />
              </button>
              
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
                <Mic size={20} className="text-gray-400 group-hover:text-primary-600" />
              </button>
            </div>
          </div>
          
          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-primary-500 to-emerald-500 hover:from-primary-600 hover:to-emerald-600 text-black font-bold px-4 md:px-6 rounded-r-xl md:rounded-r-2xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg active:scale-95 group/btn"
          >
            <Search size={20} className="group-hover/btn:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* AI Search Badge */}
        <div className="absolute -top-2 right-20">
          <div className="flex items-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full shadow-lg">
            <Sparkles size={10} />
            <span>AI Search</span>
          </div>
        </div>
      </div>
      
      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full mt-2 w-full bg-white shadow-2xl rounded-xl md:rounded-2xl border border-gray-200 overflow-hidden z-50 animate-fadeIn">
          {/* Popular Searches */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Sparkles size={16} className="text-primary-500" />
                Popular Searches
              </h4>
              <span className="text-xs text-gray-500">Updated today</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {trendingSearches.slice(0, 5).map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSearch(item)
                    setShowSuggestions(false)
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg transition-all hover:scale-105 active:scale-95"
                >
                  <span className="text-sm font-medium text-primary-700">{item}</span>
                  <span className="text-xs text-primary-500">🔥</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Quick Categories */}
          <div className="p-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
              </svg>
              Quick Categories
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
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
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg hover:scale-105 transition-all ${cat.color}`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <span className="font-medium">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Recent Searches */}
          <div className="p-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900">Recent Searches</h4>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                Clear All
              </button>
            </div>
            
            <div className="mt-3 space-y-2">
              {['iPhone cases', 'Running shoes', 'Wireless keyboard'].map((item, index) => (
                <button
                  key={index}
                  className="flex items-center justify-between w-full p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Search size={16} className="text-gray-400" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                  <X size={16} className="text-gray-400 hover:text-gray-700" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}