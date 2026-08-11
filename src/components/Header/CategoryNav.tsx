import { ChevronDown, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'

const navItems = [
  { slug: 'new-arrivals', name: 'New Arrivals', icon: '✨' },
  ...categories.map((c) => ({ slug: c.slug, name: c.name, icon: c.icon })),
]

export default function CategoryNav({
  isOpen,
  onNavigate,
}: {
  isOpen: boolean
  onNavigate?: () => void
}) {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-t">
        <div className="container-custom">
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-2 flex-wrap">
              {/* All Categories Button */}
              <Link
                to="/search"
                className="flex items-center gap-1 bg-white rounded-md text-xs px-2 py-1 cursor-pointer hover:bg-[#91E92E] transition-colors duration-200"
              >
                <span className="text-black text-xs font-bold">All Categories</span>
                <ChevronDown size={18} />
              </Link>

              {/* Category Buttons */}
              {navItems.map((item) => (
                <Link
                  key={item.slug}
                  to={`/category/${item.slug}`}
                  className="flex items-center gap-1 bg-[#91E92E] rounded-md text-xs px-4 py-1 cursor-pointer hover:bg-white transition-colors duration-200"
                >
                  {item.slug === 'new-arrivals' ? (
                    <Sparkles size={16} className="text-black" />
                  ) : (
                    <span className="text-base leading-none">{item.icon}</span>
                  )}
                  <span className="text-black text-xs font-bold whitespace-nowrap">{item.name}</span>
                </Link>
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
              {navItems.map((item) => (
                <Link
                  key={item.slug}
                  to={`/category/${item.slug}`}
                  onClick={onNavigate}
                  className="flex flex-col items-center p-1 bg-[#91E92E] border border-gray-400 hover:bg-gray-200 rounded-md text-xs transition-colors duration-200"
                >
                  <div className="text-black mb-1">
                    {item.slug === 'new-arrivals' ? (
                      <Sparkles size={20} />
                    ) : (
                      <span className="text-lg leading-none">{item.icon}</span>
                    )}
                  </div>
                  <span className="text-xs text-black">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
