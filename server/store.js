// store.js
// Minimal file-based user store so the server works out of the box with
// zero database setup. For real production traffic, swap this for
// Postgres/MongoDB/etc — the function signatures below are the only thing
// you'd need to reimplement.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_FILE = path.join(__dirname, 'users.json')
const ACTIVITY_FILE = path.join(__dirname, 'activity.json')
const MAX_ACTIVITY_EVENTS = 500 // keep the flat file small; swap for a real DB before scaling up

function readAll() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeAll(users) {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2))
}

export function findByEmail(email) {
  return readAll().find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
}

export function listAll() {
  return readAll()
}

export function findById(id) {
  return readAll().find((u) => u.id === id)
}

export function createUser(user) {
  const users = readAll()
  users.push(user)
  writeAll(users)
  return user
}

export function updateUser(id, patch) {
  const users = readAll()
  const idx = users.findIndex((u) => u.id === id)
  if (idx === -1) return null
  users[idx] = { ...users[idx], ...patch }
  writeAll(users)
  return users[idx]
}

export function toSafeUser(user) {
  if (!user) return null
  const { password, ...safe } = user
  return safe
}

// ---------- Activity log (for the live admin dashboard) ----------
function readActivity() {
  try {
    return JSON.parse(fs.readFileSync(ACTIVITY_FILE, 'utf-8'))
  } catch {
    return []
  }
}

function writeActivity(events) {
  fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(events, null, 2))
}

export function logActivity({ userId, type, page, meta }) {
  const events = readActivity()
  events.push({
    id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    userId,
    type,
    page: page || null,
    meta: meta || null,
    at: new Date().toISOString(),
  })
  const trimmed = events.slice(-MAX_ACTIVITY_EVENTS)
  writeActivity(trimmed)
  return trimmed[trimmed.length - 1]
}

export function getRecentActivity(limit = 50) {
  return readActivity().slice(-limit).reverse()
}

export function getUserActivity(userId, limit = 100) {
  return readActivity()
    .filter((e) => e.userId === userId)
    .slice(-limit)
    .reverse()
}
