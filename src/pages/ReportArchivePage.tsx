import { useState } from 'react'
import {
  FileText,
  Download,
  Eye,
  Search,
  Filter,
  Calendar,
  FileDown,
  MoreVertical,
} from 'lucide-react'

interface Report {
  id: string
  name: string
  project: string
  donor: string
  period: string
  template: 'AusAID/DFAT' | 'UN Agency'
  generatedDate: string
  pages: number
  sizeKB: number
}

const reports: Report[] = [
  {
    id: '1',
    name: 'PNG_Community_Health_Q4_2025_Report.pdf',
    project: 'PNG Community Health Initiative',
    donor: 'AusAID/DFAT',
    period: 'Q4 2025 (Oct – Dec)',
    template: 'AusAID/DFAT',
    generatedDate: '2026-01-15',
    pages: 14,
    sizeKB: 312,
  },
  {
    id: '2',
    name: 'Pacific_Education_Q4_2025_Report.pdf',
    project: 'Pacific Islands Education Program',
    donor: 'UNDP',
    period: 'Q4 2025 (Oct – Dec)',
    template: 'UN Agency',
    generatedDate: '2026-01-20',
    pages: 11,
    sizeKB: 268,
  },
  {
    id: '3',
    name: 'PNG_Community_Health_Q3_2025_Report.pdf',
    project: 'PNG Community Health Initiative',
    donor: 'AusAID/DFAT',
    period: 'Q3 2025 (Jul – Sep)',
    template: 'AusAID/DFAT',
    generatedDate: '2025-10-10',
    pages: 12,
    sizeKB: 285,
  },
  {
    id: '4',
    name: 'Clean_Water_Annual_2025_Report.pdf',
    project: 'Clean Water Bougainville',
    donor: 'UNICEF',
    period: 'Annual 2025',
    template: 'UN Agency',
    generatedDate: '2026-02-01',
    pages: 22,
    sizeKB: 498,
  },
  {
    id: '5',
    name: 'Pacific_Education_Q3_2025_Report.pdf',
    project: 'Pacific Islands Education Program',
    donor: 'UNDP',
    period: 'Q3 2025 (Jul – Sep)',
    template: 'UN Agency',
    generatedDate: '2025-10-18',
    pages: 10,
    sizeKB: 241,
  },
]

export default function ReportArchivePage() {
  const [search, setSearch] = useState('')
  const [filterDonor, setFilterDonor] = useState('')

  const filtered = reports.filter((r) => {
    const matchesSearch =
      !search ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.project.toLowerCase().includes(search.toLowerCase())
    const matchesDonor = !filterDonor || r.donor === filterDonor
    return matchesSearch && matchesDonor
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Report Archive</h1>
        <p className="text-sm text-gray-500 mt-1">
          View and download all previously generated reports.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reports..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filterDonor}
            onChange={(e) => setFilterDonor(e.target.value)}
            className="pl-10 pr-8 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
          >
            <option value="">All Donors</option>
            <option value="AusAID/DFAT">AusAID/DFAT</option>
            <option value="UNDP">UNDP</option>
            <option value="UNICEF">UNICEF</option>
            <option value="World Bank">World Bank</option>
          </select>
        </div>
      </div>

      {/* Reports list */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-5 py-3 text-left font-medium text-gray-600">Report</th>
                <th className="px-5 py-3 text-left font-medium text-gray-600 hidden md:table-cell">Period</th>
                <th className="px-5 py-3 text-left font-medium text-gray-600 hidden lg:table-cell">Template</th>
                <th className="px-5 py-3 text-left font-medium text-gray-600 hidden sm:table-cell">Generated</th>
                <th className="px-5 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-8 h-8 text-red-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{report.name}</p>
                        <p className="text-xs text-gray-500">{report.project} &middot; {report.donor}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600 hidden md:table-cell">{report.period}</td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      report.template === 'AusAID/DFAT' ? 'bg-blue-100 text-blue-700' : 'bg-cyan-100 text-cyan-700'
                    }`}>
                      {report.template}
                    </span>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-xs">{report.generatedDate}</span>
                    </div>
                    <span className="text-xs text-gray-400">{report.pages} pages &middot; {report.sizeKB} KB</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-primary-600 transition-colors" title="Preview">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-primary-600 transition-colors" title="Download PDF">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-primary-600 transition-colors" title="Download DOCX">
                        <FileDown className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No reports found matching your criteria.</p>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 text-center">
        Showing {filtered.length} of {reports.length} reports
      </p>
    </div>
  )
}
