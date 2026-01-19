export interface Product {
  id: number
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