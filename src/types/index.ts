/** Product ids are numbers for local seed data and strings for API records. */
export type ProductId = string | number

export interface Product {
  id: ProductId
  name: string
  brand: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  rating: number
  reviewCount: number
  category: string
  tags: string[]
  description: string
  isNew?: boolean
  isBestSeller?: boolean
}

export interface Category {
  id: number
  slug: string
  name: string
  icon: string
  image: string
  count: number
  color: string
}

export interface Deal {
  id: number
  name: string
  brand: string
  originalPrice: number
  discountedPrice: number
  discount: number
  image: string
  rating: number
  sold: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartLine {
  id: string
  refId: ProductId
  kind: 'product' | 'deal'
  name: string
  brand: string
  price: number
  image: string
  quantity: number
}

export interface AuthUser {
  name: string
  email: string
}