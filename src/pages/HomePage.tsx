import HeroCarousel from '../components/Hero/HeroCarousel'
import FlashDeals from '../components/Deals/FlashDeals'
import ProductGrid from '../components/Products/ProductGrid'
import Newsletter from '../components/Layout/Newsletter'
import Testimonials from '../components/Layout/Testimonials'
import LoadingSkeleton from '../components/skeleton/LoadingSkeleton'
import TopBrands from '../components/Hero/TopBrands'
import MobileAppBanner from '../components/Hero/MobileAppBanner'
import { useProducts } from '../hooks/useCatalog'

export default function HomePage() {
  // /api/v1/product_route/getall, falling back to local seed data.
  const { data: products = [], loading } = useProducts()

  const byCategory = (needle: string) =>
    products.filter((p) => p.category.toLowerCase().includes(needle))

  const electronics = byCategory('electronic')
  const fashion = byCategory('fashion')
  const home = byCategory('home')
  const bestSellers = products.filter((p) => p.isBestSeller)

  return (
    <>
      {/* Hero Section */}
      <section className="mb-8 mt-2 md:mb-12 px-4 md:px-6">
        <HeroCarousel />
      </section>

      {/* Flash Deals */}
      <section id="flash-deals" className="mb-10 md:mb-16 px-4 md:px-6 scroll-mt-32">
        <FlashDeals />
      </section>

      {loading ? (
        <div className="px-4 md:px-6">
          <LoadingSkeleton />
        </div>
      ) : (
        <>
          {electronics.length > 0 && (
            <section className="mb-10 md:mb-16 px-4 md:px-6">
              <ProductGrid
                title="📱 Electronics Corner"
                products={electronics}
                categorySlug="electronics"
                columns={4}
              />
            </section>
          )}

          {fashion.length > 0 && (
            <section className="mb-10 md:mb-16 px-4 md:px-6">
              <ProductGrid
                title="👕 Fashion Corner"
                products={fashion}
                categorySlug="fashion"
                columns={4}
              />
            </section>
          )}

          {home.length > 0 && (
            <section className="mb-10 md:mb-16 px-4 md:px-6">
              <ProductGrid
                title="🏠 Home Corner"
                products={home}
                categorySlug="home-kitchen"
                columns={4}
              />
            </section>
          )}
        </>
      )}

      {/* Top Brands */}
      <section className="mb-10 md:mb-16 px-4 md:px-6">
        <TopBrands />
      </section>

      {/* Mobile App Banner */}
      <section className="mb-10 md:mb-16 px-4 md:px-6">
        <MobileAppBanner />
      </section>

      {/* Best Sellers */}
      <section id="best-sellers" className="mb-10 md:mb-16 px-4 md:px-6 scroll-mt-32">
        <ProductGrid
          title="⭐ Best Sellers"
          products={bestSellers.length > 0 ? bestSellers : products}
          columns={4}
        />
      </section>

      {/* Testimonials */}
      <section className="mb-10 md:mb-16 px-4 md:px-6">
        <Testimonials />
      </section>

      {/* Newsletter */}
      <section className="mb-10 md:mb-16 px-4 md:px-6">
        <Newsletter />
      </section>
    </>
  )
}
