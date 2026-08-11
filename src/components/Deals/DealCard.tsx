import { ShoppingBag, Star, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Deal } from '../../types'
import { useCartStore } from '../../store/cart.store'

interface DealCardProps {
  deal: Deal
}

export default function DealCard({ deal }: DealCardProps) {
  const savings = deal.originalPrice - deal.discountedPrice
  const addItem = useCartStore((s) => s.addItem)

  const handleAddToCart = () => {
    addItem(
      {
        id: `deal-${deal.id}`,
        refId: deal.id,
        kind: 'deal',
        name: deal.name,
        brand: deal.brand,
        price: deal.discountedPrice,
        image: deal.image,
      },
      1
    )
    toast.success('Added to cart')
  }

  return (
    <div className="group bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-2xl hover:border-primary-200 transition-all duration-300 h-full">
      {/* Header with Badges */}
      <div className="relative">
    
        
        {/* Discount Badge */}
        <div className="absolute top-3 right-3 z-10">
          <div className="relative">
            <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white font-bold w-12 h-12 rounded-full flex flex-col items-center justify-center shadow-xl">
              <span className="text-xs leading-5">{deal.discount}%</span>
              <span className="text-[10px]">OFF</span>
            </div>
            <div className="absolute inset-0 border-2 border-red-300/50 rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Image Container */}
        <div className="h-40 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <img
            src={deal.image}
            alt={deal.name}
            className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-2.5 rounded-full shadow-lg font-semibold flex items-center gap-2 hover:shadow-xl hover:-translate-y-0.5"
        >
          <ShoppingBag size={16} />
          Quick Add
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 pt-6">
        {/* Brand */}
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs text-gray-500 font-medium">{deal.brand}</p>
          <div className="flex items-center gap-1">
            <TrendingUp size={12} className="text-green-500" />
            <span className="text-xs text-green-600 font-semibold">Hot</span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 text-sm leading-tight h-10">
          {deal.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(deal.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">{deal.rating}</span>
          <span className="text-xs text-gray-500">({deal.sold} sold)</span>
        </div>

        {/* Price Section */}
        <div className="space-y-1 mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">
              ${deal.discountedPrice.toFixed(2)}
            </span>
            <span className="text-sm text-gray-400 line-through">
              ${deal.originalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2 py-1 rounded">
              Save ${savings.toFixed(2)}
            </span>
            <span className="text-xs text-gray-500">Free Delivery</span>
          </div>
        </div>


        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full btn-primary text-sm py-2.5 hover:shadow-lg transition-shadow"
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-300 rounded-xl pointer-events-none transition-all duration-300" />
    </div>
  )
}