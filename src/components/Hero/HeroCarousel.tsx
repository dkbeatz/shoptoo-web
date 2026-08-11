import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'
import 'swiper/css'
import { useBanners } from '../../hooks/useCatalog'

const fallbackSlides = [
  {
    id: 1,
    title: "Big Billion Days Sale",
    subtitle: "Up to 70% Off",
    description: "On all electronics & appliances",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
    color: "from-primary-500 to-primary-700",
    buttonText: "Shop Now",
    to: "/category/electronics",
  },
  {
    id: 2,
    title: "Fashion Festival",
    subtitle: "Min 50% Off",
    description: "On top brands & latest styles",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
    color: "from-purple-500 to-pink-500",
    buttonText: "Explore Fashion",
    to: "/category/fashion",
  },
  {
    id: 3,
    title: "Home Makeover",
    subtitle: "Starting at $99",
    description: "Furniture & decor for every room",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80",
    color: "from-amber-500 to-orange-500",
    buttonText: "Buy Now",
    to: "/category/home-kitchen",
  },
]

const staticBanners = [
  {
    id: 1,
    title: "Trending Now",
    subtitle: "New Collection",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    tag: "Limited",
    tagColor: "bg-red-500",
    link: "/category/new-arrivals",
  },
  {
    id: 2,
    title: "Hot Deals",
    subtitle: "Ends Soon",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
    tag: "24H Only",
    tagColor: "bg-green-500",
    link: "/category/electronics",
  },
]

const slideGradients = [
  'from-primary-500 to-primary-700',
  'from-purple-500 to-pink-500',
  'from-amber-500 to-orange-500',
]

export default function EnhancedHeroSection() {
  const { data: banners } = useBanners()

  // Banners from /api/v1/banner_route/getall when available, else local slides.
  const carouselSlides =
    banners && banners.length > 0
      ? banners.map((b, i) => ({
          id: b.id,
          title: b.title,
          subtitle: b.subtitle,
          description: b.description,
          image: b.image,
          color: slideGradients[i % slideGradients.length],
          buttonText: b.buttonText,
          to: b.link,
        }))
      : fallbackSlides

  return (
    <div className="w-full">
      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Carousel Section - 3/4 width on desktop */}
        <div className="lg:col-span-3 relative rounded-1xl overflow-hidden shadow-2xl group">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            spaceBetween={0}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ 
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            className="h-[400px] md:h-[500px] lg:h-[550px]"
          >
            {carouselSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative h-full">
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} bg-opacity-80`} />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex items-center">
                    <div className="container-custom px-6 md:px-8 lg:px-12">
                      <div className="max-w-xl">
                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                          <span className="text-sm font-semibold text-white">Limited Time Offer</span>
                        </div>

                        {/* Title & Subtitle */}
                        <h1 className="mb-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                          {slide.title}
                        </h1>
                        <div className="mb-3">
                          <span className="inline-block bg-white/90 text-gray-900 text-2xl md:text-3xl font-bold px-4 py-2 rounded-lg">
                            {slide.subtitle}
                          </span>
                        </div>
                        <p className="mb-8 text-xl text-white/90 max-w-md">
                          {slide.description}
                        </p>

                        {/* CTA Button */}
                        <Link
                          to={slide.to}
                          className="group relative inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                        >
                          {slide.buttonText}
                          <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                          <div className="absolute -inset-1 bg-gradient-to-r from-white/30 to-transparent rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <div className="absolute right-6 bottom-6 z-10 flex items-center gap-3">
            <button className="swiper-button-prev flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors">
              ←
            </button>
            <button className="swiper-button-next flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors">
              →
            </button>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-10">
            <div className="h-full bg-white animate-[progress_5s_linear_infinite]" />
          </div>
        </div>

        {/* Static Banners Section - 1/4 width on desktop */}
        <div className="lg:col-span-1 flex flex-col gap-4 md:gap-6">
          {staticBanners.map((banner) => (
            <div
              key={banner.id}
              className="relative rounded-1xl overflow-hidden shadow-xl group h-[calc(50%-0.5rem)] md:h-[calc(50%-0.75rem)] lg:h-[calc(50%-0.75rem)]"
            >
              {/* Banner Image */}
              <div className="absolute inset-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-6 flex flex-col justify-end">
                {/* Tag */}
                <div className="inline-flex">
                  <span className={`${banner.tagColor} text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3`}>
                    {banner.tag}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl font-bold text-white mb-1">
                  {banner.title}
                </h3>
                <p className="text-white/90 mb-4">
                  {banner.subtitle}
                </p>

                {/* Shop Button */}
                <Link
                  to={banner.link}
                  className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors group/btn"
                >
                  Shop Now
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </Link>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

    

      {/* Custom Animation */}
      <style >{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  )
}