import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Heart, ShoppingBag, Minus, Plus, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductGrid from '../components/Products/ProductGrid'
import LoadingSkeleton from '../components/skeleton/LoadingSkeleton'
import { useCartStore } from '../store/cart.store'
import { useWishlistStore } from '../store/wishlist.store'
import { useProduct } from '../hooks/useCatalog'

export default function ProductPage() {
  const { id } = useParams()
  const { product, products = [], loading } = useProduct(id)
  const [quantity, setQuantity] = useState(1)

  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => (product ? s.isWishlisted(product.id) : false))

  if (loading) {
    return (
      <div className="container-custom py-10">
        <LoadingSkeleton />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
        <Link to="/" className="text-primary-600 font-semibold hover:underline">
          ← Back to shopping
        </Link>
      </div>
    )
  }

  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  )

  const handleAddToCart = () => {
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
      quantity
    )
    toast.success(`Added ${quantity} × ${product.name} to cart`)
  }

  return (
    <div className="container-custom py-6 md:py-10">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <ChevronRight size={14} />
        <Link to={`/category/${product.category}`} className="hover:text-primary-600 capitalize">
          {product.category}
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-700 line-clamp-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="relative rounded-2xl overflow-hidden bg-gray-50 h-80 md:h-[28rem]">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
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
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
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

          <p className="text-gray-600 mb-8">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 hover:bg-gray-100 rounded-l-lg"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="p-3 hover:bg-gray-100 rounded-r-lg"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={() => toggleWishlist(product)}
              className={`p-3 rounded-lg border transition-colors ${
                isWishlisted
                  ? 'bg-red-500 border-red-500 text-white'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="btn-primary w-full md:w-auto px-10 py-3 text-base"
          >
            <ShoppingBag size={20} />
            Add to Cart
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <ProductGrid title="You Might Also Like" products={related} columns={4} />
        </div>
      )}
    </div>
  )
}
