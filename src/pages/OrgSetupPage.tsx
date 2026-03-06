import { useState } from 'react'
import { Building2, Upload, ArrowRight } from 'lucide-react'

export default function OrgSetupPage() {
  const [form, setForm] = useState({
    orgName: '',
    orgType: '',
    country: 'PNG',
    province: '',
    contactPhone: '',
    website: '',
  })
  const [loading, setLoading] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.orgName || !form.orgType) return

    setLoading(true)
    // Will integrate with Supabase
    setTimeout(() => {
      setLoading(false)
      window.location.href = '/dashboard'
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            <span className="text-accent-400">Report</span>Flow
          </h1>
          <p className="text-primary-300 mt-2 text-sm">Set up your organisation</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress indicator */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-accent-500 text-white flex items-center justify-center text-xs font-bold">✓</span>
              <span className="text-sm text-gray-500">Account</span>
            </div>
            <div className="flex-1 h-px bg-accent-500" />
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold">2</span>
              <span className="text-sm font-medium text-gray-900">Organisation</span>
            </div>
            <div className="flex-1 h-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">3</span>
              <span className="text-sm text-gray-400">Done</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Organisation Profile</h2>
              <p className="text-sm text-gray-500">This will appear on your reports</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="orgName" className="block text-sm font-medium text-gray-700 mb-1">
                Organisation Name *
              </label>
              <input
                id="orgName"
                type="text"
                value={form.orgName}
                onChange={(e) => update('orgName', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g. Pacific Community Development Foundation"
                required
              />
            </div>

            <div>
              <label htmlFor="orgType" className="block text-sm font-medium text-gray-700 mb-1">
                Organisation Type *
              </label>
              <select
                id="orgType"
                value={form.orgType}
                onChange={(e) => update('orgType', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="">Select type...</option>
                <option value="local-ngo">Local NGO</option>
                <option value="ingo">International NGO</option>
                <option value="cbo">Community-Based Organisation</option>
                <option value="faith-based">Faith-Based Organisation</option>
                <option value="government">Government Agency</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <select
                  id="country"
                  value={form.country}
                  onChange={(e) => update('country', e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="PNG">Papua New Guinea</option>
                  <option value="FJ">Fiji</option>
                  <option value="SB">Solomon Islands</option>
                  <option value="VU">Vanuatu</option>
                  <option value="TO">Tonga</option>
                  <option value="WS">Samoa</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-1">
                  Province / State
                </label>
                <input
                  id="province"
                  type="text"
                  value={form.province}
                  onChange={(e) => update('province', e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g. National Capital District"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 mb-1">
                Contact Phone
              </label>
              <input
                id="contactPhone"
                type="tel"
                value={form.contactPhone}
                onChange={(e) => update('contactPhone', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="+675 xxx xxxx"
              />
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">
                Website (optional)
              </label>
              <input
                id="website"
                type="url"
                value={form.website}
                onChange={(e) => update('website', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://www.yourorg.org.pg"
              />
            </div>

            {/* Logo upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Organisation Logo
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Upload your logo (PNG, JPG)</p>
                <p className="text-xs text-gray-400 mt-1">This will appear on generated reports</p>
                <input type="file" accept=".png,.jpg,.jpeg,.svg" className="sr-only" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Continue to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
