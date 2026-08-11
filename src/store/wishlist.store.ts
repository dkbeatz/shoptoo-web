import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, ProductId } from '../types'

interface WishlistState {
  items: Product[]
  toggle: (product: Product) => void
  isWishlisted: (id: ProductId) => boolean
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) =>
        set((state) => {
          const exists = state.items.some((p) => p.id === product.id)
          return {
            items: exists
              ? state.items.filter((p) => p.id !== product.id)
              : [...state.items, product],
          }
        }),
      isWishlisted: (id) => get().items.some((p) => p.id === id),
    }),
    { name: 'shoptoo-wishlist' }
  )
)
