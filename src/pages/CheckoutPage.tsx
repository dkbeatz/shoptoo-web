import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShoppingBag, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/cart.store'
import { useAuthStore } from '../store/auth.store'
import { orderService } from '../services/order.service'
import { paymentService } from '../services/payment.service'
import { emailService } from '../services/email.service'
import { isApiConfigured } from '../services/apiClient'
import type { PaymentMethod } from '../types/api'

interface ShippingForm {
  fullName: string
  email: string
  address: string
  city: string
  phone: string
}

const paymentMethods: { id: PaymentMethod; label: string; hint: string; needsPhone?: boolean }[] = [
  { id: 'ecocash', label: 'EcoCash', hint: 'Mobile money', needsPhone: true },
  { id: 'onemoney', label: 'OneMoney', hint: 'Mobile money', needsPhone: true },
  { id: 'telecash', label: 'Telecash', hint: 'Mobile money', needsPhone: true },
  { id: 'inbucks', label: 'InBucks', hint: 'Mobile money', needsPhone: true },
  { id: 'zimswitch', label: 'ZimSwitch', hint: 'Bank card' },
  { id: 'card', label: 'Card', hint: 'Visa / Mastercard' },
  { id: 'web', label: 'Web Checkout', hint: 'Pay online' },
]

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const user = useAuthStore((s) => s.user)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const [form, setForm] = useState<ShippingForm>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    address: '',
    city: '',
    phone: '',
  })
  const [method, setMethod] = useState<PaymentMethod>('ecocash')
  const [submitting, setSubmitting] = useState(false)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [instructions, setInstructions] = useState<string | null>(null)

  const handleChange = (field: keyof ShippingForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setInstructions(null)

    const orderPayload = {
      userId: user?.email,
      items: items.map((i) => ({
        productId: i.refId,
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        image: i.image,
      })),
      totalAmount: subtotal,
      status: 'pending',
      paymentMethod: method,
      customerName: form.fullName,
      email: form.email,
      phoneNumber: form.phone,
      shippingAddress: {
        fullName: form.fullName,
        address: form.address,
        city: form.city,
        phone: form.phone,
        email: form.email,
      },
    }

    // Without a configured backend, fall back to the local demo confirmation.
    if (!isApiConfigured()) {
      setOrderNumber(`SHT-${Date.now().toString().slice(-8)}`)
      clearCart()
      setSubmitting(false)
      return
    }

    try {
      // 1. Create the order  -> POST /api/v1/order_route/create
      const order = await orderService.create(orderPayload)
      const orderId = String(order?._id ?? order?.id ?? '')

      // 2. Initiate payment  -> POST /api/v1/payment_route/{method}
      const payment = await paymentService.pay(method, {
        orderId,
        userId: user?.email,
        amount: subtotal,
        currency: 'USD',
        email: form.email,
        phoneNumber: form.phone,
        returnUrl: `${window.location.origin}/checkout`,
        resultUrl: `${window.location.origin}/checkout`,
        items: items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
      })

      // Redirect-based methods (card / zimswitch / web) hand off to the gateway.
      if (payment?.redirectUrl) {
        window.location.href = payment.redirectUrl
        return
      }

      // 3. Confirmation email -> POST /api/v1/email/payment-successful
      emailService
        .paymentSuccessful({
          email: form.email,
          name: form.fullName,
          orderId,
          orderNumber: payment?.reference ?? orderId,
          amount: subtotal,
          items: items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
        })
        .catch(() => {
          /* email is best-effort; never block the order on it */
        })

      setOrderNumber(payment?.reference ?? orderId ?? `SHT-${Date.now().toString().slice(-8)}`)
      setInstructions(payment?.instructions ?? null)
      clearCart()
    } catch (err) {
      toast.error((err as Error).message || 'Could not place your order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (orderNumber) {
    return (
      <div className="container-custom py-20 text-center flex flex-col items-center gap-4">
        <CheckCircle2 size={56} className="text-primary-500" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Order Confirmed!</h1>
        <p className="text-gray-600">
          Thanks {form.fullName || 'there'}, your order{' '}
          <span className="font-semibold">{orderNumber}</span> has been placed.
        </p>
        {instructions && (
          <p className="text-sm text-gray-700 max-w-md bg-primary-50 border border-primary-200 rounded-lg p-3">
            {instructions}
          </p>
        )}
        {!isApiConfigured() && (
          <p className="text-sm text-gray-400 max-w-md">
            Demo mode — no backend configured, so no payment was processed.
          </p>
        )}
        <Link to="/" className="btn-primary px-8 py-3 mt-2">
          Continue Shopping
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container-custom py-20 text-center flex flex-col items-center gap-4">
        <ShoppingBag size={48} className="text-gray-300" />
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <Link to="/" className="text-primary-600 font-semibold hover:underline">
          ← Continue shopping
        </Link>
      </div>
    )
  }

  const selectedMethod = paymentMethods.find((m) => m.id === method)

  return (
    <div className="container-custom py-6 md:py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handlePlaceOrder}
          className="lg:col-span-2 space-y-4 bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-2">Shipping Details</h2>

          <input
            required
            placeholder="Full name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange('email')}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            required
            placeholder="Street address"
            value={form.address}
            onChange={handleChange('address')}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="City"
              value={form.city}
              onChange={handleChange('city')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              required={selectedMethod?.needsPhone}
              placeholder={selectedMethod?.needsPhone ? 'Phone number (for payment)' : 'Phone number'}
              value={form.phone}
              onChange={handleChange('phone')}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <h2 className="text-lg font-bold text-gray-900 pt-4">Payment Method</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {paymentMethods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                  method === m.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="block font-semibold text-gray-900 text-sm">{m.label}</span>
                <span className="block text-xs text-gray-500">{m.hint}</span>
              </button>
            ))}
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 mt-4 disabled:opacity-60">
            {submitting && <Loader2 size={18} className="animate-spin" />}
            {submitting ? 'Processing…' : `Place Order — $${subtotal.toFixed(2)}`}
          </button>
          {!isApiConfigured() && (
            <p className="text-xs text-gray-400 text-center">
              Demo checkout — set VITE_API_BASE_URL to process real payments.
            </p>
          )}
        </form>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit space-y-3">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Order Summary</h2>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-gray-600">
              <span className="line-clamp-1 pr-2">
                {item.name} × {item.quantity}
              </span>
              <span className="whitespace-nowrap">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between font-bold text-gray-900 text-lg pt-3 border-t">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
