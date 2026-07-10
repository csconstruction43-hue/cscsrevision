import React, { useState } from 'react'
import { Share2, Copy, DollarSign, Users, TrendingUp, Gift } from 'lucide-react'

function AffiliatePage() {
  const [referralLink] = useState('https://www.cscsmocktest.uk/?ref=user123456')
  const [referralCode] = useState('user123456')
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Share2 size={32} className="text-indigo-600" />
        <h1 className="text-3xl font-bold text-gray-900">Affiliate Dashboard</h1>
      </div>
      <p className="text-gray-600 mb-8">Your unique referral link and earnings overview</p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="font-semibold text-gray-900 mb-2">Your referral link</h2>
        <p className="text-sm text-gray-600 mb-4">Share this link. Anyone who signs up and upgrades within 30 days earns you 30% commission.</p>
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          <code className="flex-1 p-3 bg-gray-50 border rounded-lg text-sm text-gray-600 break-all font-mono">
            {referralLink}
          </code>
          <button onClick={copyToClipboard} className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
            <Copy size={18} />
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <p className="text-sm text-gray-500">Your code: <span className="font-mono">{referralCode}</span> - Commission rate: 30%</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 text-center border border-yellow-200">
          <DollarSign size={40} className="mx-auto text-yellow-600 mb-3" />
          <div className="text-3xl font-bold text-gray-900">£0.00</div>
          <div className="text-gray-600">PENDING PAYOUT</div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 text-center border border-green-200">
          <DollarSign size={40} className="mx-auto text-green-600 mb-3" />
          <div className="text-3xl font-bold text-gray-900">£0.00</div>
          <div className="text-gray-600">PAID OUT</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Conversion history</h2>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Share2 size={24} className="text-gray-400" />
          </div>
          <p className="text-gray-500">No conversions yet.</p>
          <p className="text-sm text-gray-400">Share your referral link to get started!</p>
        </div>
      </div>
    </div>
  )
}

export default AffiliatePage