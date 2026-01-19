export interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviews: number
  images: string[]
  category: string
  tags: string[]
  brand: string
  specifications: Record<string, string>
  inStock: boolean
  quantity: number
  sku: string
}

export interface Category {
  id: number
  name: string
  slug: string
  image: string
  productCount: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface Review {
  id: number
  productId: number
  userId: number
  userName: string
  rating: number
  comment: string
  date: string
  verified: boolean
}