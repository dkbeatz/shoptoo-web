import { useSearchParams, Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import ProductGrid from '../components/Products/ProductGrid'
import LoadingSkeleton from '../components/skeleton/LoadingSkeleton'
import { useApi } from '../hooks/useApi'
import { useProducts } from '../hooks/useCatalog'
import { wooService } from '../services/woo.service'
import { mapWooProduct } from '../services/mappers'
import type { Product } from '../types'

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()
  const q = query.toLowerCase()

  const { data: products = [], loading } = useProducts()

  // Also search the WooCommerce catalogue (/api/v1/woo/products/search).
  const { data: wooResults = [], loading: wooLoading } = useApi<Product[]>(
    (signal) => wooService.searchProducts(query, signal).then((list) => (list ?? []).map(mapWooProduct)),
    [query],
    { fallback: [], enabled: q.length > 0 }
  )

  const localResults = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
    : []

  const seen = new Set<string>()
  const results = [...localResults, ...wooResults].filter((p) => {
    const key = String(p.id)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  const isLoading = loading || wooLoading

  return (
    <div className="container-custom py-6 md:py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
        {query ? `Search results for "${query}"` : 'Search'}
      </h1>
      <p className="text-gray-500 mb-8">
        {isLoading ? 'Searching…' : `${results.length} product${results.length === 1 ? '' : 's'} found`}
      </p>

      {isLoading ? (
        <LoadingSkeleton />
      ) : results.length > 0 ? (
        <ProductGrid products={results} columns={4} />
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 text-gray-500 gap-3">
          <SearchX size={48} className="text-gray-300" />
          <p className="text-lg font-medium">No products matched your search.</p>
          <p className="text-sm">Try a different keyword, or browse categories instead.</p>
          <Link to="/" className="mt-4 text-primary-600 font-semibold hover:underline">
            ← Back to shopping
          </Link>
        </div>
      )}
    </div>
  )
}
