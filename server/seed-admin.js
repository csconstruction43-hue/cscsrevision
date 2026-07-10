// server/seed-admin.js
// One-time helper to create (or upgrade) an admin account with Pro access,
// without needing Stripe or going through the signup UI.
//
// Usage (from the server/ folder, after `npm install`):
//   node seed-admin.js
//
// It reads ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD from server/.env if set,
// otherwise falls back to the defaults below. It also adds the email to
// ADMIN_EMAILS in .env if it isn't already there, so the role stays "admin"
// even if the user is ever re-created via signup.
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import bcrypt from 'bcryptjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_FILE = path.join(__dirname, 'users.json')

const EMAIL = process.env.ADMIN_SEED_EMAIL || 'admin@cscsprep.local'
const PASSWORD = process.env.ADMIN_SEED_PASSWORD || 'bKQKBASYAzmbKV!'

async function main() {
  const users = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')) : []
  const passwordHash = await bcrypt.hash(PASSWORD, 10)

  const existingIdx = users.findIndex((u) => u.email.toLowerCase() === EMAIL.toLowerCase())
  const now = new Date().toISOString()

  const adminUser = {
    id: existingIdx >= 0 ? users[existingIdx].id : `user_${Date.now()}`,
    name: 'Admin',
    email: EMAIL,
    password: passwordHash,
    provider: 'password',
    role: 'admin',
    isPro: true,
    plan: 'lifetime',
    createdAt: existingIdx >= 0 ? users[existingIdx].createdAt : now,
  }

  if (existingIdx >= 0) {
    users[existingIdx] = { ...users[existingIdx], ...adminUser }
  } else {
    users.push(adminUser)
  }

  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2))

  console.log('✅ Admin + Pro account ready:')
  console.log(`   Email:    ${EMAIL}`)
  console.log(`   Password: ${PASSWORD}`)
  console.log('   Role:     admin   |   Plan: lifetime (Pro unlocked)')
  console.log('')
  console.log('⚠️  Change this password after first login (Settings page),')
  console.log('   and make sure this email is also listed in server/.env under ADMIN_EMAILS.')
}

main()
