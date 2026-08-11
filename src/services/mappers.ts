import type { ApiBanner, ApiBrand, ApiProduct, WooProduct } from '../types/api'
import type { Product } from '../types'

const PLACEHOLDER_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80'

function nameOf(value: unknown, fallback: string): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && 'name' in value) {
    return String((value as { name?: string }).name ?? fallback)
  }
  return fallback
}

function toNumber(value: unknown, fallback = 0): number {
  const n = typeof value === 'string' ? parseFloat(value) : (value as number)
  return Number.isFinite(n) ? (n as number) : fallback
}

function percentOff(price: number, original?: number): number | undefined {
  if (!original || original <= price) return undefined
  return Math.round(((original - price) / original) * 100)
}

/** Backend product -> UI Product. */
export function mapApiProduct(p: ApiProduct): Product {
  const price = toNumber(p.salePrice ?? p.price ?? p.regularPrice)
  const original = toNumber(p.originalPrice ?? p.regularPrice, 0) || undefined
  const image = p.image ?? p.thumbnail ?? p.images?.[0] ?? PLACEHOLDER_IMAGE

  return {
    id: String(p._id ?? p.id ?? p.name),
    name: p.name,
    brand: nameOf(p.brand, 'Shoptoo'),
    price,
    originalPrice: original && original > price ? original : undefined,
    discount: p.discount ?? percentOff(price, original),
    image,
    rating: toNumber(p.rating ?? p.averageRating, 0),
    reviewCount: toNumber(p.reviewCount ?? p.numReviews, 0),
    category: nameOf(p.category, 'general').toLowerCase(),
    tags: p.tags ?? [],
    description: p.description ?? '',
    isNew: p.isNew,
    isBestSeller: p.isBestSeller ?? p.isFeatured,
  }
}

/** WooCommerce product -> UI Product. */
export function mapWooProduct(p: WooProduct): Product {
  const price = toNumber(p.sale_price || p.price)
  const original = toNumber(p.regular_price, 0) || undefined
  const stripHtml = (html?: string) => (html ?? '').replace(/<[^>]*>/g, '').trim()

  return {
    id: `woo-${p.id}`,
    name: p.name,
    brand: p.categories?.[0]?.name ?? 'Shoptoo',
    price,
    originalPrice: original && original > price ? original : undefined,
    discount: percentOff(price, original),
    image: p.images?.[0]?.src ?? PLACEHOLDER_IMAGE,
    rating: toNumber(p.average_rating, 0),
    reviewCount: toNumber(p.rating_count, 0),
    category: p.categories?.[0]?.slug ?? 'general',
    tags: [],
    description: stripHtml(p.short_description || p.description),
    isNew: false,
    isBestSeller: p.featured,
  }
}

export interface UiBanner {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  buttonText: string
  link: string
}

export function mapApiBanner(b: ApiBanner, index: number): UiBanner {
  return {
    id: String(b._id ?? b.id ?? index),
    title: b.title ?? '',
    subtitle: b.subtitle ?? '',
    description: b.description ?? '',
    image: b.image ?? b.imageUrl ?? PLACEHOLDER_IMAGE,
    buttonText: b.buttonText ?? 'Shop Now',
    link: b.link ?? '/search',
  }
}

export interface UiBrand {
  id: string
  name: string
  logo: string
  rating: number
  deals: number
}

export function mapApiBrand(b: ApiBrand, index: number): UiBrand {
  return {
    id: String(b._id ?? b.id ?? index),
    name: b.name,
    logo: b.logo ?? b.image ?? '',
    rating: toNumber(b.rating, 0),
    deals: toNumber(b.productCount, 0),
  }
}
