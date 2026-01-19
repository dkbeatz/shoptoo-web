import { Suspense } from 'react'
import Header from '../components/Header/Header'
import HeroCarousel from '../components/Hero/HeroCarousel'
import FlashDeals from '../components/Deals/FlashDeals'
import CategoryShowcase from '../components/Category/CategoryShowcase'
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
          <section className="mb-8 md:mb-12 px-4 md:px-6">
            <HeroCarousel />
          </section>

          {/* Categories */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <CategoryShowcase />
          </section>

          {/* Top Brands */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <TopBrands />
          </section>

          {/* Flash Deals */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <FlashDeals />
          </section>

          {/* Daily Deals Banner */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <div className="relative bg-gradient-to-r from-primary-500 via-primary-600 to-emerald-500 rounded-2xl md:rounded-3xl p-6 md:p-10 text-white overflow-hidden shadow-2xl">
              {/* Animated Background Elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-300/20 rounded-full blur-2xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-xl"></div>
              </div>
              
              {/* Pattern Overlay */}
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="max-w-xl mb-8 md:mb-0">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                      <span className="text-sm font-bold">🔥 LIMITED TIME</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-150"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-300"></div>
                      </div>
                    </div>
                    
                    <h3 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                      DAILY DEALS
                      <span className="block text-2xl md:text-4xl text-emerald-200">UP TO 70% OFF!</span>
                    </h3>
                    
                    <p className="text-lg md:text-xl mb-6 opacity-90 max-w-md">
                      Don't miss out on today's exclusive flash sales & special offers!
                    </p>
                    
                    <div className="flex flex-wrap gap-3">
                      <button className="bg-white text-primary-700 font-bold py-3 px-6 md:px-8 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-2">
                        <span>🎯 Shop Daily Deals</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                      
                      <button className="bg-transparent border-2 border-white/30 backdrop-blur-sm text-white font-bold py-3 px-6 rounded-xl hover:bg-white/10 transition-all duration-300">
                        View All Offers
                      </button>
                    </div>
                  </div>
                  
                  {/* Countdown Timer */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <p className="text-sm font-semibold mb-3 text-center">OFFER ENDS IN</p>
                    <div className="flex gap-3">
                      {[
                        { label: 'HOURS', value: '04' },
                        { label: 'MINUTES', value: '30' },
                        { label: 'SECONDS', value: '45' }
                      ].map((item, idx) => (
                        <div key={idx} className="text-center">
                          <div className="bg-gradient-to-b from-white to-gray-100 text-primary-700 rounded-xl w-16 h-16 flex items-center justify-center text-2xl font-bold shadow-lg">
                            {item.value}
                          </div>
                          <p className="text-xs mt-2 opacity-90">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trending Products */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <FeaturedSection 
              title="🔥 Trending Now"
              category="electronics"
            />
          </section>

          {/* Fashion Section */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <FeaturedSection 
              title="👗 Fashion & Lifestyle"
              category="fashion"
            />
          </section>

          {/* Mobile App Banner */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <MobileAppBanner />
          </section>

          {/* Home & Kitchen */}
          <section className="mb-10 md:mb-16 px-4 md:px-6">
            <FeaturedSection 
              title="🏡 Home & Kitchen"
              category="home"
            />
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