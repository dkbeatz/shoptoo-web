import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '../types'

interface StoredAccount extends AuthUser {
  password: string
}

interface AuthResult {
  success: boolean
  error?: string
}

interface AuthState {
  user: AuthUser | null
  accounts: StoredAccount[]
  login: (email: string, password: string) => AuthResult
  register: (name: string, email: string, password: string) => AuthResult
  logout: () => void
}

// Client-only mock auth: accounts are stored in localStorage, not a real
// backend. Good enough to make the Login/Register UI give real feedback.
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      login: (email, password) => {
        const account = get().accounts.find(
          (a) => a.email.toLowerCase() === email.toLowerCase()
        )
        if (!account) {
          return { success: false, error: 'No account found with that email. Try registering.' }
        }
        if (account.password !== password) {
          return { success: false, error: 'Incorrect password.' }
        }
        set({ user: { name: account.name, email: account.email } })
        return { success: true }
      },
      register: (name, email, password) => {
        const exists = get().accounts.some(
          (a) => a.email.toLowerCase() === email.toLowerCase()
        )
        if (exists) {
          return { success: false, error: 'An account with that email already exists.' }
        }
        const account: StoredAccount = { name, email, password }
        set((state) => ({
          accounts: [...state.accounts, account],
          user: { name, email },
        }))
        return { success: true }
      },
      logout: () => set({ user: null }),
    }),
    { name: 'shoptoo-auth' }
  )
)
