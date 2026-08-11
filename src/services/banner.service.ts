import { api, unwrap } from './apiClient'
import type { ApiBanner } from '../types/api'

const BASE = '/api/v1/banner_route'

export const bannerService = {
  create: (banner: Partial<ApiBanner>) =>
    api.post<unknown>(`${BASE}/create`, banner).then((r) => unwrap<ApiBanner>(r, 'banner')),

  getAll: (signal?: AbortSignal) =>
    api.get<unknown>(`${BASE}/getall`, { signal }).then((r) => unwrap<ApiBanner[]>(r, 'banners')),

  update: (bannerId: string, banner: Partial<ApiBanner>) =>
    api
      .put<unknown>(`${BASE}/update/${bannerId}`, banner)
      .then((r) => unwrap<ApiBanner>(r, 'banner')),

  remove: (bannerId: string) => api.delete<unknown>(`${BASE}/delete/${bannerId}`),
}
