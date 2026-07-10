// lib/testAccess.js
// Single source of truth for which mock tests are free vs. locked behind a
// paid plan. To change what's free, just edit FREE_TEST_PATHS below — every
// test page and the mock-tests listing page read from this one file.

export const FREE_TEST_PATHS = [
  '/cscs-green-card-mock-test',   // Green Card (Operatives) — free sample
  '/cscs-skilled-worker-test',    // Skilled Worker — free sample
]

export function isTestFree(path) {
  return FREE_TEST_PATHS.includes(path)
}

// A user can access a test if it's one of the free ones, OR they have Pro.
export function canAccessTest(path, isPro) {
  return isPro || isTestFree(path)
}
