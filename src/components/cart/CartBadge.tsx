import { useCartStore } from '../../store/cart.store'

export default function CartBadge() {
  const itemCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0))

  if (itemCount === 0) return null

  return (
    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-accent-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
      {itemCount > 99 ? '99+' : itemCount}
    </span>
  )
}
