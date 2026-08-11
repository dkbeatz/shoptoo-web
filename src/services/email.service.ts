import { api } from './apiClient'

const BASE = '/api/v1/email'

export interface EmailPayload {
  email: string
  name?: string
  orderId?: string
  orderNumber?: string
  amount?: number
  items?: { name: string; quantity: number; price: number }[]
}

export const emailService = {
  paymentSuccessful: (payload: EmailPayload) =>
    api.post<unknown>(`${BASE}/payment-successful`, payload),

  orderDelivered: (payload: EmailPayload) => api.post<unknown>(`${BASE}/order-delivered`, payload),

  welcome: (payload: EmailPayload) => api.post<unknown>(`${BASE}/welcome`, payload),

  abandonedCart: (payload: EmailPayload) => api.post<unknown>(`${BASE}/abandoned-cart`, payload),
}
