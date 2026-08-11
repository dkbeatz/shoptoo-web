import { useApi } from './useApi'
import { bannerService } from '../services/banner.service'
import { brandService } from '../services/brand.service'
import { productService } from '../services/product.service'
import { serviceTypeService } from '../services/serviceType.service'
import { wooService } from '../services/woo.service'
import { orderService } from '../services/order.service'
import { customRequestService } from '../services/customRequest.service'
import { paymentService } from '../services/payment.service'
import { mapApiBanner, mapApiBrand, mapApiProduct, mapWooProduct } from '../services/mappers'
import type { UiBanner, UiBrand } from '../services/mappers'
import { cached } from '../services/cache'
import { products as localProducts } from '../data/products'
import type { Product, ProductId } from '../types'

/** Products from the backend, falling back to local seed data. */
export function useProducts(fallback: Product[] = localProducts) {
  return useApi<Product[]>(
    () =>
      cached('products', () =>
        productService.getAll().then((list) => (list ?? []).map(mapApiProduct))
      ),
    [],
    { fallback }
  )
}

/** A single product, resolved from the products list (ids may be strings). */
export function useProduct(id: ProductId | undefined) {
  const { data: products, loading, error, isFallback } = useProducts()
  const product = products?.find((p) => String(p.id) === String(id))
  return { product, products, loading, error, isFallback }
}

export function useBanners(fallback?: UiBanner[]) {
  return useApi<UiBanner[]>(
    () =>
      cached('banners', () =>
        bannerService.getAll().then((list) => (list ?? []).map(mapApiBanner))
      ),
    [],
    { fallback }
  )
}

export function useBrands(fallback?: UiBrand[]) {
  return useApi<UiBrand[]>(
    () =>
      cached('brands', () =>
        brandService.getAll().then((list) => (list ?? []).map(mapApiBrand))
      ),
    [],
    { fallback }
  )
}

/** Active service types for the custom-request form. */
export function useServiceTypes() {
  return useApi(
    () =>
      cached('service-types', () =>
        serviceTypeService
          .getActive()
          .catch(() => serviceTypeService.getAll())
          .then((list) => list ?? [])
      ),
    [],
    { fallback: [] }
  )
}

export function useWooProducts(page = 1, perPage = 12) {
  return useApi<Product[]>(
    (signal) =>
      wooService.getProducts({ page, perPage }, signal).then((list) => (list ?? []).map(mapWooProduct)),
    [page, perPage],
    { fallback: [] }
  )
}

export function useWooCategories() {
  return useApi((signal) => wooService.getCategories(signal).then((list) => list ?? []), [], {
    fallback: [],
  })
}

export function useUserOrders(userId: string | undefined) {
  return useApi(
    (signal) => orderService.getByUser(userId as string, signal).then((list) => list ?? []),
    [userId],
    { fallback: [], enabled: Boolean(userId) }
  )
}

export function useUserCustomRequests(userId: string | undefined) {
  return useApi(
    (signal) => customRequestService.getByUser(userId as string, signal).then((list) => list ?? []),
    [userId],
    { fallback: [], enabled: Boolean(userId) }
  )
}

export function useUserPayments(email: string | undefined) {
  return useApi(
    (signal) => paymentService.getByEmail(email as string, signal).then((list) => list ?? []),
    [email],
    { fallback: [], enabled: Boolean(email) }
  )
}
