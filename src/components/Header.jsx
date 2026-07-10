// components/Header.jsx — Pro redesign
import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Menu, X, User, LogOut, ChevronDown, Home, FileText, BookOpen,
  CreditCard, Grid, BarChart2, Settings, Award, ClipboardCheck,
  Users, Crown, Trophy, Bell, Zap, Bot
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { user, isPro, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => { setIsMenuOpen(false); setIsDropdownOpen(false) }, [location.pathname])

  const handleLogout = () => { logout(); setIsDropdownOpen(false); navigate('/') }

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/mock-test', label: 'Mock Tests', icon: ClipboardCheck },
    { path: '/study-guide', label: 'Study Guide', icon: BookOpen },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/cards', label: 'CSCS Cards', icon: CreditCard },
    { path: '/blog', label: 'Blog', icon: FileText },
    { path: '/pricing', label: 'Pricing', icon: Award },
  ]

  const userLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: Grid },
    { path: '/my-library', label: 'My Library', icon: BookOpen },
    { path: '/my-mistakes', label: 'My Mistakes', icon: ClipboardCheck },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 },
    { path: '/settings', label: 'Settings', icon: Settings },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Announcement bar */}
      {!isPro && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-2 px-4 text-sm font-medium">
          <span className="inline-flex items-center gap-2">
            <Zap size={14} className="text-yellow-300" />
            🎯 Get Pro — unlimited tests, AI explanations & analytics
            <Link to="/plans" className="underline font-bold hover:text-yellow-200 transition-colors ml-1">Upgrade now →</Link>
          </span>
        </div>
      )}

      <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md border-b border-gray-100' : 'bg-white/98 backdrop-blur-md border-b border-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md shadow-blue-200 group-hover:shadow-blue-300 transition-all">
                <span className="text-white font-black text-lg leading-none">C</span>
              </div>
              <div>
                <span className="text-xl font-black text-gray-900 tracking-tight">
                  CSCS<span className="text-blue-600">Prep</span>
                </span>
                <div className="text-[9px] text-gray-400 font-medium leading-none -mt-0.5 tracking-wider">UK CONSTRUCTION TESTS</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? 'text-blue-600 bg-blue-50 font-semibold'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right section */}
            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${
                      isPro ? 'bg-gradient-to-br from-yellow-400 to-yellow-500' : 'bg-gradient-to-br from-blue-500 to-blue-600'
                    }`}>
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold text-gray-800 leading-tight">{user.name?.split(' ')[0] || 'User'}</div>
                      {isPro && <div className="text-[10px] text-yellow-600 font-bold leading-tight">PRO</div>}
                    </div>
                    <ChevronDown size={14} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl shadow-gray-200 border border-gray-100 py-2 animate-fadeIn">
                      {/* Profile header */}
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base shadow-sm ${
                            isPro ? 'bg-gradient-to-br from-yellow-400 to-yellow-500' : 'bg-gradient-to-br from-blue-500 to-blue-600'
                          }`}>
                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-gray-900 text-sm truncate">{user.name}</p>
                              {isPro && (
                                <span className="flex items-center gap-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                                  <Crown size={8} /> PRO
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                          </div>
                        </div>
                        {!isPro && (
                          <Link
                            to="/plans"
                            className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl py-2.5 hover:opacity-90 transition-opacity"
                          >
                            <Crown size={12} /> Upgrade to Pro — Unlock AI & More
                          </Link>
                        )}
                      </div>

                      {/* Nav links */}
                      <div className="py-1.5">
                        {userLinks.map((link) => (
                          <Link
                            key={link.path}
                            to={link.path}
                            className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            <link.icon size={16} className="shrink-0" />
                            <span className="text-sm font-medium">{link.label}</span>
                          </Link>
                        ))}
                        <Link
                          to="/plans"
                          className="flex items-center gap-3 px-4 py-2.5 text-purple-600 hover:bg-purple-50 transition-colors"
                        >
                          <Bot size={16} className="shrink-0" />
                          <span className="text-sm font-medium">AI Assistant</span>
                        </Link>
                      </div>

                      {/* Admin + logout */}
                      <div className="border-t border-gray-100 pt-1.5">
                        {user.role === 'admin' && (
                          <Link
                            to="/admin/dashboard"
                            className="flex items-center gap-3 px-4 py-2.5 text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <Users size={16} className="shrink-0" />
                            <span className="text-sm font-medium">Admin Panel</span>
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2.5 w-full text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={16} className="shrink-0" />
                          <span className="text-sm font-medium">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors rounded-lg hover:bg-gray-100"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Get Started Free
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-3">
              <nav className="grid grid-cols-2 gap-1 mb-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors text-sm font-medium ${
                      isActive(link.path) ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <link.icon size={16} />
                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="border-t border-gray-100 pt-3">
                {user ? (
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 px-3 py-2 mb-2">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm ${isPro ? 'bg-gradient-to-br from-yellow-400 to-yellow-500' : 'bg-gradient-to-br from-blue-500 to-blue-600'}`}>
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{isPro ? '✨ Pro Member' : 'Free Account'}</p>
                      </div>
                    </div>
                    {!isPro && (
                      <Link to="/plans" className="flex items-center justify-center gap-2 mx-3 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-semibold mb-2">
                        <Crown size={14} /> Upgrade to Pro
                      </Link>
                    )}
                    {userLinks.map((link) => (
                      <Link key={link.path} to={link.path} className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors text-sm font-medium">
                        <link.icon size={16} /><span>{link.label}</span>
                      </Link>
                    ))}
                    {user.role === 'admin' && (
                      <Link to="/admin/dashboard" className="flex items-center gap-3 px-3 py-2.5 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors text-sm font-medium">
                        <Users size={16} /><span>Admin Panel</span>
                      </Link>
                    )}
                    <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 w-full text-red-600 hover:bg-red-50 rounded-xl transition-colors text-sm font-medium">
                      <LogOut size={16} /><span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/login" className="py-2.5 text-center text-gray-700 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Sign In</Link>
                    <Link to="/register" className="py-2.5 text-center bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">Get Started</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <style>{`
          @keyframes fadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
          .animate-fadeIn { animation: fadeIn 0.15s ease-out; }
        `}</style>
      </header>
    </>
  )
}

export default Header
