// lib/testResults.js
// Called once, right when a mock test finishes. Does two things:
//  1. Saves to localStorage under "testHistory" — the existing AnalyticsPage
//     already reads this key to build charts/progress.
//  2. Best-effort submits the score to the backend leaderboard. If the
//     person isn't logged in (or the backend is briefly unreachable) this
//     silently does nothing — it should never block or break the results
//     screen.
import { apiRequest } from './api'

export function recordTestResult({ testType, testLabel, score, total }) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0

  try {
    const history = JSON.parse(localStorage.getItem('testHistory') || '[]')
    history.push({
      testType,
      testLabel,
      score,
      total,
      percentage,
      date: new Date().toISOString(),
    })
    localStorage.setItem('testHistory', JSON.stringify(history.slice(-200))) // keep it bounded
  } catch {
    // localStorage can fail in private-browsing mode — non-critical, ignore.
  }

  apiRequest('/api/leaderboard/submit', {
    method: 'POST',
    body: { testType, score, total },
  }).catch(() => {
    // Not logged in yet, or offline — the local history above still works.
  })

  return { percentage }
}
