import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Category } from '../../types'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 card-hover border border-gray-100">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5`}></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      </div>
      
      {/* Content Container */}
      <div className="relative p-5 md:p-6">
        {/* Icon Container with Glow Effect */}
        <div className="relative mb-5">
          <div className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500 shadow-lg group-hover:shadow-xl`}>
            <span className="text-3xl">{category.icon}</span>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-primary-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse-slow">
            HOT
          </div>
        </div>
        
        {/* Category Info */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
            {category.name}
          </h3>
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 text-primary-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              {category.count.toLocaleString()} products
            </span>
          </p>
        </div>
        
        {/* Explore Button with Arrow Animation */}
        <Link
          to={`/category/${category.slug}`}
          className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-primary-50 to-emerald-50 hover:from-primary-100 hover:to-emerald-100 text-primary-700 font-semibold transition-all duration-300 group-hover:shadow-md active:scale-95"
        >
          <span>Explore Now</span>
          <div className="relative">
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            <ArrowRight size={18} className="absolute top-0 left-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-300" />
          </div>
        </Link>
        
        {/* Hover Effect Border */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-300 rounded-2xl transition-all duration-500 pointer-events-none"></div>
      </div>
      
      {/* Subtle Background Image */}
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity duration-500 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover rounded-tl-3xl transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
      </div>
      
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary-300 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-emerald-300 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  )
}