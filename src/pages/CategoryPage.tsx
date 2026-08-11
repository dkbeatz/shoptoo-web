import { useParams, Link } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'
import { categories, CATEGORY_TO_PRODUCT_FIELD } from '../data/categories'
import ProductGrid from '../components/Products/ProductGrid'
import LoadingSkeleton from '../components/skeleton/LoadingSkeleton'
import { useProducts } from '../hooks/useCatalog'

export default function CategoryPage() {
  const { slug } = useParams()
  const { data: products = [], loading } = useProducts()

  const isNewArrivals = slug === 'new-arrivals'
  const category = categories.find((c) => c.slug === slug)

  const title = isNewArrivals ? 'New Arrivals' : category?.name ?? 'Category'
  const icon = isNewArrivals ? '✨' : category?.icon ?? '🛍️'

  // Local seed data uses short category keys ("home"); API records may use the
  // full display name ("Home & Kitchen"), so match either.
  const matchingProducts = isNewArrivals
    ? products.filter((p) => p.isNew)
    : products.filter((p) => {
        if (!slug) return false
        const value = p.category.toLowerCase()
        const mapped = CATEGORY_TO_PRODUCT_FIELD[slug]
        return (
          value === mapped ||
          value === slug ||
          value === category?.name.toLowerCase() ||
          value.replace(/[^a-z]/g, '') === slug.replace(/[^a-z]/g, '')
        )
      })

  return (
    <div className="container-custom py-6 md:py-10">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
          <span>{icon}</span> {title}
        </h1>
        <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full mt-2"></div>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : matchingProducts.length > 0 ? (
        <ProductGrid products={matchingProducts} columns={4} />
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 text-gray-500 gap-3">
          <PackageSearch size={48} className="text-gray-300" />
          <p className="text-lg font-medium">No products in this category yet.</p>
          <p className="text-sm">Check back soon, or explore what's available now.</p>
          <Link to="/" className="mt-4 text-primary-600 font-semibold hover:underline">
            ← Back to shopping
          </Link>
        </div>
      )}
    </div>
  )
}
