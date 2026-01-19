import { ChevronDown, Smartphone, Shirt, Home, Car, Gamepad2 } from 'lucide-react'

const categories = [
  { icon: <Smartphone />, label: 'Electronics' },
  { icon: <Shirt />, label: 'Fashion' },
  { icon: <Home />, label: 'Home & Kitchen' },
  { icon: <Gamepad2 />, label: 'Gaming' },
  { icon: <Car />, label: 'Automotive' },
  { icon: <Smartphone />, label: 'Mobiles' },
  { icon: <Smartphone />, label: 'Appliances' },
  { icon: <Smartphone />, label: 'Beauty' },
]

export default function CategoryNav({ isOpen }: { isOpen: boolean }) {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-t">
        <div className="container-custom">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-8">
              <button className="flex items-center gap-2 font-semibold text-gray-700 hover:text-primary-600">
                <span>All Categories</span>
                <ChevronDown size={16} />
              </button>
              
              {categories.map((cat, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 text-gray-600 hover:text-primary-600"
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
            
            <button className="text-primary-600 font-semibold hover:text-primary-700">
              Today's Deals 🎁
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="container-custom py-4">
            <div className="grid grid-cols-4 gap-4">
              {categories.map((cat, index) => (
                <button
                  key={index}
                  className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div className="text-primary-600 mb-2">{cat.icon}</div>
                  <span className="text-sm text-gray-700">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}