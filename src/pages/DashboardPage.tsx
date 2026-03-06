import { Link } from 'react-router-dom'
import {
  Users,
  FileText,
  ClipboardList,
  FolderOpen,
  Clock,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
} from 'lucide-react'

const stats = [
  { label: 'Active Projects', value: '3', icon: FolderOpen, color: 'bg-primary-100 text-primary-600' },
  { label: 'Total Beneficiaries', value: '4,285', icon: Users, color: 'bg-accent-100 text-accent-600' },
  { label: 'Reports Submitted', value: '12', icon: FileText, color: 'bg-blue-100 text-blue-600' },
  { label: 'Pending Reports', value: '2', icon: Clock, color: 'bg-yellow-100 text-yellow-600' },
]

const upcomingDeadlines = [
  {
    project: 'PNG Community Health Initiative',
    donor: 'AusAID/DFAT',
    dueDate: '2026-03-31',
    daysLeft: 24,
    type: 'Quarterly Report',
  },
  {
    project: 'Pacific Islands Education Program',
    donor: 'UNDP',
    dueDate: '2026-04-15',
    daysLeft: 39,
    type: 'Progress Report',
  },
  {
    project: 'Clean Water Bougainville',
    donor: 'UNICEF',
    dueDate: '2026-06-30',
    daysLeft: 115,
    type: 'Annual Report',
  },
]

const recentActivity = [
  { action: 'Field data submitted', project: 'PNG Community Health Initiative', user: 'Sarah M.', time: '2 hours ago', icon: ClipboardList },
  { action: 'Report generated', project: 'Pacific Islands Education Program', user: 'John D.', time: '1 day ago', icon: FileText },
  { action: 'New field data entry', project: 'Clean Water Bougainville', user: 'Peter K.', time: '2 days ago', icon: ClipboardList },
  { action: 'Project created', project: 'Youth Employment Highlands', user: 'John D.', time: '3 days ago', icon: FolderOpen },
]

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, John</h1>
          <p className="text-sm text-gray-500 mt-1">Here's what's happening across your projects</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/field-data"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-500 text-white text-sm font-medium hover:bg-accent-600 transition-colors shadow-sm"
          >
            <ClipboardList className="w-4 h-4" />
            Enter Field Data
          </Link>
          <Link
            to="/reports"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <FileText className="w-4 h-4" />
            Generate Report
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-accent-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming deadlines */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-primary-600" />
              Upcoming Report Deadlines
            </h2>
            <Link to="/reports" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {upcomingDeadlines.map((d, i) => (
              <div key={i} className="px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{d.project}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{d.donor} &middot; {d.type}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-sm font-bold ${d.daysLeft <= 30 ? 'text-red-600' : 'text-gray-700'}`}>
                    {d.daysLeft} days
                  </p>
                  <p className="text-xs text-gray-400">Due {d.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {recentActivity.map((activity, i) => (
              <div key={i} className="px-5 py-3 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                  <activity.icon className="w-4 h-4 text-gray-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-800">{activity.action}</p>
                  <p className="text-xs text-gray-500 truncate">{activity.project}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{activity.user} &middot; {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick project overview */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Active Projects</h2>
          <Link to="/projects" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
            Manage <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-5 py-3 font-medium text-gray-600">Project</th>
                <th className="px-5 py-3 font-medium text-gray-600">Donor</th>
                <th className="px-5 py-3 font-medium text-gray-600">Next Deadline</th>
                <th className="px-5 py-3 font-medium text-gray-600">Status</th>
                <th className="px-5 py-3 font-medium text-gray-600"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {upcomingDeadlines.map((d, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-gray-900">{d.project}</td>
                  <td className="px-5 py-3 text-gray-600">{d.donor}</td>
                  <td className="px-5 py-3 text-gray-600">{d.dueDate}</td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-accent-100 text-accent-700">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <Link to="/field-data" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                      Enter Data
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Free plan notice */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-yellow-300" />
          <div>
            <p className="font-medium">You're on the Free Plan</p>
            <p className="text-sm text-primary-200">1 project, 3 reports/month. Upgrade for unlimited access.</p>
          </div>
        </div>
        <Link
          to="/pricing"
          className="px-5 py-2 rounded-lg bg-white text-primary-700 text-sm font-medium hover:bg-gray-100 transition-colors shrink-0"
        >
          View Plans
        </Link>
      </div>
    </div>
  )
}
