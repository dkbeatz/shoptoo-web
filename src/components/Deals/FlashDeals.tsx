import { Clock, Zap } from 'lucide-react'
import CountdownTimer from './CountdownTimer'
import DealCard from './DealCard'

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
  }
]

export default function FlashDeals() {
  return (
    <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Zap className="text-primary-600" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Flash Deals</h2>
            <p className="text-gray-600">Limited time offers</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock size={20} className="text-accent-500" />
            <span className="font-semibold">Ends in:</span>
          </div>
          <CountdownTimer hours={4} minutes={30} />
          <button className="text-primary-600 font-semibold hover:text-primary-700">
            View All →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashDeals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium">Deals ending soon!</span>
          <span className="text-sm font-medium">85% claimed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-gradient-to-r from-primary-500 to-accent-500 h-2.5 rounded-full animate-pulse-slow" 
            style={{ width: '85%' }}
          ></div>
        </div>
      </div>
    </div>
  )
}