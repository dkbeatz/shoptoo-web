import { api, unwrap } from './apiClient'
import type { ApiPayment, ApiPaymentInitResponse, PaymentMethod } from '../types/api'

const BASE = '/api/v1/payment_route'

export interface PaymentInitPayload {
  orderId?: string
  userId?: string
  amount: number
  currency?: string
  email?: string
  phoneNumber?: string
  returnUrl?: string
  resultUrl?: string
  items?: { name: string; quantity: number; price: number }[]
}

const initiate = (path: string, payload: PaymentInitPayload) =>
  api.post<unknown>(path, payload).then((r) => unwrap<ApiPaymentInitResponse>(r, 'payment'))

export const paymentService = {
  web: (payload: PaymentInitPayload) => initiate(`${BASE}/web`, payload),
  zimswitch: (payload: PaymentInitPayload) => initiate(`${BASE}/zimswitch`, payload),
  card: (payload: PaymentInitPayload) => initiate(`${BASE}/card`, payload),
  ecocash: (payload: PaymentInitPayload) => initiate(`${BASE}/mobile/ecocash`, payload),
  onemoney: (payload: PaymentInitPayload) => initiate(`${BASE}/mobile/onemoney`, payload),
  telecash: (payload: PaymentInitPayload) => initiate(`${BASE}/mobile/telecash`, payload),
  inbucks: (payload: PaymentInitPayload) => initiate(`${BASE}/mobile/inbucks`, payload),

  /** Dispatches to the right endpoint for the chosen method. */
  pay: (method: PaymentMethod, payload: PaymentInitPayload) => {
    switch (method) {
      case 'zimswitch':
        return paymentService.zimswitch(payload)
      case 'card':
        return paymentService.card(payload)
      case 'ecocash':
        return paymentService.ecocash(payload)
      case 'onemoney':
        return paymentService.onemoney(payload)
      case 'telecash':
        return paymentService.telecash(payload)
      case 'inbucks':
        return paymentService.inbucks(payload)
      case 'web':
      default:
        return paymentService.web(payload)
    }
  },

  checkStatus: (payload: { reference?: string; pollUrl?: string; paymentId?: string }) =>
    api.post<unknown>(`${BASE}/check-status`, payload).then((r) => unwrap<ApiPayment>(r, 'payment')),

  getAll: (signal?: AbortSignal) =>
    api.get<unknown>(BASE, { signal }).then((r) => unwrap<ApiPayment[]>(r, 'payments')),

  getById: (paymentId: string, signal?: AbortSignal) =>
    api.get<unknown>(`${BASE}/${paymentId}`, { signal }).then((r) => unwrap<ApiPayment>(r, 'payment')),

  update: (paymentId: string, payment: Partial<ApiPayment>) =>
    api.put<unknown>(`${BASE}/${paymentId}`, payment).then((r) => unwrap<ApiPayment>(r, 'payment')),

  remove: (paymentId: string) => api.delete<unknown>(`${BASE}/${paymentId}`),

  getByOrder: (orderId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/order/${orderId}`, { signal })
      .then((r) => unwrap<ApiPayment[]>(r, 'payments')),

  getByUser: (userId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/user/${userId}`, { signal })
      .then((r) => unwrap<ApiPayment[]>(r, 'payments')),

  getByEmail: (email: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/email/${encodeURIComponent(email)}`, { signal })
      .then((r) => unwrap<ApiPayment[]>(r, 'payments')),

  getByPhone: (phoneNumber: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/phone/${encodeURIComponent(phoneNumber)}`, { signal })
      .then((r) => unwrap<ApiPayment[]>(r, 'payments')),
}
