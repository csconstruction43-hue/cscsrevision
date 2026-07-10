import React from 'react'
import { Zap, Lock } from 'lucide-react'

function QuickReviewPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Zap size={32} className="text-yellow-500" />
        <h1 className="text-3xl font-bold text-gray-900">Quick Review</h1>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock size={40} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Premium Feature</h2>
        <p className="text-gray-600 max-w-md mx-auto mb-6">
          Get quick review summaries of all topics, key points, and last-minute revision notes.
        </p>
        <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition">
          Upgrade to Premium
        </button>
        <p className="text-xs text-gray-500 mt-3">From £2.99/week • Cancel anytime</p>
      </div>
    </div>
  )
}

export default QuickReviewPage