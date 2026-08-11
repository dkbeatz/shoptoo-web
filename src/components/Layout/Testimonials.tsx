import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Amina K.',
    role: 'Verified Buyer',
    rating: 5,
    text: 'Fast delivery and the products always match the photos. Shoptoo is my go-to for everything now.',
    avatar: 'https://i.pravatar.cc/100?img=32',
  },
  {
    name: 'David M.',
    role: 'Verified Buyer',
    rating: 5,
    text: 'Great prices and the support team sorted out my order within minutes. Highly recommend.',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    name: 'Grace T.',
    role: 'Verified Buyer',
    rating: 4,
    text: 'Wide range of categories in one place, from electronics to home decor. Checkout is super smooth.',
    avatar: 'https://i.pravatar.cc/100?img=45',
  },
]

export default function Testimonials() {
  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What Our Customers Say</h2>
        <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full mt-2 mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white rounded-2xl p-6 shadow-lg relative"
          >
            <Quote className="text-primary-100" size={40} />

            <div className="flex items-center gap-1 mt-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < t.rating ? 'fill-accent-500 text-accent-500' : 'text-gray-300'}
                />
              ))}
            </div>

            <p className="text-gray-600 mb-6">{t.text}</p>

            <div className="flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
