import { Users } from 'lucide-react'

interface BeneficiaryValues {
  womenAdult: number
  menAdult: number
  girlsChild: number
  boysChild: number
  elderly: number
  disabilityPwd: number
}

interface Props {
  values: BeneficiaryValues
  onChange: (values: BeneficiaryValues) => void
}

const rows: { key: keyof BeneficiaryValues; label: string; icon: string }[] = [
  { key: 'womenAdult', label: 'Women (18+)', icon: '👩' },
  { key: 'menAdult', label: 'Men (18+)', icon: '👨' },
  { key: 'girlsChild', label: 'Girls (0–17)', icon: '👧' },
  { key: 'boysChild', label: 'Boys (0–17)', icon: '👦' },
  { key: 'elderly', label: 'Elderly (60+)', icon: '🧓' },
  { key: 'disabilityPwd', label: 'Persons with Disability', icon: '♿' },
]

export default function BeneficiaryTable({ values, onChange }: Props) {
  function updateValue(key: keyof BeneficiaryValues, raw: string) {
    const num = Math.max(0, parseInt(raw) || 0)
    onChange({ ...values, [key]: num })
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 pr-4 font-medium text-gray-600">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Group
              </span>
            </th>
            <th className="text-right py-2 pl-4 font-medium text-gray-600 w-32">
              Count
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, label, icon }) => (
            <tr key={key} className="border-b border-gray-100 last:border-b-0">
              <td className="py-2.5 pr-4">
                <span className="flex items-center gap-2">
                  <span className="text-base">{icon}</span>
                  {label}
                </span>
              </td>
              <td className="py-2.5 pl-4">
                <input
                  type="number"
                  min="0"
                  className="w-full text-right rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={values[key] || ''}
                  onChange={(e) => updateValue(key, e.target.value)}
                  placeholder="0"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
