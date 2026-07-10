import React, { useState } from 'react'
import { 
  Library, 
  BookOpen, 
  Download, 
  ShoppingCart, 
  Search, 
  Filter, 
  X,
  Clock,
  CheckCircle,
  AlertCircle,
  ExternalLink
} from 'lucide-react'

// Mock data - replace with actual API data
const MOCK_BOOKS = [
  {
    id: 1,
    title: "CSCS Mock Test Book 2024",
    author: "Professional Skills Ltd",
    cover: "https://placehold.co/400x500/4f46e5/white?text=CSCS",
    purchaseDate: "2024-01-15",
    downloadUrl: "#",
    expiryDate: "2024-01-22",
    status: "active"
  },
  {
    id: 2,
    title: "Health & Safety at Work",
    author: "John Smith",
    cover: "https://placehold.co/400x500/0891b2/white?text=H&S",
    purchaseDate: "2024-01-10",
    downloadUrl: "#",
    expiryDate: "2024-01-17",
    status: "expiring"
  }
]

const MyLibraryPage = () => {
  const [books, setBooks] = useState(MOCK_BOOKS)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [downloadingId, setDownloadingId] = useState(null)

  const getDaysLeft = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const handleDownload = async (bookId, downloadUrl) => {
    setDownloadingId(bookId)
    // Simulate download delay
    setTimeout(() => {
      window.open(downloadUrl, '_blank')
      setDownloadingId(null)
    }, 1000)
  }

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || 
                          (filterStatus === 'active' && getDaysLeft(book.expiryDate) > 2) ||
                          (filterStatus === 'expiring' && getDaysLeft(book.expiryDate) <= 2 && getDaysLeft(book.expiryDate) > 0) ||
                          (filterStatus === 'expired' && getDaysLeft(book.expiryDate) <= 0)
    return matchesSearch && matchesFilter
  })

  const stats = {
    total: books.length,
    active: books.filter(b => getDaysLeft(b.expiryDate) > 2).length,
    expiring: books.filter(b => getDaysLeft(b.expiryDate) <= 2 && getDaysLeft(b.expiryDate) > 0).length,
    expired: books.filter(b => getDaysLeft(b.expiryDate) <= 0).length
  }

  if (books.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-2">
            <Library size={36} className="text-indigo-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Library
            </h1>
          </div>
          <p className="text-gray-600 text-lg mb-12">Your digital bookshelf - access your purchased books anytime, anywhere.</p>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-12 text-center">
            <div className="w-28 h-28 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen size={56} className="text-indigo-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Your library is empty</h2>
            <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
              Get the CSCS Mock Test Book for only £4.90, includes 1 month of Premium access with unlimited practice tests.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all transform hover:scale-105 inline-flex items-center gap-2 shadow-lg hover:shadow-xl">
                <ShoppingCart size={20} /> Buy Now - £4.90
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-3.5 rounded-xl font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-all inline-flex items-center gap-2">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Library size={36} className="text-indigo-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Library
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Your digital bookshelf • Downloads expire after 7 days
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Books</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Library size={28} className="text-indigo-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Active</p>
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              </div>
              <CheckCircle size={28} className="text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Expiring Soon</p>
                <p className="text-2xl font-bold text-orange-600">{stats.expiring}</p>
              </div>
              <Clock size={28} className="text-orange-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Expired</p>
                <p className="text-2xl font-bold text-red-600">{stats.expired}</p>
              </div>
              <AlertCircle size={28} className="text-red-500" />
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <X size={18} className="text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'expiring', 'expired'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                    filterStatus === status
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <BookOpen size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => {
              const daysLeft = getDaysLeft(book.expiryDate)
              const isExpired = daysLeft <= 0
              const isExpiring = daysLeft > 0 && daysLeft <= 2
              
              return (
                <div key={book.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all group">
                  {/* Book Cover */}
                  <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <img src={book.cover} alt={book.title} className="h-32 w-auto object-contain" />
                    {isExpired && (
                      <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                        <span className="text-white font-bold px-3 py-1 bg-red-600 rounded-full text-sm">Expired</span>
                      </div>
                    )}
                    {isExpiring && !isExpired && (
                      <div className="absolute top-2 right-2">
                        <span className="text-white font-bold px-3 py-1 bg-orange-500 rounded-full text-sm animate-pulse">
                          {daysLeft} day{daysLeft !== 1 ? 's' : ''} left
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Book Details */}
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">by {book.author}</p>
                    <p className="text-xs text-gray-500 mb-4">Purchased: {new Date(book.purchaseDate).toLocaleDateString()}</p>
                    
                    {/* Download Button */}
                    {!isExpired ? (
                      <button
                        onClick={() => handleDownload(book.id, book.downloadUrl)}
                        disabled={downloadingId === book.id}
                        className={`w-full py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                          downloadingId === book.id
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg'
                        }`}
                      >
                        {downloadingId === book.id ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download size={18} />
                            Download (PDF)
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        className="w-full py-2.5 rounded-lg font-semibold bg-gray-100 text-gray-500 cursor-not-allowed flex items-center justify-center gap-2"
                        disabled
                      >
                        <AlertCircle size={18} />
                        Expired - Purchase Again
                      </button>
                    )}
                    
                    <p className="text-xs text-gray-400 mt-3 text-center">
                      Link expires in {!isExpired ? `${daysLeft} days` : '0 days'}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
        
        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Download links are valid for 7 days from purchase. Need help? <button className="text-indigo-600 hover:underline">Contact Support</button></p>
        </div>
      </div>
    </div>
  )
}

export default MyLibraryPage