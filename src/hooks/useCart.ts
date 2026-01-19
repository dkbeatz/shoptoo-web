'use client'

import { create } from 'zustand'

interface CartStore {
  items: any[]
  itemCount: number
  addItem: (item: any) => void
  removeItem: (id: number) => void
  clearCart: () => void
}

const useCartStore = create<CartStore>((set) => ({
  items: [],
  itemCount: 0,
  addItem: (item) => set((state) => ({
    items: [...state.items, item],
    itemCount: state.itemCount + 1
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id),
    itemCount: state.itemCount - 1
  })),
  clearCart: () => set({ items: [], itemCount: 0 }),
}))

export function useCart() {
  const { items, itemCount, addItem, removeItem, clearCart } = useCartStore()
  
  return {
    items,
    itemCount,
    addItem,
    removeItem,
    clearCart,
    total: items.reduce((sum, item) => sum + item.price, 0)
  }
}