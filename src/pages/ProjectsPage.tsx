import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FolderOpen, MoreVertical, Calendar, MapPin, Users } from 'lucide-react'

interface Project {
  id: string
  name: string
  donor: string
  code: string
  startDate: string
  endDate: string
  location: string
  status: 'active' | 'completed' | 'draft'
}

const sampleProjects: Project[] = [
  {
    id: '1',
    name: 'PNG Community Health Initiative',
    donor: 'AusAID/DFAT',
    code: 'DFAT-PNG-2025-041',
    startDate: '2025-01-15',
    endDate: '2026-12-31',
    location: 'Eastern Highlands Province',
    status: 'active',
  },
  {
    id: '2',
    name: 'Pacific Islands Education Program',
    donor: 'UNDP',
    code: 'UNDP-PAC-2025-017',
    startDate: '2025-03-01',
    endDate: '2027-02-28',
    location: 'National Capital District',
    status: 'active',
  },
  {
    id: '3',
    name: 'Clean Water Bougainville',
    donor: 'UNICEF',
    code: 'UNICEF-BVL-2024-008',
    startDate: '2024-06-01',
    endDate: '2025-11-30',
    location: 'Autonomous Region of Bougainville',
    status: 'completed',
  },
]

const statusColors = {
  active: 'bg-accent-100 text-accent-700',
  completed: 'bg-gray-100 text-gray-600',
  draft: 'bg-yellow-100 text-yellow-700',
}

export default function ProjectsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false)

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your programs and funding projects</p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {showCreateForm && <ProjectCreateForm onClose={() => setShowCreateForm(false)} />}

      {/* Projects list */}
      <div className="grid gap-4">
        {sampleProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                  <FolderOpen className="w-5 h-5 text-primary-600" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{project.donor} &middot; {project.code}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.startDate} — {project.endDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {project.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusColors[project.status]}`}>
                  {project.status}
                </span>
                <button className="p-1 rounded hover:bg-gray-100">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Inline Project Create Form ─── */
function ProjectCreateForm({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: '',
    donor: '',
    code: '',
    startDate: '',
    endDate: '',
    reportingPeriod: 'quarterly',
    province: '',
    district: '',
    community: '',
    objectives: [''],
    beneficiaryGroups: [] as string[],
  })

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function updateObjective(index: number, value: string) {
    setForm((prev) => {
      const objectives = [...prev.objectives]
      objectives[index] = value
      return { ...prev, objectives }
    })
  }

  function addObjective() {
    if (form.objectives.length < 5) {
      setForm((prev) => ({ ...prev, objectives: [...prev.objectives, ''] }))
    }
  }

  function toggleBeneficiary(group: string) {
    setForm((prev) => ({
      ...prev,
      beneficiaryGroups: prev.beneficiaryGroups.includes(group)
        ? prev.beneficiaryGroups.filter((g) => g !== group)
        : [...prev.beneficiaryGroups, group],
    }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log('Creating project:', form)
    alert('Project created successfully!')
    onClose()
  }

  const beneficiaryOptions = ['Women', 'Children', 'Youth', 'Farmers', 'Elderly', 'Persons with Disability', 'Indigenous Communities']

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 mb-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Create New Project</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Project basic info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g. PNG Community Health Initiative"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Donor *</label>
            <select
              value={form.donor}
              onChange={(e) => update('donor', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Select donor...</option>
              <option value="AusAID/DFAT">AusAID / DFAT</option>
              <option value="UNDP">UNDP</option>
              <option value="UNICEF">UNICEF</option>
              <option value="World Bank">World Bank</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Code / Grant Reference</label>
            <input
              type="text"
              value={form.code}
              onChange={(e) => update('code', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g. DFAT-PNG-2025-041"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => update('startDate', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => update('endDate', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reporting Period</label>
            <select
              value={form.reportingPeriod}
              onChange={(e) => update('reportingPeriod', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="annual">Annual</option>
            </select>
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Project Location
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={form.province}
              onChange={(e) => update('province', e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Province"
            />
            <input
              type="text"
              value={form.district}
              onChange={(e) => update('district', e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="District"
            />
            <input
              type="text"
              value={form.community}
              onChange={(e) => update('community', e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Community"
            />
          </div>
        </div>

        {/* Objectives */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Project Objectives (up to 5)</h3>
          <div className="space-y-2">
            {form.objectives.map((obj, i) => (
              <div key={i} className="flex gap-2 items-center">
                <span className="text-xs font-medium text-gray-400 w-5">{i + 1}.</span>
                <input
                  type="text"
                  value={obj}
                  onChange={(e) => updateObjective(i, e.target.value)}
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder={`Objective ${i + 1}`}
                />
              </div>
            ))}
          </div>
          {form.objectives.length < 5 && (
            <button
              type="button"
              onClick={addObjective}
              className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add objective
            </button>
          )}
        </div>

        {/* Beneficiary groups */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <Users className="w-4 h-4" /> Target Beneficiary Groups
          </h3>
          <div className="flex flex-wrap gap-2">
            {beneficiaryOptions.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => toggleBeneficiary(group)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  form.beneficiaryGroups.includes(group)
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-primary-400'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors"
          >
            Create Project
          </button>
        </div>
      </form>
    </div>
  )
}
