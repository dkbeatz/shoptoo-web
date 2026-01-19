import { ShoppingBag, Star, Zap } from 'lucide-react'
import type { Deal } from '../../types'

interface DealCardProps {
  deal: Deal
}

export default function DealCard({ deal }: DealCardProps) {
  const percentageSold = Math.min(Math.round((deal.sold / 300) * 100), 100)

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      {/* Deal Badge */}
      <div className="relative">
        <div className="absolute top-3 left-3 z-10">
          <div className="bg-accent-500 text-white font-bold px-3 py-1 rounded-full flex items-center gap-1 text-sm">
            <Zap size={14} />
            FLASH DEAL
          </div>
        </div>
        
        {/* Image */}
        <div className="h-48 overflow-hidden">
          <img
            src={deal.image}
            alt={deal.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        
        {/* Discount Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-red-500 text-white font-bold w-16 h-16 rounded-full flex flex-col items-center justify-center">
            <span className="text-2xl">{deal.discount}%</span>
            <span className="text-xs">OFF</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{deal.brand}</p>
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 h-12">
          {deal.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`${
                  i < Math.floor(deal.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">{deal.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl font-bold text-gray-900">
            ${deal.discountedPrice.toFixed(2)}
          </span>
          <span className="text-lg text-gray-400 line-through">
            ${deal.originalPrice.toFixed(2)}
          </span>
          <span className="text-sm font-bold text-accent-500">
            Save ${(deal.originalPrice - deal.discountedPrice).toFixed(2)}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Sold: {deal.sold} units</span>
            <span className="font-semibold text-accent-500">{percentageSold}% claimed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${percentageSold}%` }}
            ></div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full btn-primary flex items-center justify-center gap-2 py-3">
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  )
}