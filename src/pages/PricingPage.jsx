import React, { useState } from 'react'
import Seo from '../components/Seo'
import { Link } from 'react-router-dom'
import { FaCheck, FaTimes, FaShieldAlt, FaCreditCard, FaUndo, FaEnvelope, FaStar, FaTrophy, FaChartLine, FaBookOpen, FaRedoAlt, FaHeadphones, FaDatabase, FaCrown } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'

function PricingPage() {
  const [activeTab, setActiveTab] = useState('monthly')
  const { isPro, user } = useAuth()

  const plans = [
    { 
      id: 'free',
      name: 'Free', 
      price: '£0', 
      period: null, 
      features: [
        '1 mock test per day',
        'Basic practice questions',
        'Limited topics',
        'No credit card required'
      ],
      popular: false, 
      link: '/guest-test',
      buttonText: 'Get started',
      icon: <FaCheck className="text-green-500" />
    },
    { 
      id: 'weekly',
      name: 'Weekly', 
      price: '£2.99', 
      period: 'week', 
      features: [
        'Unlimited mock tests',
        'AI-powered explanations',
        'All 21 topics',
        'Practice by topic',
        'Analytics dashboard',
        'Cancel anytime'
      ],
      popular: false, 
      link: '/checkout?plan=weekly',
      buttonText: 'Try now',
      icon: <FaCheck className="text-green-500" />
    },
    { 
      id: 'monthly',
      name: 'Monthly', 
      price: '£4.99', 
      period: 'month', 
      features: [
        'Unlimited mock tests',
        'AI-powered explanations',
        'All 21 topics',
        'Practice by topic',
        'Analytics dashboard',
        'Pass probability',
        'Save 58% vs Weekly',
        'Cancel anytime'
      ],
      popular: true, 
      link: '/checkout?plan=monthly',
      buttonText: 'Get started',
      icon: <FaStar className="text-yellow-500" />
    },
    { 
      id: 'lifetime',
      name: 'Lifetime', 
      price: '£24.99', 
      period: 'one-time', 
      features: [
        'Everything in Monthly',
        'Never expires',
        'All future updates',
        'Covers card resits (2-5 yr)',
        'Best long-term value'
      ],
      popular: false, 
      link: '/checkout?plan=lifetime',
      buttonText: 'Best value',
      icon: <FaTrophy className="text-yellow-500" />
    },
  ]

  const comparisonFeatures = [
    { name: 'Mock tests per day', free: '1', weekly: 'Unlimited', monthly: 'Unlimited', lifetime: 'Unlimited' },
    { name: '3,000+ question bank', free: 'Limited', weekly: 'Full', monthly: 'Full', lifetime: 'Full' },
    { name: 'All 21 CITB topics', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'All 3 test modes', free: 'Quick only', weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'AI explanations', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'Practice by topic', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'My Mistakes review', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'Analytics dashboard', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'Pass probability', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'Study guide access', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: '7-day money-back guarantee', free: <FaTimes className="text-red-400" />, weekly: <FaCheck className="text-green-500" />, monthly: <FaCheck className="text-green-500" />, lifetime: <FaCheck className="text-green-500" /> },
    { name: 'Never expires', free: <FaTimes className="text-red-400" />, weekly: <FaTimes className="text-red-400" />, monthly: <FaTimes className="text-red-400" />, lifetime: <FaCheck className="text-green-500" /> },
  ]

  const faqs = [
    { q: "Can I cancel my subscription?", a: "Yes. Cancel from Settings → Membership at any time and keep Premium access until the end of your current billing period. Lifetime plans never need cancelling, they don't renew." },
    { q: "What payment methods do you accept?", a: "All major credit and debit cards via Stripe (Visa, Mastercard, Amex, Discover). Apple Pay and Google Pay are available at checkout." },
    { q: "Is there a money-back guarantee?", a: "Yes. Email support within 7 days of your paid signup and we'll refund you in full, no questions asked. Refunds are processed back to your original payment method within 5-10 business days." },
    { q: "Does Lifetime really mean forever?", a: "Yes, pay once, keep access forever. Includes all future updates to the question bank, study guide and analytics. Particularly good value if you'll renew your CSCS card more than once (every 2-5 years)." },
    { q: "Do you offer student discounts?", a: "Not currently, our Weekly plan at £2.99 is already a student-friendly entry point, and Lifetime at £24.99 works out cheaper than a single failed exam (£23.50 booking fee). Email us if you're training a group and need a bulk discount." },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
      <Seo title="CSCSPrep Pricing | Free & Pro Plans for CSCS Mock Test Practice" description="Compare CSCSPrep's free and Pro plans. Unlock unlimited CSCS mock tests, AI explanations, all 21 CITB topics, and full analytics." path="/pricing" />
      <div className="container mx-auto max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Simple pricing for serious learners
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            7-day money-back guarantee on all paid plans.
          </p>
          {isPro ? (
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 mt-4">
              <FaCrown className="text-yellow-500" />
              <p className="text-sm text-green-800 font-semibold">
                You're on the {user?.plan || 'Pro'} plan. Thanks for being a Pro member! 🎉
              </p>
            </div>
          ) : (
            <div className="inline-block bg-yellow-50 border border-yellow-200 rounded-full px-4 py-2 mt-4">
              <p className="text-sm text-yellow-800">
                💡 Failing the CSCS test costs <span className="font-bold">£23.50 to retake</span>. Premium is £4.99/month. <span className="font-semibold">Pass first time or money back.</span>
              </p>
            </div>
          )}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center relative ${
                plan.popular ? 'ring-2 ring-green-500 shadow-xl transform scale-[1.02] md:scale-105' : ''
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <FaStar className="text-yellow-300 text-xs" /> Most Popular
                </span>
              )}
              
              <div className="flex justify-center mb-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${plan.popular ? 'bg-green-100' : 'bg-gray-100'}`}>
                  {plan.id === 'free' && <FaCheck className="text-green-600 text-xl" />}
                  {plan.id === 'weekly' && <FaRedoAlt className="text-green-600 text-xl" />}
                  {plan.id === 'monthly' && <FaChartLine className="text-green-600 text-xl" />}
                  {plan.id === 'lifetime' && <FaTrophy className="text-yellow-500 text-xl" />}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
              <div className="text-4xl font-bold text-green-600 mb-1">{plan.price}</div>
              {plan.period && <div className="text-sm text-gray-500 -mt-1 mb-4">per {plan.period}</div>}
              
              <ul className="text-left space-y-2 text-sm mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to={isPro && plan.id !== 'free' ? '/settings' : plan.link} 
                className={`block w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-lg transform hover:-translate-y-0.5' 
                    : 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
                }`}
              >
                {isPro && plan.id !== 'free' ? 'Manage plan' : plan.buttonText}
              </Link>
              
              {plan.popular && (
                <p className="text-xs text-gray-500 mt-3">Save 58% vs Weekly</p>
              )}
              {plan.id === 'lifetime' && (
                <p className="text-xs text-green-600 mt-3 font-medium">Pays for itself in 5 months</p>
              )}
            </div>
          ))}
        </div>

        {/* 7-day Guarantee Banner */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-16 border border-green-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 rounded-full p-3">
                <FaShieldAlt className="text-green-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-green-800 text-lg">7-day money-back guarantee</h3>
                <p className="text-green-700 text-sm">Try Premium risk-free. If it doesn't help you pass, email support within 7 days and we'll refund you in full, no questions asked.</p>
              </div>
            </div>
            <Link to="/guest-test" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition whitespace-nowrap">
              Start Free Trial →
            </Link>
          </div>
        </div>

        {/* Compare Features Table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Compare features</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="p-4 text-left font-semibold text-gray-700">Feature</th>
                    <th className="p-4 text-center font-semibold text-gray-700">Free</th>
                    <th className="p-4 text-center font-semibold text-gray-700">Weekly</th>
                    <th className="p-4 text-center font-semibold text-gray-700 bg-green-50 text-green-700">Monthly</th>
                    <th className="p-4 text-center font-semibold text-gray-700">Lifetime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {comparisonFeatures.map((feature, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition">
                      <td className="p-4 text-left font-medium text-gray-700">{feature.name}</td>
                      <td className="p-4 text-center">
                        {typeof feature.free === 'string' ? (
                          <span className="text-gray-600">{feature.free}</span>
                        ) : (
                          feature.free
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof feature.weekly === 'string' ? (
                          <span className="text-gray-600">{feature.weekly}</span>
                        ) : (
                          feature.weekly
                        )}
                      </td>
                      <td className="p-4 text-center bg-green-50">
                        {typeof feature.monthly === 'string' ? (
                          <span className="text-gray-600 font-medium">{feature.monthly}</span>
                        ) : (
                          feature.monthly
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof feature.lifetime === 'string' ? (
                          <span className="text-gray-600">{feature.lifetime}</span>
                        ) : (
                          feature.lifetime
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <div className="flex items-center gap-2 text-gray-600">
            <FaCreditCard className="text-green-600" />
            <span className="text-sm">Secure payments via Stripe</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaUndo className="text-green-600" />
            <span className="text-sm">7-day money-back guarantee</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaDatabase className="text-green-600" />
            <span className="text-sm">3,000+ questions</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaHeadphones className="text-green-600" />
            <span className="text-sm">Audio support (Polish/English)</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaBookOpen className="text-green-600" />
            <span className="text-sm">Study guide included</span>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Pricing FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
                <h3 className="font-semibold text-gray-800 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
          
          {/* Help CTA */}
          <div className="mt-8 text-center bg-gray-50 rounded-xl p-6">
            <FaEnvelope className="text-green-600 text-2xl mx-auto mb-2" />
            <p className="text-gray-600">
              Need help choosing? Email <a href="mailto:support@cscsmocktest.uk" className="text-green-600 font-semibold hover:underline">support@cscsmocktest.uk</a> and we'll point you to the right plan.
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center text-xs text-gray-400 border-t border-gray-200 pt-8">
          <p>CSCSMockTest.uk is not affiliated with CSCS, CITB, or any official scheme.</p>
          <p className="mt-1">All prices are in GBP (£) and include VAT where applicable.</p>
        </div>
      </div>
    </div>
  )
}

export default PricingPage