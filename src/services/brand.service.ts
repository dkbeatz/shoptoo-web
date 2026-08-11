import { api, unwrap } from './apiClient'
import type { ApiBrand } from '../types/api'

const BASE = '/api/v1/brand_route'

export const brandService = {
  create: (brand: Partial<ApiBrand>) =>
    api.post<unknown>(`${BASE}/create`, brand).then((r) => unwrap<ApiBrand>(r, 'brand')),

  getAll: (signal?: AbortSignal) =>
    api.get<unknown>(`${BASE}/getall`, { signal }).then((r) => unwrap<ApiBrand[]>(r, 'brands')),

  update: (brandId: string, brand: Partial<ApiBrand>) =>
    api.put<unknown>(`${BASE}/update/${brandId}`, brand).then((r) => unwrap<ApiBrand>(r, 'brand')),

  remove: (brandId: string) => api.delete<unknown>(`${BASE}/delete/${brandId}`),
}
