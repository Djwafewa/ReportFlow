import { useState } from 'react'
import { Plus, Trash2, Save, Send } from 'lucide-react'
import FormInput from '../ui/FormInput'
import FormTextarea from '../ui/FormTextarea'
import FormSelect from '../ui/FormSelect'
import FormFileUpload from '../ui/FormFileUpload'
import FormSection from '../ui/FormSection'
import BeneficiaryTable from './BeneficiaryTable'

interface Activity {
  id: string
  description: string
}

interface FormData {
  projectId: string
  reportingPeriodStart: string
  reportingPeriodEnd: string
  activities: Activity[]
  outcomes: string
  challenges: string
  lessonsLearned: string
  budgetUtilization: string
  nextPeriodActivities: string
}

const projectOptions = [
  { value: 'proj-1', label: 'PNG Community Health Initiative (AusAID)' },
  { value: 'proj-2', label: 'Pacific Islands Education Program (UNDP)' },
  { value: 'proj-3', label: 'Clean Water Bougainville (UNICEF)' },
]

function generateId() {
  return crypto.randomUUID()
}

export default function FieldDataEntryForm() {
  const [formData, setFormData] = useState<FormData>({
    projectId: '',
    reportingPeriodStart: '',
    reportingPeriodEnd: '',
    activities: [{ id: generateId(), description: '' }],
    outcomes: '',
    challenges: '',
    lessonsLearned: '',
    budgetUtilization: '',
    nextPeriodActivities: '',
  })

  const [beneficiaries, setBeneficiaries] = useState({
    womenAdult: 0,
    menAdult: 0,
    girlsChild: 0,
    boysChild: 0,
    elderly: 0,
    disabilityPwd: 0,
  })

  const [submitted, setSubmitted] = useState(false)

  function updateField<K extends keyof FormData>(field: K, value: FormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function addActivity() {
    setFormData((prev) => ({
      ...prev,
      activities: [...prev.activities, { id: generateId(), description: '' }],
    }))
  }

  function removeActivity(id: string) {
    setFormData((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== id),
    }))
  }

  function updateActivity(id: string, description: string) {
    setFormData((prev) => ({
      ...prev,
      activities: prev.activities.map((a) =>
        a.id === id ? { ...a, description } : a
      ),
    }))
  }

  function handleSaveDraft() {
    setSubmitted(false)
    // Will integrate with Supabase later
    alert('Draft saved successfully!')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)

    // Basic validation
    if (!formData.projectId || !formData.reportingPeriodStart || !formData.reportingPeriodEnd) {
      return
    }

    const hasActivities = formData.activities.some((a) => a.description.trim())
    if (!hasActivities) return

    // Will integrate with Supabase later
    const payload = { ...formData, beneficiaries }
    console.log('Submitting field data:', payload)
    alert('Field data submitted successfully!')
  }

  const totalBeneficiaries = Object.values(beneficiaries).reduce((sum, v) => sum + v, 0)

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Submit Field Data</h1>
        <p className="text-sm text-gray-500 mt-1">
          Enter your field observations and project data for the reporting period.
        </p>
      </div>

      {/* Section 1: Project & Period */}
      <FormSection step={1} title="Project & Reporting Period" description="Select the project and the period this data covers.">
        <FormSelect
          id="projectId"
          label="Project"
          options={projectOptions}
          value={formData.projectId}
          onChange={(e) => updateField('projectId', e.target.value)}
          error={submitted && !formData.projectId ? 'Please select a project' : undefined}
          required
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="periodStart"
            label="Period Start Date"
            type="date"
            value={formData.reportingPeriodStart}
            onChange={(e) => updateField('reportingPeriodStart', e.target.value)}
            error={submitted && !formData.reportingPeriodStart ? 'Required' : undefined}
            required
          />
          <FormInput
            id="periodEnd"
            label="Period End Date"
            type="date"
            value={formData.reportingPeriodEnd}
            onChange={(e) => updateField('reportingPeriodEnd', e.target.value)}
            error={submitted && !formData.reportingPeriodEnd ? 'Required' : undefined}
            required
          />
        </div>
      </FormSection>

      {/* Section 2: Activities */}
      <FormSection step={2} title="Activities Completed" description="List all activities completed during this reporting period.">
        <div className="space-y-3">
          {formData.activities.map((activity, index) => (
            <div key={activity.id} className="flex gap-2 items-start">
              <span className="mt-2.5 text-xs font-medium text-gray-400 w-6 shrink-0">
                {index + 1}.
              </span>
              <input
                className={`
                  flex-1 rounded-lg border px-3 py-2.5 text-sm transition-colors
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                  ${submitted && !activity.description.trim() ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'}
                `}
                placeholder={`Activity ${index + 1}...`}
                value={activity.description}
                onChange={(e) => updateActivity(activity.id, e.target.value)}
              />
              {formData.activities.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeActivity(activity.id)}
                  className="mt-1.5 p-1.5 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors"
                  title="Remove activity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addActivity}
          className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add another activity
        </button>
      </FormSection>

      {/* Section 3: Beneficiaries */}
      <FormSection step={3} title="Beneficiaries Reached" description="Number of people reached, by gender and age group.">
        <BeneficiaryTable values={beneficiaries} onChange={setBeneficiaries} />
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-sm font-medium text-gray-700">Total Beneficiaries</span>
          <span className="text-lg font-bold text-primary-700">{totalBeneficiaries.toLocaleString()}</span>
        </div>
      </FormSection>

      {/* Section 4: Outcomes & Results */}
      <FormSection step={4} title="Outcomes & Results" description="Describe key outcomes and observable results.">
        <FormTextarea
          id="outcomes"
          label="Key Outcomes and Results Observed"
          placeholder="Describe the main outcomes you observed during this period..."
          value={formData.outcomes}
          onChange={(e) => updateField('outcomes', e.target.value)}
        />
      </FormSection>

      {/* Section 5: Challenges */}
      <FormSection step={5} title="Challenges & Lessons" description="Challenges faced and lessons learned.">
        <FormTextarea
          id="challenges"
          label="Challenges Faced"
          placeholder="What challenges did you encounter during this period?"
          value={formData.challenges}
          onChange={(e) => updateField('challenges', e.target.value)}
        />
        <FormTextarea
          id="lessonsLearned"
          label="Lessons Learned"
          placeholder="What lessons can be applied to future project implementation?"
          value={formData.lessonsLearned}
          onChange={(e) => updateField('lessonsLearned', e.target.value)}
        />
      </FormSection>

      {/* Section 6: Budget */}
      <FormSection step={6} title="Budget Utilization" description="Current budget usage for this reporting period.">
        <div className="max-w-xs">
          <FormInput
            id="budgetUtilization"
            label="Budget Utilization (%)"
            type="number"
            min="0"
            max="100"
            placeholder="e.g. 72"
            value={formData.budgetUtilization}
            onChange={(e) => updateField('budgetUtilization', e.target.value)}
          />
        </div>
        {formData.budgetUtilization && (
          <div className="mt-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Progress</span>
              <span>{formData.budgetUtilization}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-accent-500 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, Number(formData.budgetUtilization)))}%` }}
              />
            </div>
          </div>
        )}
      </FormSection>

      {/* Section 7: Supporting Documents */}
      <FormSection step={7} title="Supporting Documents" description="Upload photos or documents from the field.">
        <FormFileUpload
          id="documents"
          label="Photos & Documents"
          hint="JPG, PNG, PDF up to 10MB each. Max 5 files."
          accept=".jpg,.jpeg,.png,.pdf"
          multiple
        />
      </FormSection>

      {/* Section 8: Next Period */}
      <FormSection step={8} title="Next Period Plan" description="Planned activities for the upcoming period.">
        <FormTextarea
          id="nextPeriodActivities"
          label="Planned Activities for Next Period"
          placeholder="What activities are planned for the next reporting period?"
          value={formData.nextPeriodActivities}
          onChange={(e) => updateField('nextPeriodActivities', e.target.value)}
        />
      </FormSection>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="button"
          onClick={handleSaveDraft}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <Save className="w-4 h-4" />
          Save as Draft
        </button>
        <button
          type="submit"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Send className="w-4 h-4" />
          Submit Field Data
        </button>
      </div>
    </form>
  )
}
