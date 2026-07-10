// lib/seedDemoData.js
// Populates localStorage "testHistory" with realistic mock-test results the
// first time a given account logs in, so the Dashboard / Analytics / Topic
// Performance panels show real numbers (scores, pass rate, charts) instead
// of the empty "0 / no tests taken" state. Runs at most once per account —
// guarded by a per-user flag so it never overwrites real progress later.
const SEED_FLAG_PREFIX = 'cscsprep_seeded_'

const TOPIC_LABELS = [
  'Accident Reporting',
  'Electrical Safety',
  'Emergency Procedures',
  'Environmental Awareness',
  'General Responsibilities',
  'Health & Welfare',
  'Manual Handling',
  'Hazardous Substances',
  'Safety Signs',
  'Noise & Vibration',
  'PPE',
  'Respiratory Risks',
  'Site Transport',
  'Working at Height',
  'Fire Prevention',
]

// (testLabel, total questions, score) — hand-picked so the mix looks like a
// real study history: a rough start, steady improvement, a couple of full
// mock exams, ending on a strong pass streak.
const SCRIPT = [
  { label: 'General Responsibilities', total: 20, score: 12, daysAgo: 21 },
  { label: 'Manual Handling', total: 20, score: 13, daysAgo: 19 },
  { label: 'Health & Welfare', total: 20, score: 15, daysAgo: 18 },
  { label: 'CSCS Mock Test', total: 50, score: 33, daysAgo: 16 },
  { label: 'PPE', total: 15, score: 12, daysAgo: 14 },
  { label: 'Hazardous Substances', total: 20, score: 15, daysAgo: 13 },
  { label: 'Fire Prevention', total: 15, score: 13, daysAgo: 11 },
  { label: 'Working at Height', total: 20, score: 17, daysAgo: 9 },
  { label: 'CSCS Mock Test', total: 50, score: 39, daysAgo: 7 },
  { label: 'Electrical Safety', total: 20, score: 17, daysAgo: 5 },
  { label: 'Safety Signs', total: 15, score: 13, daysAgo: 3 },
  { label: 'CSCS Mock Test', total: 50, score: 43, daysAgo: 1 },
]

function buildHistory() {
  const now = Date.now()
  return SCRIPT.map(({ label, total, score, daysAgo }) => ({
    testType: label,
    testLabel: label,
    score,
    total,
    percentage: Math.round((score / total) * 100),
    date: new Date(now - daysAgo * 24 * 60 * 60 * 1000).toISOString(),
  }))
}

export function seedDemoHistoryIfEmpty(userId) {
  if (!userId) return
  try {
    const flagKey = `${SEED_FLAG_PREFIX}${userId}`
    if (localStorage.getItem(flagKey)) return // already handled this account before

    const existing = JSON.parse(localStorage.getItem('testHistory') || '[]')
    if (existing.length === 0) {
      localStorage.setItem('testHistory', JSON.stringify(buildHistory()))
    }
    localStorage.setItem(flagKey, '1')
  } catch {
    // localStorage unavailable (private browsing, etc.) — safe to skip.
  }
}

export { TOPIC_LABELS }
