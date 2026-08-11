import { api, unwrap } from './apiClient'
import type { ApiServiceType } from '../types/api'

const BASE = '/api/v1/service_type'

export const serviceTypeService = {
  create: (serviceType: Partial<ApiServiceType>) =>
    api
      .post<unknown>(`${BASE}/create`, serviceType)
      .then((r) => unwrap<ApiServiceType>(r, 'serviceType')),

  getAll: (signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/getall`, { signal })
      .then((r) => unwrap<ApiServiceType[]>(r, 'serviceTypes')),

  getById: (serviceTypeId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/get/${serviceTypeId}`, { signal })
      .then((r) => unwrap<ApiServiceType>(r, 'serviceType')),

  update: (serviceTypeId: string, serviceType: Partial<ApiServiceType>) =>
    api
      .put<unknown>(`${BASE}/update/${serviceTypeId}`, serviceType)
      .then((r) => unwrap<ApiServiceType>(r, 'serviceType')),

  remove: (serviceTypeId: string) => api.delete<unknown>(`${BASE}/delete/${serviceTypeId}`),

  getActive: (signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/active`, { signal })
      .then((r) => unwrap<ApiServiceType[]>(r, 'serviceTypes')),

  getByCategory: (categoryId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/category/${categoryId}`, { signal })
      .then((r) => unwrap<ApiServiceType[]>(r, 'serviceTypes')),
}
