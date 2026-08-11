import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useBrands } from '../../hooks/useCatalog'

const fallbackBrands = [
  { name: 'Apple', logo: '🍎', rating: 4.8, deals: 45 },
  { name: 'Samsung', logo: '📱', rating: 4.7, deals: 38 },
  { name: 'Nike', logo: '👟', rating: 4.9, deals: 52 },
  { name: 'Adidas', logo: '⚡', rating: 4.6, deals: 41 },
  { name: 'Sony', logo: '🎧', rating: 4.5, deals: 29 },
  { name: 'LG', logo: '📺', rating: 4.4, deals: 33 },
  { name: 'Dell', logo: '💻', rating: 4.3, deals: 27 },
  { name: 'HP', logo: '🖨️', rating: 4.2, deals: 31 },
  { name: 'Xiaomi', logo: '📱', rating: 4.5, deals: 36 },
  { name: 'OnePlus', logo: '⚡', rating: 4.6, deals: 24 },
]

export default function TopBrands() {
  const [currentPage, setCurrentPage] = useState(0)
  const itemsPerPage = 6

  // Brands from /api/v1/brand_route/getall when available, else local list.
  const { data: apiBrands } = useBrands()
  const brands =
    apiBrands && apiBrands.length > 0
      ? apiBrands.map((b) => ({
          name: b.name,
          logo: b.logo || '🏷️',
          rating: b.rating,
          deals: b.deals,
        }))
      : fallbackBrands

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % Math.ceil(brands.length / itemsPerPage))
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + Math.ceil(brands.length / itemsPerPage)) % Math.ceil(brands.length / itemsPerPage))
  }

  const startIndex = currentPage * itemsPerPage
  const visibleBrands = brands.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="bg-gradient-to-r from-primary-50 to-emerald-50 rounded-2xl md:rounded-3xl p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="relative">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Top Brands
            <span className="block text-lg md:text-xl text-primary-600 font-normal">
              Shop from trusted brands
            </span>
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full mt-2"></div>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={prevPage}
            className="p-2 md:p-3 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextPage}
            className="p-2 md:p-3 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {visibleBrands.map((brand) => (
          <div
            key={brand.name}
            className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
          >
            <div className="p-4 md:p-5">
              {/* Brand Logo */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-white rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                  {brand.logo.startsWith('http') ? (
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain p-2" />
                  ) : (
                    brand.logo
                  )}
                </div>
              </div>
              
              {/* Brand Info */}
              <h3 className="text-center font-bold text-gray-900 mb-2">{brand.name}</h3>
              
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={`${
                        i < Math.floor(brand.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{brand.rating}</span>
              </div>
              
              <div className="text-center">
                <span className="inline-flex items-center gap-1 text-sm bg-gradient-to-r from-primary-50 to-emerald-50 text-primary-700 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
                  {brand.deals} deals
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: Math.ceil(brands.length / itemsPerPage) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentPage === index
                ? 'bg-primary-600 w-8'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* View All Brands Button */}
      <div className="mt-8 text-center">
        <button
          onClick={() => toast('Brand pages — coming soon', { icon: '🚧' })}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-emerald-500 text-black font-bold rounded-xl hover:shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          <span>View All Brands</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  )
}