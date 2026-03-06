interface Props {
  title: string
  description?: string
  children: React.ReactNode
  step?: number
}

export default function FormSection({ title, description, children, step }: Props) {
  return (
    <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-3">
          {step !== undefined && (
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-600 text-white text-xs font-bold shrink-0">
              {step}
            </span>
          )}
          <div>
            <h3 className="text-base font-semibold text-gray-900">{title}</h3>
            {description && (
              <p className="text-sm text-gray-500 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </section>
  )
}
