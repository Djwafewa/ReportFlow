import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  Download,
  Eye,
  Loader2,
  CheckCircle2,
  FileDown,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const templates = [
  {
    id: 'ausaid',
    name: 'AusAID / DFAT Progress Report',
    description:
      'Includes executive summary, activity progress, results against logframe indicators, financial summary, issues and risks.',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Activity Progress',
      'Results Against Logframe Indicators',
      'Beneficiary Data Table',
      'Financial Summary',
      'Issues & Risks',
      'Annexes',
    ],
    color: 'border-blue-500 bg-blue-50',
    badge: 'bg-blue-100 text-blue-700',
  },
  {
    id: 'un',
    name: 'UN Agency Report',
    description:
      'Includes project overview, output progress, outcome narrative, beneficiary data table, lessons learned, next steps.',
    sections: [
      'Cover Page',
      'Project Overview',
      'Output Progress',
      'Outcome Narrative',
      'Beneficiary Data Table',
      'Lessons Learned',
      'Next Steps',
      'Annexes',
    ],
    color: 'border-cyan-500 bg-cyan-50',
    badge: 'bg-cyan-100 text-cyan-700',
  },
]

const projectOptions = [
  { value: 'proj-1', label: 'PNG Community Health Initiative (AusAID)', donor: 'AusAID/DFAT' },
  { value: 'proj-2', label: 'Pacific Islands Education Program (UNDP)', donor: 'UNDP' },
  { value: 'proj-3', label: 'Clean Water Bougainville (UNICEF)', donor: 'UNICEF' },
]

const periodOptions = [
  { value: '2026-q1', label: 'Q1 2026 (Jan – Mar)' },
  { value: '2025-q4', label: 'Q4 2025 (Oct – Dec)' },
  { value: '2025-q3', label: 'Q3 2025 (Jul – Sep)' },
]

type Step = 'select' | 'preview' | 'generating' | 'complete'

export default function ReportGeneratorPage() {
  const [step, setStep] = useState<Step>('select')
  const [selectedProject, setSelectedProject] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')

  function handleGenerate() {
    if (!selectedProject || !selectedPeriod || !selectedTemplate) return
    setStep('preview')
  }

  function startGeneration() {
    setStep('generating')
    setTimeout(() => setStep('complete'), 2500)
  }

  function resetForm() {
    setStep('select')
    setSelectedProject('')
    setSelectedPeriod('')
    setSelectedTemplate('')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Generate Report</h1>
        <p className="text-sm text-gray-500 mt-1">
          Select a project, period, and template to auto-generate a formatted donor report.
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 text-sm">
        {['Select', 'Preview', 'Generate'].map((label, i) => {
          const stepIndex = i
          const currentIndex = step === 'select' ? 0 : step === 'preview' ? 1 : 2
          const isActive = stepIndex <= currentIndex
          return (
            <div key={label} className="flex items-center gap-2">
              {i > 0 && <div className={`w-8 h-px ${isActive ? 'bg-primary-500' : 'bg-gray-200'}`} />}
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                  isActive ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isActive ? 'bg-primary-600 text-white' : 'bg-gray-300 text-white'
                }`}>
                  {stepIndex < currentIndex ? '✓' : i + 1}
                </span>
                {label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Step 1: Selection */}
      {step === 'select' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h2 className="font-semibold text-gray-900">1. Choose Project & Period</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select project...</option>
                  {projectOptions.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reporting Period</label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select period...</option>
                  {periodOptions.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">2. Choose Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTemplate(tpl.id)}
                  className={`text-left rounded-xl border-2 p-5 transition-all ${
                    selectedTemplate === tpl.id
                      ? `${tpl.color} border-2 ring-2 ring-primary-200`
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${tpl.badge}`}>
                      {tpl.id === 'ausaid' ? 'DFAT' : 'UN'}
                    </span>
                    {selectedTemplate === tpl.id && (
                      <CheckCircle2 className="w-5 h-5 text-primary-600" />
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{tpl.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">{tpl.description}</p>

                  <div className="text-xs text-gray-500">
                    <p className="font-medium text-gray-600 mb-1">Sections included:</p>
                    <div className="flex flex-wrap gap-1">
                      {tpl.sections.map((s) => (
                        <span key={s} className="px-2 py-0.5 bg-white/80 rounded text-[11px] border border-gray-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedProject || !selectedPeriod || !selectedTemplate}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Preview Report
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Preview */}
      {step === 'preview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Simulated report preview */}
            <div className="bg-primary-700 p-8 text-center text-white">
              <p className="text-xs uppercase tracking-widest text-primary-300 mb-2">
                {selectedTemplate === 'ausaid' ? 'AusAID / DFAT' : 'United Nations'} Progress Report
              </p>
              <h2 className="text-xl font-bold mb-1">PNG Community Health Initiative</h2>
              <p className="text-sm text-primary-200">Reporting Period: Q1 2026 (January – March)</p>
              <p className="text-xs text-primary-300 mt-2">Grant Reference: DFAT-PNG-2025-041</p>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary-600" />
                Report Preview — Sections
              </h3>
              <div className="space-y-2">
                {(selectedTemplate === 'ausaid' ? templates[0] : templates[1]).sections.map(
                  (section, i) => (
                    <div
                      key={section}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-100"
                    >
                      <span className="w-6 h-6 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-800">{section}</span>
                      <CheckCircle2 className="w-4 h-4 text-accent-500 ml-auto" />
                    </div>
                  )
                )}
              </div>

              <div className="bg-accent-50 border border-accent-200 rounded-lg p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-accent-800">Data sources</p>
                  <p className="text-xs text-accent-600 mt-0.5">
                    3 field data entries found for this period. Data will be compiled from all submitted entries into the template sections automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep('select')}
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={startGeneration}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Generate Report
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Generating */}
      {step === 'generating' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <h2 className="text-lg font-bold text-gray-900 mb-2">Generating Your Report</h2>
          <p className="text-sm text-gray-500 mb-6">
            Compiling field data and formatting your {selectedTemplate === 'ausaid' ? 'AusAID/DFAT' : 'UN Agency'} report...
          </p>
          <div className="max-w-xs mx-auto space-y-2">
            {['Collecting field data', 'Populating template', 'Formatting tables', 'Generating PDF'].map(
              (step, i) => (
                <div key={step} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className={`w-4 h-4 ${i < 3 ? 'text-accent-500' : 'text-gray-300'}`} />
                  <span className={i < 3 ? 'text-gray-700' : 'text-gray-400'}>{step}</span>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Step 4: Complete */}
      {step === 'complete' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-accent-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-accent-600" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Report Generated!</h2>
          <p className="text-sm text-gray-500 mb-6">
            Your {selectedTemplate === 'ausaid' ? 'AusAID/DFAT Progress' : 'UN Agency'} report is ready for download.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 max-w-sm mx-auto mb-6">
            <div className="flex items-center gap-3">
              <FileText className="w-10 h-10 text-red-500" />
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">
                  PNG_Community_Health_Q1_2026_Report.pdf
                </p>
                <p className="text-xs text-gray-500">245 KB &middot; 12 pages &middot; Generated just now</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
              <FileDown className="w-4 h-4" />
              Download DOCX
            </button>
          </div>

          <div className="mt-6 flex gap-4 justify-center text-sm">
            <button onClick={resetForm} className="text-primary-600 hover:text-primary-700 font-medium">
              Generate Another
            </button>
            <Link to="/reports/archive" className="text-gray-500 hover:text-gray-700">
              View Archives
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
