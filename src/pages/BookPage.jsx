import React, { useState } from 'react'
import { BookOpen, Download, ShoppingCart, Star, Users, Clock, CheckCircle } from 'lucide-react'

function BookPage() {
  const [purchased, setPurchased] = useState(false)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gradient-to-br from-indigo-600 to-purple-600 p-8 flex items-center justify-center">
            <div className="text-center text-white">
              <BookOpen size={80} className="mx-auto mb-4 opacity-80" />
              <h2 className="text-2xl font-bold">CSCS Mock Test</h2>
              <p className="text-indigo-200">2026 Edition</p>
            </div>
          </div>
          <div className="md:w-2/3 p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">CSCS Mock Test Book 2026</h1>
            <div className="flex items-center gap-1 mb-4">
              {[1,2,3,4,5].map((star) => (<Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />))}
              <span className="text-sm text-gray-500 ml-2">4.8 (127 reviews)</span>
            </div>
            <p className="text-gray-600 mb-4">The complete guide to passing your CSCS test first time. Includes 500+ practice questions.</p>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-600"><Users size={16} /> 10,000+ sold</div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><Clock size={16} /> Updated for 2026</div>
            </div>
            <div className="mb-6"><div className="text-3xl font-bold text-gray-900">£4.90</div><p className="text-sm text-green-600">Includes 1 month Premium access</p></div>
            {!purchased ? (
              <button onClick={() => setPurchased(true)} className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                <ShoppingCart size={18} /> Buy Now - £4.90
              </button>
            ) : (
              <button className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                <Download size={18} /> Download PDF
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookPage