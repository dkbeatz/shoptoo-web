import { ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import DealCard from './DealCard'
import { useRef } from 'react'

const flashDeals = [
  {
    id: 1,
    name: "Wireless Headphones",
    brand: "Sony",
    originalPrice: 199.99,
    discountedPrice: 129.99,
    discount: 35,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    sold: 234
  },
  {
    id: 2,
    name: "Smart Watch Series 8",
    brand: "Apple",
    originalPrice: 399.99,
    discountedPrice: 329.99,
    discount: 18,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80",
    rating: 4.8,
    sold: 189
  },
  {
    id: 3,
    name: "Gaming Laptop",
    brand: "ASUS",
    originalPrice: 1499.99,
    discountedPrice: 1199.99,
    discount: 20,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    sold: 56
  },
  {
    id: 4,
    name: "DSLR Camera",
    brand: "Canon",
    originalPrice: 899.99,
    discountedPrice: 699.99,
    discount: 22,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    sold: 123
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    brand: "JBL",
    originalPrice: 129.99,
    discountedPrice: 89.99,
    discount: 31,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=300&q=80",
    rating: 4.4,
    sold: 312
  },
  {
    id: 6,
    name: "Fitness Tracker",
    brand: "Fitbit",
    originalPrice: 149.99,
    discountedPrice: 99.99,
    discount: 33,
    image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=300&q=80",
    rating: 4.3,
    sold: 189
  },
  {
    id: 7,
    name: "Tablet Pro",
    brand: "Samsung",
    originalPrice: 449.99,
    discountedPrice: 349.99,
    discount: 22,
    image: "https://images.unsplash.com/photo-1546054451-aa224b87c21a?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    sold: 78
  },
  {
    id: 8,
    name: "Wireless Earbuds",
    brand: "Bose",
    originalPrice: 249.99,
    discountedPrice: 179.99,
    discount: 28,
    image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e8?auto=format&fit=crop&w=300&q=80",
    rating: 4.7,
    sold: 145
  },
  {
    id: 9,
    name: "Gaming Mouse",
    brand: "Logitech",
    originalPrice: 79.99,
    discountedPrice: 49.99,
    discount: 38,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=300&q=80",
    rating: 4.5,
    sold: 267
  },
  {
    id: 10,
    name: "4K Monitor",
    brand: "LG",
    originalPrice: 299.99,
    discountedPrice: 229.99,
    discount: 23,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=300&q=80",
    rating: 4.6,
    sold: 92
  }
]

export default function FlashDeals() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      const container = scrollContainerRef.current
      if (direction === 'left') {
        container.scrollLeft -= scrollAmount
      } else {
        container.scrollLeft += scrollAmount
      }
    }
  }

  return (
    <div className="bg-gradient-to-r from-primary-50 to-accent-50 ">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
    
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Flash Deals</h2>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        
          <button
            onClick={() => toast("You're viewing all current flash deals!", { icon: '⚡' })}
            className="btn-primary whitespace-nowrap hover:shadow-lg transition-shadow"
          >
            View All →
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 bg-white/90 backdrop-blur-sm hover:bg-white w-10 h-10 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-200"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
        
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 bg-white/90 backdrop-blur-sm hover:bg-white w-10 h-10 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-all duration-200"
        >
          <ChevronRight size={24} className="text-gray-700" />
        </button>

        {/* Products Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-4 pb-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {flashDeals.map((deal) => (
            <div 
              key={deal.id} 
              className="flex-shrink-0 w-[calc(14.285%-1rem)] min-w-[200px] md:min-w-[230px] snap-start"
            >
              <DealCard deal={deal} />
            </div>
          ))}
        </div>
      </div>

  

    </div>
  )
}