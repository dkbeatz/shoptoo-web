import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { customRequestService } from '../services/customRequest.service'
import { isApiConfigured } from '../services/apiClient'
import { useServiceTypes, useUserCustomRequests } from '../hooks/useCatalog'
import { useAuthStore } from '../store/auth.store'

export default function CustomRequestPage() {
  const user = useAuthStore((s) => s.user)
  const { data: serviceTypes = [], loading: loadingTypes } = useServiceTypes()
  const { data: myRequests = [], refetch } = useUserCustomRequests(user?.email)

  const [form, setForm] = useState({
    serviceTypeId: '',
    title: '',
    description: '',
    budget: '',
    quantity: '1',
    isUrgent: false,
    contactName: user?.name ?? '',
    contactEmail: user?.email ?? '',
    contactPhone: '',
    images: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)

  const set = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isApiConfigured()) {
      toast.error('Custom requests need a configured backend (VITE_API_BASE_URL).')
      return
    }

    setSubmitting(true)
    try {
      const created = await customRequestService.create({
        userId: user?.email,
        serviceTypeId: form.serviceTypeId || undefined,
        title: form.title,
        description: form.description,
        budget: form.budget ? Number(form.budget) : undefined,
        quantity: Number(form.quantity) || 1,
        isUrgent: form.isUrgent,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        images: form.images
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        status: 'pending',
      })

      setSubmittedId(String(created?._id ?? created?.id ?? 'submitted'))
      toast.success('Request submitted!')
      refetch()
    } catch (err) {
      toast.error((err as Error).message || 'Could not submit your request.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submittedId) {
    return (
      <div className="container-custom py-20 text-center flex flex-col items-center gap-4">
        <CheckCircle2 size={56} className="text-primary-500" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Request Submitted!</h1>
        <p className="text-gray-600 max-w-md">
          Our team will review your request and get back to you with a quote.
        </p>
        <div className="flex gap-3 mt-2">
          <button onClick={() => setSubmittedId(null)} className="btn-primary px-6 py-3">
            Submit Another
          </button>
          <Link
            to="/"
            className="px-6 py-3 border-2 border-primary-500 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-custom py-6 md:py-10">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Sparkles className="text-primary-500" /> Request a Custom Order
        </h1>
        <p className="text-gray-500 mt-1">
          Can't find what you need? Tell us what you're after and we'll source it for you.
        </p>
        <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full mt-2"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 space-y-4 bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Service type</label>
            <select
              value={form.serviceTypeId}
              onChange={(e) => set('serviceTypeId', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">
                {loadingTypes ? 'Loading service types…' : 'Select a service type'}
              </option>
              {serviceTypes.map((t) => (
                <option key={String(t._id ?? t.id)} value={String(t._id ?? t.id)}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <input
            required
            placeholder="Short title (e.g. Custom office chairs)"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />

          <textarea
            required
            rows={5}
            placeholder="Describe exactly what you need — sizes, colours, materials, deadlines…"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="number"
              min="0"
              placeholder="Budget (USD, optional)"
              value={form.budget}
              onChange={(e) => set('budget', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) => set('quantity', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <input
            placeholder="Reference image URLs (comma separated, optional)"
            value={form.images}
            onChange={(e) => set('images', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              required
              placeholder="Your name"
              value={form.contactName}
              onChange={(e) => set('contactName', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.contactEmail}
              onChange={(e) => set('contactEmail', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              required
              placeholder="Phone"
              value={form.contactPhone}
              onChange={(e) => set('contactPhone', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isUrgent}
              onChange={(e) => set('isUrgent', e.target.checked)}
              className="w-4 h-4 accent-primary-500"
            />
            Mark this request as urgent
          </label>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 disabled:opacity-60">
            {submitting && <Loader2 size={18} className="animate-spin" />}
            {submitting ? 'Submitting…' : 'Submit Request'}
          </button>
        </form>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Your Requests</h2>
          {!user ? (
            <p className="text-sm text-gray-500">Log in to track your previous requests.</p>
          ) : myRequests.length === 0 ? (
            <p className="text-sm text-gray-500">No requests yet.</p>
          ) : (
            <ul className="space-y-3">
              {myRequests.map((r) => (
                <li key={String(r._id ?? r.id)} className="border-b border-gray-100 pb-3 last:border-0">
                  <p className="font-medium text-gray-900 text-sm line-clamp-1">
                    {r.title || r.description}
                  </p>
                  <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 capitalize">
                    {String(r.status ?? 'pending').replace('_', ' ')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
