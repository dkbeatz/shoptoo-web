import { X, Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlistStore } from '../../store/wishlist.store'
import { useUiStore } from '../../store/ui.store'
import { useCartStore } from '../../store/cart.store'
import toast from 'react-hot-toast'

export default function WishlistDrawer() {
  const isOpen = useUiStore((s) => s.isWishlistOpen)
  const closeWishlist = useUiStore((s) => s.closeWishlist)
  const items = useWishlistStore((s) => s.items)
  const toggle = useWishlistStore((s) => s.toggle)
  const addItem = useCartStore((s) => s.addItem)

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeWishlist}
      />

      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Heart size={20} /> Your Wishlist
          </h2>
          <button onClick={closeWishlist} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 gap-3">
              <Heart size={40} className="text-gray-300" />
              <p>Your wishlist is empty.</p>
              <button
                onClick={closeWishlist}
                className="text-primary-600 font-semibold hover:underline"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            items.map((product) => (
              <div key={product.id} className="flex gap-3 border-b border-gray-100 pb-4">
                <Link to={`/product/${product.id}`} onClick={closeWishlist}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover bg-gray-50"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product.id}`} onClick={closeWishlist}>
                    <p className="text-sm font-semibold text-gray-900 line-clamp-2 hover:text-primary-600">
                      {product.name}
                    </p>
                  </Link>
                  <p className="text-xs text-gray-500 mb-2">{product.brand}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => {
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
                      }}
                      className="p-1.5 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-lg transition-colors"
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => toggle(product)}
                  className="text-gray-400 hover:text-red-500 transition-colors h-fit"
                >
                  <X size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  )
}
