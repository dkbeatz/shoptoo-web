import { useEffect, useRef } from 'react'
import { useCartStore } from '../store/cart.store'
import { useAuthStore } from '../store/auth.store'
import { emailService } from '../services/email.service'
import { isApiConfigured } from '../services/apiClient'

const IDLE_MS = 15 * 60 * 1000 // 15 minutes of inactivity

/**
 * Fires POST /api/v1/email/abandoned-cart once per session when a logged-in
 * shopper leaves items sitting in the cart without checking out.
 */
export function useAbandonedCart() {
  const items = useCartStore((s) => s.items)
  const user = useAuthStore((s) => s.user)
  const sentRef = useRef(false)
  const itemsRef = useRef(items)
  itemsRef.current = items

  useEffect(() => {
    if (!isApiConfigured() || !user?.email || items.length === 0 || sentRef.current) return

    let timer: ReturnType<typeof setTimeout>

    const schedule = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const current = itemsRef.current
        if (sentRef.current || current.length === 0) return
        sentRef.current = true
        emailService
          .abandonedCart({
            email: user.email,
            name: user.name,
            amount: current.reduce((sum, i) => sum + i.price * i.quantity, 0),
            items: current.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
          })
          .catch(() => {
            /* best-effort reminder */
          })
      }, IDLE_MS)
    }

    const events: (keyof WindowEventMap)[] = ['mousemove', 'keydown', 'scroll', 'click']
    events.forEach((evt) => window.addEventListener(evt, schedule, { passive: true }))
    schedule()

    return () => {
      clearTimeout(timer)
      events.forEach((evt) => window.removeEventListener(evt, schedule))
    }
  }, [items.length, user?.email, user?.name])
}
