import { useState } from 'react'
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react'
import { products } from '../../data/products'
import ProductCard from '../Products/ProductCard'

interface FeaturedSectionProps {
  title: string
  category?: string
}

export default function FeaturedSection({ title, category }: FeaturedSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(0)

  const filteredProducts = category 
    ? products.filter(product => product.category === category)
    : products

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'trending', label: 'Trending' },
    { id: 'best-seller', label: 'Best Sellers' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'budget', label: 'Budget Friendly' }
  ]

  const productsPerPage = 4
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const startIndex = currentPage * productsPerPage
  const visibleProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage)

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      {/* Header with Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-600">Discover amazing products</p>
        </div>

        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-md transition-all ${
                  activeFilter === filter.id
                    ? 'bg-white shadow-md text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Mobile Filter */}
          <div className="md:hidden">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={18} />
              <span>Filter</span>
            </button>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevPage}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentPage === 0}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextPage}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentPage === totalPages - 1}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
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

      {/* View All Button */}
      <div className="mt-8 text-center">
        <button className="btn-primary px-8">
          View All Products →
        </button>
      </div>
    </div>
  )
}