import { api, unwrap } from './apiClient'
import type { WooCategory, WooProduct } from '../types/api'

const BASE = '/api/v1/woo'

export const wooService = {
  getProducts: (params?: { page?: number; perPage?: number }, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/products`, {
        query: { page: params?.page, per_page: params?.perPage },
        signal,
      })
      .then((r) => unwrap<WooProduct[]>(r, 'products')),

  getProductById: (id: number | string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/products/${id}`, { signal })
      .then((r) => unwrap<WooProduct>(r, 'product')),

  searchProducts: (search: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/products/search`, { query: { search, q: search }, signal })
      .then((r) => unwrap<WooProduct[]>(r, 'products')),

  getProductsByCategory: (categoryId: number | string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/products/category/${categoryId}`, { signal })
      .then((r) => unwrap<WooProduct[]>(r, 'products')),

  getCategories: (signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/categories`, { signal })
      .then((r) => unwrap<WooCategory[]>(r, 'categories')),
}
