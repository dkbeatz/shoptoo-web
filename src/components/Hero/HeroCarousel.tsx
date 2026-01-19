import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

import 'swiper/css' // ✅ only this is needed in v12

const slides = [
  {
    id: 1,
    title: "Big Billion Days Sale",
    subtitle: "Up to 70% Off",
    description: "On all electronics & appliances",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
    color: "from-primary-500 to-primary-700",
    buttonText: "Shop Now",
  },
  {
    id: 2,
    title: "Fashion Festival",
    subtitle: "Min 50% Off",
    description: "On top brands & latest styles",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
    color: "from-purple-500 to-pink-500",
    buttonText: "Explore Fashion",
  },
  {
    id: 3,
    title: "Home Makeover",
    subtitle: "Starting at $99",
    description: "Furniture & decor for every room",
    image:
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80",
    color: "from-amber-500 to-orange-500",
    buttonText: "Buy Now",
  },
]

export default function HeroCarousel() {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-xl">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        spaceBetween={0}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="h-[500px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />

              <div
                className={`absolute inset-0 bg-gradient-to-r ${slide.color} bg-opacity-90`}
              >
                <div className="container-custom flex h-full items-center">
                  <div className="max-w-xl text-white">
                    <h3 className="mb-4 text-4xl font-bold md:text-5xl">
                      {slide.title}
                    </h3>
                    <p className="mb-2 text-3xl font-bold">
                      {slide.subtitle}
                    </p>
                    <p className="mb-8 text-xl opacity-90">
                      {slide.description}
                    </p>
                    <button className="btn-secondary px-8 py-4 text-lg">
                      {slide.buttonText} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Quick Links Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
            {[
              "Free Delivery",
              "Easy Returns",
              "Secure Payment",
              "24/7 Support",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                  <span className="font-bold text-primary-600">✓</span>
                </div>
                <div>
                  <p className="font-semibold">{item}</p>
                  <p className="text-sm text-gray-600">
                    Shop with confidence
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
