import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import { products } from '../../data/products'
import type { Product } from '../../types'

interface ProductGridProps {
  title?: string
  products?: Product[]
  columns?: number
  categorySlug?: string
}

const MOBILE_PAGE_SIZE = 8

export default function ProductGrid({
  title,
  products: productList = products,
  columns = 4,
  categorySlug,
}: ProductGridProps) {
  const [mobileVisible, setMobileVisible] = useState(MOBILE_PAGE_SIZE)

  // Responsive grid columns
  const gridCols = {
    2: 'grid-cols-2',               // Mobile: 2, Desktop: 2
    3: 'grid-cols-2 md:grid-cols-3', // Mobile: 2, Desktop: 3
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4', // Mobile: 2, Desktop: 4
    5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5', // Mobile: 2, Desktop: 5
  }

  const viewAllTo = categorySlug ? `/category/${categorySlug}` : '/search'
  const hasMoreOnMobile = mobileVisible < productList.length

  return (
    <div className="space-y-6">
      {title && (
        <div className="flex items-center justify-between px-4 md:px-0">
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
            <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full mt-2"></div>
          </div>
          <Link
            to={viewAllTo}
            className="group flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-primary-50 to-emerald-50 hover:from-primary-100 hover:to-emerald-100 text-primary-700 font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
          >
            <span>View All</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      )}

      <div className={`grid ${gridCols[columns as keyof typeof gridCols]} gap-4 md:gap-6 px-4 md:px-0`}>
        {productList.map((product, index) => (
          <div key={product.id} className={index >= mobileVisible ? 'hidden md:block' : ''}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Load More Button for Mobile */}
      {hasMoreOnMobile && (
        <div className="px-4 md:hidden">
          <button
            onClick={() => setMobileVisible((v) => v + MOBILE_PAGE_SIZE)}
            className="w-full py-3 bg-gradient-to-r from-primary-500 to-emerald-500 text-black font-bold rounded-xl hover:shadow-lg transition-all active:scale-95"
          >
            Load More Products
          </button>
        </div>
      )}
    </div>
  )
}
