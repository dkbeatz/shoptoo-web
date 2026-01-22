import { ChevronDown, Smartphone, Shirt, Home, Car, Gamepad2 } from 'lucide-react'
import React from 'react'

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
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-2">
              {/* All Categories Button */}
              <div
                className="flex items-center gap-1 bg-white rounded-md text-xs px-2 py-1 cursor-pointer hover:bg-[#91E92E] transition-colors duration-200"
              >                <span className="text-black text-xs font-bold">All Categories</span>
                <ChevronDown size={18} />
              </div>

              {/* Category Buttons */}
              {categories.map((cat, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 bg-[#91E92E] rounded-md text-xs px-8 py-1 cursor-pointer hover:bg-white transition-colors duration-200"
                >
                  {React.cloneElement(cat.icon, { size: 18, className: 'text-black' })}
<span className="text-black text-xs font-bold">{cat.label}</span>
                </div>



              ))}
            </div>

           
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="container-custom py-2">
            <div className="grid grid-cols-4 gap-2">
              {categories.map((cat, index) => (
                <button
                  key={index}
                  className="flex flex-col items-center p-1 bg-[#91E92E] border border-gray-400 hover:bg-gray-200 rounded-md text-xs transition-colors duration-200"
                >
                  <div className="text-black mb-1">
                    {React.cloneElement(cat.icon, { size: 20 })}
                  </div>
                  <span className="text-xs text-black">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
