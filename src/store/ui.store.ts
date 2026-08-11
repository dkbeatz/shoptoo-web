import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthMode = 'login' | 'register'

interface UiState {
  isCartOpen: boolean
  isWishlistOpen: boolean
  isAuthOpen: boolean
  authMode: AuthMode
  openCart: () => void
  closeCart: () => void
  openWishlist: () => void
  closeWishlist: () => void
  openAuth: (mode?: AuthMode) => void
  closeAuth: () => void
}

export const useUiStore = create<UiState>((set) => ({
  isCartOpen: false,
  isWishlistOpen: false,
  isAuthOpen: false,
  authMode: 'login',
  openCart: () => set({ isCartOpen: true, isWishlistOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
  openWishlist: () => set({ isWishlistOpen: true, isCartOpen: false }),
  closeWishlist: () => set({ isWishlistOpen: false }),
  openAuth: (mode = 'login') => set({ isAuthOpen: true, authMode: mode }),
  closeAuth: () => set({ isAuthOpen: false }),
}))

interface SearchState {
  recentSearches: string[]
  addRecentSearch: (query: string) => void
  removeRecentSearch: (query: string) => void
  clearRecentSearches: () => void
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      recentSearches: [],
      addRecentSearch: (query) =>
        set((state) => ({
          recentSearches: [
            query,
            ...state.recentSearches.filter((q) => q.toLowerCase() !== query.toLowerCase()),
          ].slice(0, 8),
        })),
      removeRecentSearch: (query) =>
        set((state) => ({
          recentSearches: state.recentSearches.filter((q) => q !== query),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    { name: 'shoptoo-recent-searches' }
  )
)
