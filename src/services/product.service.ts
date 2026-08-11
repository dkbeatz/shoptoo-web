import { api, unwrap } from './apiClient'
import type { ApiProduct } from '../types/api'

const BASE = '/api/v1/product_route'

export const productService = {
  create: (product: Partial<ApiProduct>) =>
    api.post<unknown>(`${BASE}/create`, product).then((r) => unwrap<ApiProduct>(r, 'product')),

  getAll: (signal?: AbortSignal) =>
    api.get<unknown>(`${BASE}/getall`, { signal }).then((r) => unwrap<ApiProduct[]>(r, 'products')),

  update: (productId: string, product: Partial<ApiProduct>) =>
    api
      .put<unknown>(`${BASE}/update/${productId}`, product)
      .then((r) => unwrap<ApiProduct>(r, 'product')),

  remove: (productId: string) => api.delete<unknown>(`${BASE}/delete/${productId}`),
}
