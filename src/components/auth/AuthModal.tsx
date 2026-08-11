import { useState, useEffect } from 'react'
import { X, User, Mail, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { useUiStore } from '../../store/ui.store'
import { useAuthStore } from '../../store/auth.store'
import { emailService } from '../../services/email.service'
import { isApiConfigured } from '../../services/apiClient'

export default function AuthModal() {
  const isOpen = useUiStore((s) => s.isAuthOpen)
  const authMode = useUiStore((s) => s.authMode)
  const openAuth = useUiStore((s) => s.openAuth)
  const closeAuth = useUiStore((s) => s.closeAuth)
  const login = useAuthStore((s) => s.login)
  const register = useAuthStore((s) => s.register)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setName('')
      setEmail('')
      setPassword('')
      setError('')
    }
  }, [isOpen, authMode])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const result =
      authMode === 'login' ? login(email, password) : register(name, email, password)

    if (!result.success) {
      setError(result.error ?? 'Something went wrong.')
      return
    }

    // New signups get a welcome email -> POST /api/v1/email/welcome
    if (authMode === 'register' && isApiConfigured()) {
      emailService.welcome({ email, name }).catch(() => {
        /* best-effort; registration already succeeded locally */
      })
    }

    toast.success(authMode === 'login' ? 'Welcome back!' : 'Account created!')
    closeAuth()
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={closeAuth} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <button
          onClick={closeAuth}
          className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex gap-6 border-b mb-6">
          <button
            onClick={() => openAuth('login')}
            className={`pb-3 text-sm font-bold uppercase tracking-wide transition-colors ${
              authMode === 'login'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-400'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => openAuth('register')}
            className={`pb-3 text-sm font-bold uppercase tracking-wide transition-colors ${
              authMode === 'register'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-400'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {authMode === 'register' && (
            <div className="relative">
              <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          <div className="relative">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="relative">
            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button type="submit" className="btn-primary w-full py-2.5">
            {authMode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-4">
          Demo account only — stored on this device, not a real service.
        </p>
      </div>
    </div>
  )
}
