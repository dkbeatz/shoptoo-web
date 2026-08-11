import { api, unwrap } from './apiClient'
import type { ApiCustomRequest, CustomRequestStatus } from '../types/api'

const BASE = '/api/v1/custom_request'

export interface CustomRequestFilters {
  status?: string
  serviceTypeId?: string
  isUrgent?: boolean
  from?: string
  to?: string
}

export const customRequestService = {
  create: (request: Partial<ApiCustomRequest>) =>
    api
      .post<unknown>(`${BASE}/create`, request)
      .then((r) => unwrap<ApiCustomRequest>(r, 'customRequest')),

  getAll: (signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/getall`, { signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  getById: (requestId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/get/${requestId}`, { signal })
      .then((r) => unwrap<ApiCustomRequest>(r, 'customRequest')),

  getByUser: (userId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/user/${userId}`, { signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  getByServiceType: (serviceTypeId: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/servicetype/${serviceTypeId}`, { signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  getByStatus: (status: CustomRequestStatus | string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/status/${status}`, { signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  update: (requestId: string, request: Partial<ApiCustomRequest>) =>
    api
      .put<unknown>(`${BASE}/update/${requestId}`, request)
      .then((r) => unwrap<ApiCustomRequest>(r, 'customRequest')),

  updateStatus: (requestId: string, status: CustomRequestStatus | string) =>
    api
      .patch<unknown>(`${BASE}/update-status/${requestId}`, { status })
      .then((r) => unwrap<ApiCustomRequest>(r, 'customRequest')),

  addImages: (requestId: string, images: string[]) =>
    api
      .patch<unknown>(`${BASE}/add-images/${requestId}`, { images })
      .then((r) => unwrap<ApiCustomRequest>(r, 'customRequest')),

  remove: (requestId: string) => api.delete<unknown>(`${BASE}/delete/${requestId}`),

  getUrgent: (signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/urgent`, { signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  search: (query: string, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/search`, { query: { q: query, search: query }, signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),

  filter: (filters: CustomRequestFilters, signal?: AbortSignal) =>
    api
      .get<unknown>(`${BASE}/filter`, { query: { ...filters }, signal })
      .then((r) => unwrap<ApiCustomRequest[]>(r, 'customRequests')),
}
