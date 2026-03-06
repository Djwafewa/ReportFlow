import { Link } from 'react-router-dom'
import { Check, Zap, Building2, Globe } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'For small NGOs getting started',
    icon: Zap,
    color: 'border-gray-200',
    buttonClass: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    buttonText: 'Current Plan',
    current: true,
    features: [
      '1 project',
      '3 reports per month',
      '1 team member',
      'AusAID & UN templates',
      'PDF export',
      'Email support',
    ],
  },
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'For growing organisations',
    icon: Building2,
    color: 'border-primary-500 ring-2 ring-primary-100',
    buttonClass: 'bg-primary-600 text-white hover:bg-primary-700',
    buttonText: 'Upgrade to Starter',
    current: false,
    popular: true,
    features: [
      '5 projects',
      'Unlimited reports',
      '5 team members',
      'AusAID & UN templates',
      'PDF & Word export',
      'Priority email support',
      'Custom logo on reports',
      'Report history archive',
    ],
  },
  {
    name: 'NGO Pro',
    price: '$79',
    period: '/month',
    description: 'For established NGOs with multiple programs',
    icon: Globe,
    color: 'border-gray-200',
    buttonClass: 'bg-primary-600 text-white hover:bg-primary-700',
    buttonText: 'Upgrade to NGO Pro',
    current: false,
    features: [
      'Unlimited projects',
      'Unlimited reports',
      'Unlimited team members',
      'All donor templates',
      'Custom templates',
      'PDF & Word export',
      'Dedicated support',
      'Custom logo on reports',
      'Report history archive',
      'API access',
      'Data analytics dashboard',
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto">
          Choose the plan that works for your organisation. All plans include access to AusAID and UN donor report templates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`bg-white rounded-2xl border-2 shadow-sm p-6 flex flex-col relative ${plan.color}`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-medium">
                Most Popular
              </span>
            )}

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <plan.icon className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{plan.name}</h3>
                <p className="text-xs text-gray-500">{plan.description}</p>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-gray-500 text-sm">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              disabled={plan.current}
              className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${plan.buttonClass} ${
                plan.current ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-gray-500">
        <p>All prices in USD. Cancel anytime. Payments powered by Lemon Squeezy.</p>
        <p className="mt-1">
          Need a custom plan for your organisation?{' '}
          <a href="mailto:hello@reportflow.app" className="text-primary-600 hover:text-primary-700 font-medium">
            Contact us
          </a>
        </p>
      </div>
    </div>
  )
}
