import type { Category } from "../types";

export const categories: Category[] = [
  {
    id: 1,
    slug: "electronics",
    name: "Electronics",
    icon: "📱",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=80",
    count: 2456,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    slug: "fashion",
    name: "Fashion",
    icon: "👗",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80",
    count: 1890,
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 3,
    slug: "home-kitchen",
    name: "Home & Kitchen",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=400&q=80",
    count: 1567,
    color: "from-amber-500 to-orange-500"
  },
  {
    id: 4,
    slug: "beauty",
    name: "Beauty",
    icon: "💄",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80",
    count: 2345,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 5,
    slug: "sports",
    name: "Sports",
    icon: "⚽",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80",
    count: 987,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 6,
    slug: "books",
    name: "Books",
    icon: "📚",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80",
    count: 876,
    color: "from-indigo-500 to-blue-500"
  },
  {
    id: 7,
    slug: "toys-games",
    name: "Toys & Games",
    icon: "🎮",
    image: "https://images.unsplash.com/photo-1531416738519-cf1b25c203cc?auto=format&fit=crop&w=400&q=80",
    count: 654,
    color: "from-red-500 to-pink-500"
  },
  {
    id: 8,
    slug: "health",
    name: "Health",
    icon: "💊",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80",
    count: 543,
    color: "from-teal-500 to-green-500"
  }
]

// Maps a category slug to the `category` field used on Product records in
// data/products.ts. Categories with no entry here have no products yet.
export const CATEGORY_TO_PRODUCT_FIELD: Record<string, string> = {
  electronics: "electronics",
  fashion: "fashion",
  "home-kitchen": "home",
}
