/** Entity shapes returned by the Shoptoo backend (/api/v1/...). */

export interface ApiBanner {
  _id?: string
  id?: string
  title?: string
  subtitle?: string
  description?: string
  image?: string
  imageUrl?: string
  link?: string
  buttonText?: string
  isActive?: boolean
  position?: number
}

export interface ApiBrand {
  _id?: string
  id?: string
  name: string
  logo?: string
  image?: string
  description?: string
  rating?: number
  productCount?: number
  isActive?: boolean
}

export interface ApiProduct {
  _id?: string
  id?: string | number
  name: string
  brand?: string | { name?: string }
  description?: string
  price?: number
  regularPrice?: number
  originalPrice?: number
  salePrice?: number
  discount?: number
  images?: string[]
  image?: string
  thumbnail?: string
  category?: string | { name?: string; _id?: string }
  categoryId?: string
  tags?: string[]
  rating?: number
  averageRating?: number
  reviewCount?: number
  numReviews?: number
  stock?: number
  inStock?: boolean
  isNew?: boolean
  isBestSeller?: boolean
  isFeatured?: boolean
}

export interface ApiOrderItem {
  productId?: string | number
  name?: string
  quantity: number
  price: number
  image?: string
}

export interface ApiOrder {
  _id?: string
  id?: string
  userId?: string
  items: ApiOrderItem[]
  totalAmount?: number
  total?: number
  status?: string
  paymentStatus?: string
  paymentMethod?: string
  shippingAddress?: ApiShippingAddress
  customerName?: string
  email?: string
  phoneNumber?: string
  createdAt?: string
  updatedAt?: string
}

export interface ApiShippingAddress {
  fullName?: string
  address?: string
  city?: string
  phone?: string
  email?: string
}

export interface ApiServiceType {
  _id?: string
  id?: string
  name: string
  description?: string
  categoryId?: string
  category?: string | { name?: string; _id?: string }
  icon?: string
  image?: string
  basePrice?: number
  isActive?: boolean
}

export type CustomRequestStatus =
  | 'pending'
  | 'reviewing'
  | 'quoted'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'

export interface ApiCustomRequest {
  _id?: string
  id?: string
  userId?: string
  serviceTypeId?: string
  serviceType?: string | { name?: string; _id?: string }
  title?: string
  description: string
  budget?: number
  quantity?: number
  images?: string[]
  status?: CustomRequestStatus | string
  isUrgent?: boolean
  contactName?: string
  contactEmail?: string
  contactPhone?: string
  createdAt?: string
  updatedAt?: string
}

export type PaymentMethod =
  | 'web'
  | 'zimswitch'
  | 'card'
  | 'ecocash'
  | 'onemoney'
  | 'telecash'
  | 'inbucks'

export interface ApiPayment {
  _id?: string
  id?: string
  orderId?: string
  userId?: string
  amount: number
  currency?: string
  method?: PaymentMethod | string
  status?: string
  reference?: string
  pollUrl?: string
  redirectUrl?: string
  email?: string
  phoneNumber?: string
  createdAt?: string
}

export interface ApiPaymentInitResponse {
  success?: boolean
  message?: string
  redirectUrl?: string
  pollUrl?: string
  reference?: string
  paymentId?: string
  instructions?: string
  status?: string
}

export interface WooProduct {
  id: number
  name: string
  price?: string
  regular_price?: string
  sale_price?: string
  description?: string
  short_description?: string
  images?: { src: string; alt?: string }[]
  categories?: { id: number; name: string; slug: string }[]
  average_rating?: string
  rating_count?: number
  stock_status?: string
  on_sale?: boolean
  featured?: boolean
}

export interface WooCategory {
  id: number
  name: string
  slug: string
  count?: number
  image?: { src: string } | null
}

export interface PaginatedResponse<T> {
  data: T[]
  page?: number
  perPage?: number
  total?: number
  totalPages?: number
}
