// pages/MockTestsPage.jsx
import React, { useState, useEffect } from 'react'
import Seo from '../components/Seo'
import { Link } from 'react-router-dom'
import { FaLock } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { isTestFree } from '../lib/testAccess'

function MockTestsPage() {
  const { isPro } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [animateCards, setAnimateCards] = useState(false)
  const [sortBy, setSortBy] = useState('popular')

  useEffect(() => {
    setAnimateCards(true)
    const timer = setTimeout(() => setAnimateCards(false), 500)
    return () => clearTimeout(timer)
  }, [selectedCategory, searchTerm, selectedDifficulty, sortBy])

  const categories = [
    { id: 'all', name: 'All Tests', icon: '📋', color: '#4a6cf7' },
    { id: 'labourer', name: 'Labourer', icon: '👷', color: '#10b981' },
    { id: 'skilled', name: 'Skilled Worker', icon: '🔧', color: '#3b82f6' },
    { id: 'supervisor', name: 'Supervisor', icon: '👔', color: '#8b5cf6' },
    { id: 'manager', name: 'Manager', icon: '💼', color: '#ef4444' },
    { id: 'specialist', name: 'Specialist', icon: '🎯', color: '#f59e0b' },
  ]

  const difficulties = [
    { id: 'all', name: 'All Levels', color: '#64748b' },
    { id: 'beginner', name: 'Beginner', color: '#10b981' },
    { id: 'intermediate', name: 'Intermediate', color: '#3b82f6' },
    { id: 'advanced', name: 'Advanced', color: '#f59e0b' },
    { id: 'expert', name: 'Expert', color: '#ef4444' },
  ]

  const tests = [
    // Labourer Category Tests
    { 
      id: 1,
      name: 'CSCS Green Card Test', 
      path: '/cscs-green-card-mock-test', 
      color: '#10b981', 
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      desc: 'Essential test for labourers and entry-level construction workers', 
      questions: 50, 
      time: '45 min',
      difficulty: 'beginner',
      category: 'labourer',
      popular: true,
      rating: 4.8,
      students: 15234,
      level: 'Beginner',
      topics: ['Health & Safety', 'PPE', 'Manual Handling', 'Working at Height', 'Site Safety'],
      price: 'Free',
      certificate: true
    },
    { 
      id: 2,
      name: 'Labourer Operative Test', 
      path: '/cscs-labourer-operative-test', 
      color: '#14b8a6', 
      gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
      desc: 'For general labourers and site operatives', 
      questions: 50, 
      time: '45 min',
      difficulty: 'beginner',
      category: 'labourer',
      popular: false,
      rating: 4.6,
      students: 8765,
      level: 'Beginner',
      topics: ['Basic Safety', 'Site Rules', 'Emergency Procedures', 'Welfare', 'Site Transport'],
      price: 'Free',
      certificate: true
    },
    { 
      id: 3,
      name: 'General Labourer Test', 
      path: '/cscs-general-labourer-test', 
      color: '#06b6d4', 
      gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      desc: 'Comprehensive test for general labourers', 
      questions: 55, 
      time: '50 min',
      difficulty: 'beginner',
      category: 'labourer',
      popular: false,
      rating: 4.5,
      students: 6543,
      level: 'Beginner',
      topics: ['Safety Signs', 'Fire Safety', 'First Aid', 'COSHH', 'Noise & Vibration'],
      price: 'Free',
      certificate: true
    },

    // Skilled Worker Tests
    { 
      id: 4,
      name: 'Skilled Worker Test', 
      path: '/cscs-skilled-worker-test', 
      color: '#3b82f6', 
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
      desc: 'For skilled workers with NVQ level 2 qualification', 
      questions: 50, 
      time: '45 min',
      difficulty: 'intermediate',
      category: 'skilled',
      popular: true,
      rating: 4.7,
      students: 11234,
      level: 'Intermediate',
      topics: ['Trade Skills', 'Site Safety', 'Equipment Use', 'Method Statements', 'Risk Assessment'],
      price: '£9.99',
      certificate: true
    },
    { 
      id: 5,
      name: 'Advanced Skilled Worker Test', 
      path: '/cscs-advanced-skilled-test', 
      color: '#2563eb', 
      gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
      desc: 'For experienced skilled workers with advanced knowledge', 
      questions: 60, 
      time: '55 min',
      difficulty: 'intermediate',
      category: 'skilled',
      popular: false,
      rating: 4.8,
      students: 5432,
      level: 'Intermediate',
      topics: ['Advanced Trade Skills', 'Quality Control', 'Team Coordination', 'Site Management'],
      price: '£14.99',
      certificate: true
    },
    { 
      id: 6,
      name: 'Construction Operative Test', 
      path: '/cscs-construction-operative-test', 
      color: '#1d4ed8', 
      gradient: 'linear-gradient(135deg, #1d4ed8, #1e3a8a)',
      desc: 'For construction operatives across multiple trades', 
      questions: 55, 
      time: '50 min',
      difficulty: 'intermediate',
      category: 'skilled',
      popular: false,
      rating: 4.6,
      students: 7654,
      level: 'Intermediate',
      topics: ['Construction Methods', 'Materials Handling', 'Site Preparation', 'Safety Protocols'],
      price: '£12.99',
      certificate: true
    },

    // Supervisor Tests
    { 
      id: 7,
      name: 'Supervisor Test', 
      path: '/cscs-supervisor-test', 
      color: '#8b5cf6', 
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      desc: 'For supervisors and team leaders on construction sites', 
      questions: 50, 
      time: '45 min',
      difficulty: 'advanced',
      category: 'supervisor',
      popular: true,
      rating: 4.8,
      students: 6543,
      level: 'Advanced',
      topics: ['Supervision', 'Team Management', 'Safety Inspections', 'Reporting', 'Communication'],
      price: '£19.99',
      certificate: true
    },
    { 
      id: 8,
      name: 'Senior Supervisor Test', 
      path: '/cscs-senior-supervisor-test', 
      color: '#a855f7', 
      gradient: 'linear-gradient(135deg, #a855f7, #9333ea)',
      desc: 'For experienced supervisors managing large teams', 
      questions: 60, 
      time: '60 min',
      difficulty: 'advanced',
      category: 'supervisor',
      popular: false,
      rating: 4.9,
      students: 4321,
      level: 'Advanced',
      topics: ['Leadership', 'Conflict Resolution', 'Performance Management', 'Site Logistics'],
      price: '£24.99',
      certificate: true
    },

    // Manager Tests
    { 
      id: 9,
      name: 'Manager Test', 
      path: '/cscs-managers-and-professionals-test', 
      color: '#ef4444', 
      gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
      desc: 'For managers and professionals in construction industry', 
      questions: 60, 
      time: '60 min',
      difficulty: 'expert',
      category: 'manager',
      popular: true,
      rating: 4.9,
      students: 4321,
      level: 'Expert',
      topics: ['Strategic Management', 'Legal Compliance', 'Policy Making', 'Auditing', 'Risk Management'],
      price: '£29.99',
      certificate: true
    },
    { 
      id: 10,
      name: 'Senior Manager Test', 
      path: '/cscs-senior-manager-test', 
      color: '#dc2626', 
      gradient: 'linear-gradient(135deg, #dc2626, #b91c1c)',
      desc: 'For senior managers and directors', 
      questions: 70, 
      time: '75 min',
      difficulty: 'expert',
      category: 'manager',
      popular: false,
      rating: 4.9,
      students: 3210,
      level: 'Expert',
      topics: ['Corporate Governance', 'Business Strategy', 'Financial Management', 'Legal Framework'],
      price: '£39.99',
      certificate: true
    },

    // Specialist Tests
    { 
      id: 11,
      name: 'Demolition Specialist Test', 
      path: '/cscs-demolition-specialist-test', 
      color: '#f59e0b', 
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
      desc: 'Specialist test for demolition workers', 
      questions: 55, 
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: false,
      rating: 4.7,
      students: 2345,
      level: 'Advanced',
      topics: ['Demolition Methods', 'Structural Assessment', 'Waste Management', 'Safety Protocols'],
      price: '£24.99',
      certificate: true
    },
    { 
      id: 12,
      name: 'High Risk Activities Test', 
      path: '/cscs-high-risk-test', 
      color: '#eab308', 
      gradient: 'linear-gradient(135deg, #eab308, #ca8a04)',
      desc: 'For workers in high-risk construction activities', 
      questions: 60, 
      time: '60 min',
      difficulty: 'expert',
      category: 'specialist',
      popular: true,
      rating: 4.8,
      students: 1987,
      level: 'Expert',
      topics: ['Confined Spaces', 'Working at Height', 'Dangerous Substances', 'Emergency Response'],
      price: '£29.99',
      certificate: true
    },
    {
      id: 13,
      name: 'Highways Maintenance Specialist Test',
      path: '/cscs-highways-maintenance-test',
      color: '#f97316',
      gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
      desc: 'For workers on live road and highway maintenance schemes',
      questions: 6,
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: false,
      rating: 4.6,
      students: 1120,
      level: 'Advanced',
      topics: ['Traffic Management', 'Vehicle Incursion', 'Chapter 8 Signing', 'Visibility & PPE'],
      price: '£24.99',
      certificate: true
    },
    {
      id: 14,
      name: 'Plant Operations Specialist Test',
      path: '/cscs-plant-operations-test',
      color: '#65a30d',
      gradient: 'linear-gradient(135deg, #65a30d, #4d7c0f)',
      desc: 'For operators of excavators, cranes and other construction plant',
      questions: 6,
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: true,
      rating: 4.7,
      students: 1890,
      level: 'Advanced',
      topics: ['CPCS/NPORS', 'Daily Checks', 'Banksman Signals', 'Ground Conditions'],
      price: '£24.99',
      certificate: true
    },
    {
      id: 15,
      name: 'Steel Fixing Specialist Test',
      path: '/cscs-steel-fixing-test',
      color: '#78716c',
      gradient: 'linear-gradient(135deg, #78716c, #57534e)',
      desc: 'For reinforcement / steel fixing operatives',
      questions: 6,
      time: '45 min',
      difficulty: 'intermediate',
      category: 'specialist',
      popular: false,
      rating: 4.5,
      students: 860,
      level: 'Intermediate',
      topics: ['Manual Handling', 'Cut-Resistant PPE', 'Rebar Capping', 'Lifting Cages'],
      price: '£19.99',
      certificate: true
    },
    {
      id: 16,
      name: 'Scaffolding Specialist Test',
      path: '/cscs-scaffolding-specialist-test',
      color: '#0891b2',
      gradient: 'linear-gradient(135deg, #0891b2, #0e7490)',
      desc: 'For scaffolders (CISRS) erecting, altering and dismantling scaffolds',
      questions: 6,
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: true,
      rating: 4.8,
      students: 1650,
      level: 'Advanced',
      topics: ['CISRS', 'Scaffold Inspection', 'Guardrails & Toe Boards', 'Scaff Tags'],
      price: '£24.99',
      certificate: true
    },
    {
      id: 17,
      name: 'Lifting Operations Specialist Test',
      path: '/cscs-lifting-operations-test',
      color: '#4338ca',
      gradient: 'linear-gradient(135deg, #4338ca, #3730a3)',
      desc: 'For slingers, signallers and crane/lift teams',
      questions: 6,
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: false,
      rating: 4.7,
      students: 980,
      level: 'Advanced',
      topics: ['LOLER', 'BS 7121', 'Appointed Person', 'Slings & Chains'],
      price: '£24.99',
      certificate: true
    },
    {
      id: 18,
      name: 'Tunnelling Specialist Test',
      path: '/cscs-tunnelling-specialist-test',
      color: '#525252',
      gradient: 'linear-gradient(135deg, #525252, #404040)',
      desc: 'For workers on underground tunnelling projects',
      questions: 6,
      time: '55 min',
      difficulty: 'expert',
      category: 'specialist',
      popular: false,
      rating: 4.6,
      students: 540,
      level: 'Expert',
      topics: ['Ground Support', 'Atmospheric Monitoring', 'Evacuation Plans', 'Dust Control'],
      price: '£29.99',
      certificate: true
    },
    {
      id: 19,
      name: 'Piling Specialist Test',
      path: '/cscs-piling-specialist-test',
      color: '#92400e',
      gradient: 'linear-gradient(135deg, #92400e, #78350f)',
      desc: 'For piling rig crews and supervisors',
      questions: 6,
      time: '50 min',
      difficulty: 'advanced',
      category: 'specialist',
      popular: false,
      rating: 4.5,
      students: 470,
      level: 'Advanced',
      topics: ['Rig Stability', 'Buried Services', 'Noise & Vibration', 'Ground Conditions'],
      price: '£24.99',
      certificate: true
    },
    {
      id: 20,
      name: 'Confined Spaces Specialist Test',
      path: '/cscs-confined-spaces-test',
      color: '#1d4ed8',
      gradient: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
      desc: 'For workers entering confined spaces such as tanks, ducts and shafts',
      questions: 6,
      time: '50 min',
      difficulty: 'expert',
      category: 'specialist',
      popular: true,
      rating: 4.8,
      students: 1340,
      level: 'Expert',
      topics: ['Confined Spaces Regs 1997', 'Atmospheric Testing', 'Rescue Plans', 'Permits'],
      price: '£24.99',
      certificate: true
    }
  ]

  // Sort and filter tests
  const getSortedTests = () => {
    let filtered = tests.filter(test => {
      const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            test.desc.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || test.category === selectedCategory
      const matchesDifficulty = selectedDifficulty === 'all' || test.difficulty === selectedDifficulty
      return matchesSearch && matchesCategory && matchesDifficulty
    })

    switch(sortBy) {
      case 'popular':
        return filtered.sort((a, b) => b.students - a.students)
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating)
      case 'newest':
        return filtered.sort((a, b) => b.id - a.id)
      case 'name':
        return filtered.sort((a, b) => a.name.localeCompare(b.name))
      default:
        return filtered
    }
  }

  const filteredTests = getSortedTests()

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'beginner': return '#10b981'
      case 'intermediate': return '#3b82f6'
      case 'advanced': return '#f59e0b'
      case 'expert': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const getDifficultyStars = (difficulty) => {
    switch(difficulty) {
      case 'beginner': return '★☆☆☆☆'
      case 'intermediate': return '★★★☆☆'
      case 'advanced': return '★★★★☆'
      case 'expert': return '★★★★★'
      default: return '★★★☆☆'
    }
  }

  const totalStudents = tests.reduce((sum, test) => sum + test.students, 0)
  const avgRating = (tests.reduce((sum, test) => sum + test.rating, 0) / tests.length).toFixed(1)

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <Seo title="CSCS Mock Tests 2026 | All Card Types | Free Practice Questions" description="Choose from Green Card, Black Card, Skilled Worker, Supervisor and Managers CSCS mock tests. Free CITB-style practice questions with instant answers." path="/mock-test" />
      {/* Header Section with Stats */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #1e293b, #4a6cf7, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px'
        }}>
          Practice Mock Tests
        </h1>
        <p style={{ color: '#64748b', fontSize: '16px' }}>
          Choose from our comprehensive collection of 12+ CSCS mock tests. All questions are based on real exam patterns.
        </p>
      </div>

      {/* Enhanced Stats Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '16px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          border: '1px solid #e2e8f0',
          transition: 'all 0.2s'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#4a6cf715',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px'
          }}>📋</div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{tests.length}</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Practice Tests</div>
          </div>
        </div>
        <div style={{
          background: 'white',
          padding: '16px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#10b98115',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px'
          }}>👥</div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{Math.floor(totalStudents/1000)}K+</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Total Students</div>
          </div>
        </div>
        <div style={{
          background: 'white',
          padding: '16px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#f59e0b15',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px'
          }}>⭐</div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{avgRating}</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Average Rating</div>
          </div>
        </div>
        <div style={{
          background: 'white',
          padding: '16px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#ef444415',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px'
          }}>📝</div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>600+</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Questions</div>
          </div>
        </div>
      </div>

      {/* Enhanced Search and Filter Bar */}
      <div style={{
        background: 'white',
        padding: '24px',
        borderRadius: '20px',
        marginBottom: '30px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: window.innerWidth > 768 ? 'row' : 'column',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 2 }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔍</span>
            <input
              type="text"
              placeholder="Search by test name or topic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 14px 14px 44px',
                border: '2px solid #e2e8f0',
                borderRadius: '14px',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4a6cf7'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>

          {/* Sort By */}
          <div style={{ flex: 1 }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                border: '2px solid #e2e8f0',
                borderRadius: '14px',
                fontSize: '14px',
                outline: 'none',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="popular">📊 Sort by: Most Popular</option>
              <option value="rating">⭐ Sort by: Highest Rated</option>
              <option value="newest">🆕 Sort by: Newest</option>
              <option value="name">📝 Sort by: Name A-Z</option>
            </select>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: window.innerWidth > 768 ? 'row' : 'column',
          gap: '20px',
          marginTop: '20px',
          flexWrap: 'wrap'
        }}>
          {/* Category Filters */}
          <div style={{ flex: 2 }}>
            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>TEST CATEGORY</div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: '8px 16px',
                    background: selectedCategory === cat.id ? cat.color : '#f1f5f9',
                    color: selectedCategory === cat.id ? 'white' : '#64748b',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s'
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Filters */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>DIFFICULTY LEVEL</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {difficulties.map(diff => (
                <button
                  key={diff.id}
                  onClick={() => setSelectedDifficulty(diff.id)}
                  style={{
                    padding: '6px 14px',
                    background: selectedDifficulty === diff.id ? diff.color : '#f1f5f9',
                    color: selectedDifficulty === diff.id ? 'white' : '#64748b',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    transition: 'all 0.2s'
                  }}
                >
                  {diff.name}
                </button>
              ))}
            </div>
          </div>

          {/* View Toggle */}
          <div>
            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>VIEW MODE</div>
            <div style={{ display: 'flex', gap: '8px', background: '#f1f5f9', padding: '4px', borderRadius: '12px' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '8px 16px',
                  background: viewMode === 'grid' ? '#4a6cf7' : 'transparent',
                  color: viewMode === 'grid' ? 'white' : '#64748b',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '13px'
                }}
              >
                ⊞ Grid View
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '8px 16px',
                  background: viewMode === 'list' ? '#4a6cf7' : 'transparent',
                  color: viewMode === 'list' ? 'white' : '#64748b',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '13px'
                }}
              >
                ≡ List View
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count & Clear Filters */}
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontSize: '14px', color: '#64748b' }}>
          Showing <strong style={{ color: '#1e293b' }}>{filteredTests.length}</strong> of <strong>{tests.length}</strong> tests
        </span>
        {(searchTerm || selectedCategory !== 'all' || selectedDifficulty !== 'all') && (
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setSelectedDifficulty('all')
            }}
            style={{
              background: '#f1f5f9',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            ✕ Clear all filters
          </button>
        )}
      </div>

      {/* Tests Grid/List */}
      {viewMode === 'grid' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '24px'
        }}>
          {filteredTests.map((test) => (
            <Link key={test.id} to={test.path} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 25px 30px -12px rgba(0,0,0,0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)'
              }}>
                {/* Card Header */}
                <div style={{
                  background: test.gradient,
                  padding: '24px',
                  color: 'white',
                  position: 'relative'
                }}>
                  {test.popular && (
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(255,255,255,0.2)',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: '600',
                      backdropFilter: 'blur(4px)'
                    }}>
                      🔥 Most Popular
                    </span>
                  )}
                  {!isPro && !isTestFree(test.path) && (
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(0,0,0,0.35)',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      backdropFilter: 'blur(4px)'
                    }}>
                      🔒 Pro
                    </span>
                  )}
                  <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{
                      background: 'rgba(255,255,255,0.15)',
                      padding: '2px 8px',
                      borderRadius: '12px'
                    }}>{test.level}</span>
                    <span>•</span>
                    <span>{test.difficulty}</span>
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px', lineHeight: '1.3' }}>{test.name}</h3>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '12px', opacity: 0.9 }}>
                    <span>📝 {test.questions} questions</span>
                    <span>⏱️ {test.time}</span>
                    <span>💰 {test.price}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '16px', lineHeight: '1.5' }}>
                    {test.desc}
                  </p>
                  
                  {/* Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ color: '#f59e0b', fontSize: '13px' }}>
                        {'★'.repeat(Math.floor(test.rating))}{'☆'.repeat(5 - Math.floor(test.rating))}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: '#1e293b' }}>{test.rating}</span>
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748b' }}>({test.students.toLocaleString()} students)</span>
                    {test.certificate && (
                      <span style={{
                        background: '#10b98115',
                        color: '#10b981',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '10px',
                        fontWeight: '600'
                      }}>
                        🎓 Certificate
                      </span>
                    )}
                  </div>

                  {/* Topics Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                    {test.topics.slice(0, 3).map((topic, i) => (
                      <span key={i} style={{
                        background: '#f1f5f9',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        fontSize: '10px',
                        color: '#64748b'
                      }}>
                        {topic}
                      </span>
                    ))}
                    {test.topics.length > 3 && (
                      <span style={{
                        background: '#f1f5f9',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        fontSize: '10px',
                        color: '#64748b'
                      }}>
                        +{test.topics.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 'auto',
                    paddingTop: '16px',
                    borderTop: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ 
                        color: getDifficultyColor(test.difficulty),
                        fontSize: '12px',
                        fontWeight: '500'
                      }}>
                        {getDifficultyStars(test.difficulty)}
                      </span>
                      <span style={{ fontSize: '11px', color: '#64748b' }}>
                        {test.difficulty.charAt(0).toUpperCase() + test.difficulty.slice(1)}
                      </span>
                    </div>
                    <button style={{
                      background: test.color,
                      color: 'white',
                      border: 'none',
                      padding: '8px 24px',
                      borderRadius: '30px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}>
                      Start Test →
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        // List View
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTests.map((test) => (
            <Link key={test.id} to={test.path} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                transition: 'all 0.2s',
                border: '1px solid #e2e8f0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = test.color
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0'
                e.currentTarget.style.boxShadow = 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 2 }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    background: `${test.color}15`,
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px'
                  }}>
                    📋
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>{test.name}</h3>
                      {test.popular && <span style={{ fontSize: '10px', background: '#fee2e2', color: '#ef4444', padding: '2px 8px', borderRadius: '12px' }}>🔥 Popular</span>}
                      {!isPro && !isTestFree(test.path) && <span style={{ fontSize: '10px', background: '#f3e8ff', color: '#7e22ce', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>🔒 Pro</span>}
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{test.desc}</p>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>📝 {test.questions} Qs</span>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>⏱️ {test.time}</span>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>⭐ {test.rating}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: test.color }}>{test.price}</div>
                    <div style={{ fontSize: '10px', color: '#64748b' }}>Price</div>
                  </div>
                  <div style={{
                    background: test.color,
                    color: 'white',
                    padding: '8px 24px',
                    borderRadius: '30px',
                    fontSize: '13px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap'
                  }}>
                    Start →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredTests.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '80px',
          background: 'white',
          borderRadius: '24px'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🔍</div>
          <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>No tests found</h3>
          <p style={{ color: '#64748b', marginBottom: '24px' }}>Try adjusting your search or filter criteria</p>
          <button            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setSelectedDifficulty('all')
            }}
            style={{
              background: '#4a6cf7',
              color: 'white',
              border: 'none',
              padding: '12px 32px',
              borderRadius: '14px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

export default MockTestsPage