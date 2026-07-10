import React from 'react'
import { Crown, CheckCircle } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function PricingPlansPage() {
  const { isPro, user } = useAuth()
  const location = useLocation()
  const redirectedForPro = location.state?.reason === 'pro-required'

  const plans = [
    { id: 'free', name: 'Free', price: '£0', period: 'forever', features: ['10 free questions', 'Basic explanations', 'Limited mock tests'], popular: false, link: '/guest-test' },
    { id: 'monthly', name: 'Monthly', price: '£4.99', period: 'per month', features: ['100+ exam questions', 'AI explanations for every answer', 'AI chat assistant (voice enabled)', 'Topic practice', 'Detailed analytics', 'Mistake tracking', 'Exam mode'], popular: true, link: '/checkout?plan=monthly' },
    { id: 'lifetime', name: 'Lifetime', price: '£24.99', period: 'one-time', features: ['Everything in Monthly', 'Lifetime updates', 'Priority support', 'No recurring fees'], popular: false, link: '/checkout?plan=lifetime' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {redirectedForPro && (
        <div className="max-w-2xl mx-auto mb-8 bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm rounded-xl px-4 py-3 text-center">
          🔒 That page is part of CSCSPrep Pro. Upgrade below to unlock it.
        </div>
      )}
      <div className="text-center mb-12">
        <Crown size={48} className="mx-auto text-yellow-500 mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {isPro ? `You're currently on the ${user?.plan || 'Pro'} plan.` : 'Choose the plan that works for you.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const isCurrentPlan = plan.id === 'free' ? !isPro : isPro && user?.plan === plan.id
          return (
            <div key={plan.id} className={`bg-white rounded-2xl shadow-lg overflow-hidden border ${plan.popular ? 'border-indigo-300 ring-2 ring-indigo-200' : 'border-gray-200'}`}>
              {plan.popular && <div className="bg-indigo-600 text-white text-center py-2 text-sm font-semibold">Most Popular</div>}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h2>
                <div className="mb-4"><span className="text-4xl font-bold text-gray-900">{plan.price}</span><span className="text-gray-500">/{plan.period}</span></div>
                <Link
                  to={isCurrentPlan ? '/settings' : plan.link}
                  className={`block text-center py-3 rounded-lg font-semibold transition mb-6 ${
                    isCurrentPlan
                      ? 'bg-green-100 text-green-700'
                      : plan.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isCurrentPlan ? 'Current Plan' : plan.id === 'free' ? 'Get Started' : 'Upgrade Now'}
                </Link>
                <div className="space-y-3">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default PricingPlansPage