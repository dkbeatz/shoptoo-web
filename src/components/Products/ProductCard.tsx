import { Heart, Star, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useWishlistStore } from '../../store/wishlist.store'
import { useCartStore } from '../../store/cart.store'
import type { Product } from '../../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id))
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const addItem = useCartStore((s) => s.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(
      {
        id: `product-${product.id}`,
        refId: product.id,
        kind: 'product',
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
      },
      1
    )
    toast.success('Added to cart')
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleWishlist(product)
  }

  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="relative h-64 overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-accent-500 text-white text-sm font-bold px-3 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-primary-500 text-white text-sm font-bold px-3 py-1 rounded-full">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-purple-500 text-white text-sm font-bold px-3 py-1 rounded-full">
              🔥 Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            isWishlisted
              ? 'bg-red-500 text-white'
              : 'bg-white/80 hover:bg-white text-gray-700'
          }`}
        >
          <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add to Cart */}
        {isHovered && (
          <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3">
            <button
              onClick={handleAddToCart}
              className="w-full btn-primary flex items-center justify-center gap-2 py-2"
            >
              <ShoppingBag size={18} />
              Add to Cart
            </button>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 h-12">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-lg text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              {product.discount && (
                <span className="text-sm font-bold text-accent-500">
                  Save {product.discount}%
                </span>
              )}
            </>
          )}
        </div>

        {/* View Details Button */}
        <Link
          to={`/product/${product.id}`}
          className="block w-full text-center py-2 border-2 border-primary-500 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
