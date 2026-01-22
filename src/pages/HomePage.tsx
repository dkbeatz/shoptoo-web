import { Suspense } from 'react'
import Header from '../components/Header/Header'
import HeroCarousel from '../components/Hero/HeroCarousel'
import FlashDeals from '../components/Deals/FlashDeals'
import ProductGrid from '../components/Products/ProductGrid'
import Newsletter from '../components/Layout/Newsletter'
import LoadingSkeleton from '../components/skeleton/LoadingSkeleton'
import FeaturedSection from '../components/Deals/FeaturedSection'
import Footer from '../components/Layout/Footer'
import TopBrands from '../components/Hero/TopBrands'
import MobileAppBanner from '../components/Hero/MobileAppBanner'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <Suspense fallback={<LoadingSkeleton />}>
        <main className="w-full max-w-[100vw] overflow-x-hidden">
          {/* Hero Section */}
          <section className="mb-8 mt-2 md:mb-12 px-4 md:px-6">
            <HeroCarousel />
          </section>

        

          {/* Flash Deals */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <FlashDeals />
          </section>

       

         
          

          {/* Mobile App Banner */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <MobileAppBanner />
          </section>

     

          {/* Best Sellers */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <ProductGrid 
              title="⭐ Best Sellers"
              columns={4}
            />
          </section>

          {/* Newsletter */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <Newsletter />
          </section>
        </main>
      </Suspense>

      <Footer />
    </div>
  )
}