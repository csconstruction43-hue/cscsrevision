import React, { useState } from 'react'
import { Share2, Copy, Gift, TrendingUp } from 'lucide-react'

function ReferralPage() {
  const [copied, setCopied] = useState(false)
  const referralLink = 'https://www.cscsmocktest.uk/?ref=user123456'

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Gift size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Refer a Friend</h1>
        <p className="text-gray-600">Get 30% commission when they upgrade to Premium</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="font-semibold text-gray-900 mb-3">Your Referral Link</h2>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <code className="flex-1 p-3 bg-gray-50 border rounded-lg text-sm text-gray-600 break-all">{referralLink}</code>
          <button onClick={copyLink} className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
            <Copy size={18} /> {copied ? 'Copied!' : 'Copy Link'}
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><TrendingUp size={18} /> How it works</h3>
        <div className="space-y-3">
          <div className="flex gap-3"><span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">1</span><span className="text-gray-600">Share your unique referral link</span></div>
          <div className="flex gap-3"><span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">2</span><span className="text-gray-600">Friend signs up and upgrades to Premium</span></div>
          <div className="flex gap-3"><span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">3</span><span className="text-gray-600">You earn 30% commission</span></div>
        </div>
      </div>
    </div>
  )
}

export default ReferralPage