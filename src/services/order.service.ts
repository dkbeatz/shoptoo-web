import { api, unwrap } from './apiClient'
import type { ApiOrder } from '../types/api'

const BASE = '/api/v1/order_route'

export const orderService = {
  create: (order: Partial<ApiOrder>) =>
    api.post<unknown>(`${BASE}/create`, order).then((r) => unwrap<ApiOrder>(r, 'order')),

  getAll: (signal?: AbortSignal) =>
    api.get<unknown>(`${BASE}/getall`, { signal }).then((r) => unwrap<ApiOrder[]>(r, 'orders')),

  getByUser: (userId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/user/${userId}`, { signal })
      .then((r) => unwrap<ApiOrder[]>(r, 'orders')),

  update: (orderId: string, order: Partial<ApiOrder>) =>
    api.put<unknown>(`${BASE}/update/${orderId}`, order).then((r) => unwrap<ApiOrder>(r, 'order')),

  remove: (orderId: string) => api.delete<unknown>(`${BASE}/delete/${orderId}`),
}
