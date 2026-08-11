import { Mail, Gift } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Subscribed! Look out for deals at ${email}`)
    setEmail('')
  }

  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail size={32} />
          </div>
          
          <h2 className="text-3xl font-bold mb-4">
            Stay in the Loop!
          </h2>
          
          <p className="text-xl mb-6 opacity-90">
            Subscribe to get exclusive deals, new arrivals, and special offers delivered straight to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-white text-primary-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <Gift size={20} />
              Subscribe Now
            </button>
          </form>

          <p className="text-sm opacity-80 mt-4">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </div>
  )
}