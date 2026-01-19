import { ChevronRight, Sparkles } from 'lucide-react'
import CategoryCard from './CategoryCard'

const categories = [
  {
    id: 1,
    name: 'Smartphones',
    icon: '📱',
    count: 12540,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=300&q=80',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50'
  },
  {
    id: 2,
    name: 'Fashion',
    icon: '👗',
    count: 89230,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50'
  },
  {
    id: 3,
    name: 'Electronics',
    icon: '💻',
    count: 45670,
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80',
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-gradient-to-br from-purple-50 to-indigo-50'
  },
  {
    id: 4,
    name: 'Home & Kitchen',
    icon: '🏠',
    count: 34560,
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=300&q=80',
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50'
  },
  {
    id: 5,
    name: 'Beauty',
    icon: '💄',
    count: 28940,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80',
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-gradient-to-br from-red-50 to-orange-50'
  },
  {
    id: 6,
    name: 'Sports',
    icon: '⚽',
    count: 15680,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=300&q=80',
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-gradient-to-br from-amber-50 to-yellow-50'
  },
  {
    id: 7,
    name: 'Books',
    icon: '📚',
    count: 89320,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-gradient-to-br from-violet-50 to-purple-50'
  },
  {
    id: 8,
    name: 'Toys & Games',
    icon: '🎮',
    count: 23450,
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=300&q=80',
    color: 'from-cyan-500 to-teal-500',
    bgColor: 'bg-gradient-to-br from-cyan-50 to-teal-50'
  }
]

export default function CategoryShowcase() {
  return (
    <div className="relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/20 to-transparent rounded-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 px-4">
          <div className="relative">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-xl shadow-lg">
                <Sparkles className="text-white" size={24} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Shop by Category
                <span className="block text-lg md:text-xl text-primary-600 font-normal">
                  Browse popular collections
                </span>
              </h2>
            </div>
            
            {/* Decorative Line */}
            <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full"></div>
          </div>
          
          <button className="group mt-4 md:mt-0 inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary-50 to-emerald-50 hover:from-primary-100 hover:to-emerald-100 text-primary-700 font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
            <span>View All Categories</span>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="relative">
          {/* Scroll Container */}
          <div className="overflow-x-auto pb-6 md:pb-0 scrollbar-hide">
            <div className="grid grid-flow-col auto-cols-max md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 px-4 min-w-max md:min-w-0">
              {categories.map((category) => (
                <div key={category.id} className="w-[280px] md:w-auto">
                  <CategoryCard category={category} />
                </div>
              ))}
            </div>
          </div>
          
          {/* Scroll Indicators for Mobile */}
          <div className="md:hidden flex justify-center gap-2 mt-6">
            {[...Array(4)].map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all ${idx === 0 ? 'bg-primary-500 w-6' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>

        {/* Promo Banner */}
        <div className="mt-10 px-4">
          <div className="bg-gradient-to-r from-primary-500/10 to-emerald-500/10 border-2 border-dashed border-primary-200 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white rounded-xl shadow-lg">
                  <span className="text-3xl">🎁</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Special Category Deals</h3>
                  <p className="text-gray-600">Extra 15% off on selected categories</p>
                </div>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-emerald-500 text-black font-bold rounded-xl hover:shadow-lg transition-all hover:scale-105 active:scale-95">
                Claim Offer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}