// server/index.js — CSCSPrep backend with all features
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import Stripe from 'stripe'
import { OAuth2Client } from 'google-auth-library'
import nodemailer from 'nodemailer'
import crypto from 'crypto'
import {
  findByEmail, findById, createUser, updateUser, toSafeUser,
  listAll, logActivity, getRecentActivity, getUserActivity,
} from './store.js'
import { aiConfigured, explainAnswer, chatReply, translateText } from './ai.js'

const {
  PORT = 4000,
  CLIENT_URL = 'http://localhost:5173',
  JWT_SECRET,
  STRIPE_SECRET_KEY,
  STRIPE_PRICE_WEEKLY,
  STRIPE_PRICE_MONTHLY,
  STRIPE_PRICE_LIFETIME,
  STRIPE_WEBHOOK_SECRET,
  GOOGLE_CLIENT_ID,
  ADMIN_EMAILS = '',
  SMTP_HOST = 'smtp.gmail.com',
  SMTP_PORT = 587,
  SMTP_USER = '',
  SMTP_PASS = '',
  FROM_EMAIL = 'support@cscsprep.co.uk',
} = process.env

const adminEmailList = ADMIN_EMAILS.split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
function roleForEmail(email) {
  return adminEmailList.includes(email.trim().toLowerCase()) ? 'admin' : 'user'
}

if (!JWT_SECRET) console.warn('⚠️  JWT_SECRET is not set.')

const stripe = STRIPE_SECRET_KEY ? new Stripe(STRIPE_SECRET_KEY) : null
const googleClient = GOOGLE_CLIENT_ID ? new OAuth2Client(GOOGLE_CLIENT_ID) : null
const PRICE_IDS = { weekly: STRIPE_PRICE_WEEKLY, monthly: STRIPE_PRICE_MONTHLY, lifetime: STRIPE_PRICE_LIFETIME }

// ---- Email transporter ----
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: false,
  auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
})

async function sendEmail({ to, subject, html }) {
  if (!SMTP_USER) { console.log('[Email skipped — no SMTP_USER]', subject, 'to', to); return }
  try {
    await transporter.sendMail({ from: `"CSCSPrep" <${FROM_EMAIL}>`, to, subject, html })
  } catch (e) { console.error('Email failed:', e.message) }
}

function welcomeEmailHtml(name) {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <tr><td style="background:linear-gradient(135deg,#1d4ed8,#2563eb);padding:40px 48px;text-align:center;">
          <div style="display:inline-block;background:rgba(255,255,255,0.15);border-radius:12px;padding:12px 20px;margin-bottom:16px;">
            <span style="font-size:28px;">🏗️</span>
          </div>
          <h1 style="color:#fff;font-size:28px;font-weight:700;margin:0 0 8px;">CSCS Mock Test</h1>
          <p style="color:rgba(255,255,255,0.85);font-size:16px;margin:0;">Welcome aboard, ${name}!</p>
        </td></tr>
        <tr><td style="padding:40px 48px;">
          <p style="color:#374151;font-size:16px;line-height:1.6;margin:0 0 24px;">Your account is ready. Three things to do first:</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;padding:16px 20px;margin-bottom:12px;">
              <p style="color:#1e40af;font-size:15px;font-weight:600;margin:0 0 4px;">📝 Sit a Mock Test</p>
              <p style="color:#374151;font-size:14px;margin:0;">Realistic 50-question CITB HS&amp;E test under exam timing</p>
            </td></tr>
          </table>
          <div style="height:12px;"></div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="background:#f0fdf4;border-left:4px solid #16a34a;border-radius:8px;padding:16px 20px;">
              <p style="color:#15803d;font-size:15px;font-weight:600;margin:0 0 4px;">🎯 Practice by Topic</p>
              <p style="color:#374151;font-size:14px;margin:0;">3,000+ questions across all 21 official topics</p>
            </td></tr>
          </table>
          <div style="height:12px;"></div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="background:#fdf4ff;border-left:4px solid #9333ea;border-radius:8px;padding:16px 20px;">
              <p style="color:#7e22ce;font-size:15px;font-weight:600;margin:0 0 4px;">🤖 AI Explanations</p>
              <p style="color:#374151;font-size:14px;margin:0;">Understand every wrong answer instantly</p>
            </td></tr>
          </table>
          <div style="height:32px;"></div>
          <div style="background:#f9fafb;border-radius:12px;padding:24px;">
            <p style="color:#6b7280;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px;">Quick facts about the real CSCS test</p>
            <p style="color:#374151;font-size:14px;line-height:1.8;margin:0;">
              50 questions · 45 minutes · <strong>90% pass mark (45/50)</strong><br>
              Booking fee £23.50 at Pearson VUE · Card fee £36 on pass
            </p>
          </div>
          <div style="height:32px;"></div>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding-right:8px;"><a href="${CLIENT_URL}/mock-test" style="display:block;background:#2563eb;color:#fff;text-align:center;padding:14px;border-radius:10px;font-weight:600;font-size:15px;text-decoration:none;">Start mock test →</a></td>
              <td style="padding-left:8px;"><a href="${CLIENT_URL}/plans" style="display:block;background:#f9fafb;color:#374151;text-align:center;padding:14px;border-radius:10px;font-weight:600;font-size:15px;text-decoration:none;border:1px solid #e5e7eb;">See Premium plans →</a></td>
            </tr>
          </table>
          <div style="height:32px;"></div>
          <p style="color:#6b7280;font-size:14px;text-align:center;margin:0;">Got a question? Just reply — we read every message.</p>
        </td></tr>
        <tr><td style="background:#f9fafb;padding:24px 48px;text-align:center;border-top:1px solid #e5e7eb;">
          <p style="color:#9ca3af;font-size:12px;margin:0 0 8px;">© ${new Date().getFullYear()} CSCSPrep · <a href="${CLIENT_URL}" style="color:#2563eb;text-decoration:none;">cscsprep.co.uk</a></p>
          <p style="color:#9ca3af;font-size:11px;margin:0;">CSCSPrep is a specialist booking platform serving the UK construction sector. We operate independently and are not affiliated with or endorsed by CSCS or CITB. All CSCS and CITB logos and names remain the property of their respective owners.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function paymentRequestEmailHtml(user, plan) {
  return `
<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#f3f4f6;padding:32px;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#1d4ed8,#2563eb);padding:32px;text-align:center;">
    <h1 style="color:#fff;margin:0;">💳 New Payment Request</h1>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:16px;">A user has submitted a payment request and is awaiting plan activation:</p>
    <div style="background:#f9fafb;border-radius:12px;padding:20px;margin:20px 0;">
      <p style="margin:0 0 8px;"><strong>Name:</strong> ${user.name}</p>
      <p style="margin:0 0 8px;"><strong>Email:</strong> ${user.email}</p>
      <p style="margin:0 0 8px;"><strong>User ID:</strong> ${user.id}</p>
      <p style="margin:0;"><strong>Requested Plan:</strong> <span style="color:#2563eb;font-weight:700;text-transform:uppercase;">${plan}</span></p>
    </div>
    <p style="color:#6b7280;font-size:14px;">Please log in to the admin panel to activate or reject this request.</p>
    <a href="${CLIENT_URL}/admin/users" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:600;margin-top:16px;">Open Admin Panel →</a>
  </div>
</div>
</body></html>`
}

function planActivatedEmailHtml(user, plan) {
  return `
<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#f3f4f6;padding:32px;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#15803d,#16a34a);padding:32px;text-align:center;">
    <h1 style="color:#fff;margin:0;">🎉 Your Plan is Active!</h1>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:16px;">Hi ${user.name},</p>
    <p style="color:#374151;font-size:16px;">Great news — your <strong style="color:#2563eb;text-transform:uppercase;">${plan}</strong> plan has been activated by our team. You now have full access to all Pro features:</p>
    <ul style="color:#374151;font-size:15px;line-height:2;">
      <li>🤖 AI Answer Explanations</li>
      <li>🎯 Unlimited Practice Tests</li>
      <li>📊 Advanced Analytics</li>
      <li>💬 AI Study Assistant</li>
    </ul>
    <a href="${CLIENT_URL}/dashboard" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:600;margin-top:16px;">Go to Dashboard →</a>
  </div>
  <div style="background:#f9fafb;padding:20px 32px;border-top:1px solid #e5e7eb;text-align:center;">
    <p style="color:#9ca3af;font-size:11px;margin:0;">CSCSPrep is a specialist booking platform serving the UK construction sector. We operate independently and are not affiliated with or endorsed by CSCS or CITB.</p>
  </div>
</div>
</body></html>`
}

function resetEmailHtml(name, resetUrl) {
  return `
<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#f3f4f6;padding:32px;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#1d4ed8,#2563eb);padding:32px;text-align:center;">
    <h1 style="color:#fff;margin:0;">🔑 Reset Your Password</h1>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:16px;">Hi ${name},</p>
    <p style="color:#374151;font-size:16px;">We received a request to reset your CSCSPrep password. Click the button below — this link expires in 1 hour.</p>
    <a href="${resetUrl}" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:600;margin-top:16px;">Reset Password →</a>
    <p style="color:#6b7280;font-size:13px;margin-top:24px;">If you didn't request this, you can safely ignore this email.</p>
  </div>
</div>
</body></html>`
}

const app = express()
app.use(cors({ origin: CLIENT_URL, credentials: true }))

// Stripe webhook — must be before express.json()
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  if (!stripe || !STRIPE_WEBHOOK_SECRET) return res.status(500).send('Stripe not configured.')
  let event
  try { event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], STRIPE_WEBHOOK_SECRET) }
  catch (err) { return res.status(400).send(`Webhook Error: ${err.message}`) }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const userId = session.client_reference_id
    const plan = session.metadata?.plan || 'monthly'
    if (userId) {
      const user = findById(userId)
      updateUser(userId, { isPro: true, plan, stripeCustomerId: session.customer, stripeSubscriptionId: session.subscription || null })
      if (user) sendEmail({ to: user.email, subject: '🎉 Your CSCSPrep Pro plan is active!', html: planActivatedEmailHtml(user, plan) })
    }
  }
  res.json({ received: true })
})

app.use(express.json())

function signToken(user) {
  return jwt.sign({ sub: user.id }, JWT_SECRET || 'dev-secret-change-me', { expiresIn: '30d' })
}
function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Not signed in.' })
  try {
    const payload = jwt.verify(token, JWT_SECRET || 'dev-secret-change-me')
    const user = findById(payload.sub)
    if (!user) return res.status(401).json({ error: 'Session expired.' })
    req.user = user; next()
  } catch { return res.status(401).json({ error: 'Invalid or expired session.' }) }
}
function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Admin access required.' })
  next()
}
function requirePro(req, res, next) {
  if (!req.user?.isPro) return res.status(402).json({ error: 'Pro feature. Upgrade to unlock AI.', upgradeRequired: true })
  next()
}

// ---- Auth ----
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ error: 'Name, email and password (6+ chars) required.' })
  if (findByEmail(email)) return res.status(409).json({ error: 'Account already exists.' })
  const passwordHash = await bcrypt.hash(password, 10)
  const user = createUser({ id: `user_${Date.now()}`, name, email: email.trim(), password: passwordHash, provider: 'password', role: roleForEmail(email), isPro: false, plan: null, createdAt: new Date().toISOString() })
  logActivity({ userId: user.id, type: 'signup' })
  // Send welcome email
  sendEmail({ to: user.email, subject: '🏗️ Welcome to CSCSPrep — your account is ready', html: welcomeEmailHtml(user.name) })
  res.json({ token: signToken(user), user: toSafeUser(user) })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {}
  const user = findByEmail(email || '')
  if (!user || !user.password) return res.status(401).json({ error: 'Invalid email or password.' })
  const valid = await bcrypt.compare(password || '', user.password)
  if (!valid) return res.status(401).json({ error: 'Invalid email or password.' })
  const desiredRole = roleForEmail(user.email)
  const finalUser = desiredRole !== user.role ? updateUser(user.id, { role: desiredRole }) : user
  updateUser(finalUser.id, { lastActive: new Date().toISOString() })
  logActivity({ userId: finalUser.id, type: 'login' })
  res.json({ token: signToken(finalUser), user: toSafeUser(finalUser) })
})

app.post('/api/auth/google', async (req, res) => {
  if (!googleClient) return res.status(500).json({ error: 'Google Sign-In not configured.' })
  const { credential } = req.body || {}
  if (!credential) return res.status(400).json({ error: 'Missing Google credential.' })
  try {
    const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: GOOGLE_CLIENT_ID })
    const payload = ticket.getPayload()
    let user = findByEmail(payload.email)
    const isNew = !user
    if (!user) {
      user = createUser({ id: `user_${Date.now()}`, name: payload.name || payload.email, email: payload.email, password: null, provider: 'google', avatar: payload.picture || null, role: roleForEmail(payload.email), isPro: false, plan: null, createdAt: new Date().toISOString() })
    } else {
      const desiredRole = roleForEmail(user.email)
      if (desiredRole !== user.role) user = updateUser(user.id, { role: desiredRole })
    }
    if (isNew) sendEmail({ to: user.email, subject: '🏗️ Welcome to CSCSPrep — your account is ready', html: welcomeEmailHtml(user.name) })
    res.json({ token: signToken(user), user: toSafeUser(user) })
  } catch (err) { res.status(401).json({ error: 'Could not verify Google sign-in.' }) }
})

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: toSafeUser(req.user) }))

// ---- Forgot / Reset Password ----
const resetTokens = new Map() // token -> { userId, expires }

app.post('/api/auth/forgot-password', async (req, res) => {
  const { email } = req.body || {}
  const user = findByEmail(email || '')
  if (!user) return res.json({ ok: true }) // Don't reveal if email exists
  const token = crypto.randomBytes(32).toString('hex')
  resetTokens.set(token, { userId: user.id, expires: Date.now() + 3600_000 })
  const resetUrl = `${CLIENT_URL}/reset-password?token=${token}`
  await sendEmail({ to: user.email, subject: '🔑 Reset your CSCSPrep password', html: resetEmailHtml(user.name, resetUrl) })
  res.json({ ok: true })
})

app.post('/api/auth/reset-password', async (req, res) => {
  const { token, password } = req.body || {}
  const entry = resetTokens.get(token)
  if (!entry || entry.expires < Date.now()) return res.status(400).json({ error: 'Reset link is invalid or expired.' })
  if (!password || password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' })
  const hash = await bcrypt.hash(password, 10)
  updateUser(entry.userId, { password: hash })
  resetTokens.delete(token)
  res.json({ ok: true })
})

// ---- Payment Request (manual — admin approves) ----
app.post('/api/payment/request', requireAuth, async (req, res) => {
  const { plan } = req.body || {}
  const validPlans = ['weekly', 'monthly', 'lifetime']
  if (!validPlans.includes(plan)) return res.status(400).json({ error: 'Invalid plan.' })
  updateUser(req.user.id, { pendingPlan: plan, pendingPlanAt: new Date().toISOString() })
  logActivity({ userId: req.user.id, type: 'payment_requested', meta: { plan } })
  // Email all admins
  const admins = listAll().filter(u => u.role === 'admin')
  for (const admin of admins) {
    await sendEmail({ to: admin.email, subject: `💳 New payment request — ${req.user.name} wants ${plan}`, html: paymentRequestEmailHtml(req.user, plan) })
  }
  res.json({ ok: true, message: 'Payment request sent. Admin will activate your plan shortly.' })
})

// ---- Activity ----
app.post('/api/activity/ping', requireAuth, (req, res) => {
  const { page } = req.body || {}
  updateUser(req.user.id, { lastActive: new Date().toISOString(), currentPage: page || null })
  logActivity({ userId: req.user.id, type: 'ping', page })
  res.json({ ok: true })
})

// ---- Admin ----
const ONLINE_WINDOW_MS = 60 * 1000

app.get('/api/admin/users', requireAuth, requireAdmin, (req, res) => {
  const now = Date.now()
  const users = listAll().map((u) => {
    const safe = toSafeUser(u)
    const lastActiveMs = u.lastActive ? new Date(u.lastActive).getTime() : 0
    return { ...safe, online: now - lastActiveMs < ONLINE_WINDOW_MS }
  })
  res.json({ users })
})

app.get('/api/admin/activity', requireAuth, requireAdmin, (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 50, 500)
  const events = getRecentActivity(limit)
  const usersById = Object.fromEntries(listAll().map((u) => [u.id, u]))
  const enriched = events.map((e) => ({ ...e, userName: usersById[e.userId]?.name || 'Unknown', userEmail: usersById[e.userId]?.email || null }))
  res.json({ events: enriched })
})

app.get('/api/admin/users/:id', requireAuth, requireAdmin, (req, res) => {
  const user = findById(req.params.id)
  if (!user) return res.status(404).json({ error: 'User not found.' })
  const now = Date.now()
  const lastActiveMs = user.lastActive ? new Date(user.lastActive).getTime() : 0
  res.json({ user: { ...toSafeUser(user), online: now - lastActiveMs < ONLINE_WINDOW_MS }, activity: getUserActivity(user.id, 200) })
})

// Admin: activate or deactivate plan — sends email to user
const VALID_PLANS = ['free', 'weekly', 'monthly', 'lifetime']
app.patch('/api/admin/users/:id/plan', requireAuth, requireAdmin, async (req, res) => {
  const { plan } = req.body || {}
  if (!VALID_PLANS.includes(plan)) return res.status(400).json({ error: `plan must be one of: ${VALID_PLANS.join(', ')}` })
  const user = findById(req.params.id)
  if (!user) return res.status(404).json({ error: 'User not found.' })
  const updated = updateUser(user.id, {
    isPro: plan !== 'free',
    plan: plan === 'free' ? null : plan,
    pendingPlan: null,
    planSource: plan === 'free' ? null : 'admin',
    planUpdatedAt: new Date().toISOString(),
    planUpdatedBy: req.user.email,
  })
  logActivity({ userId: user.id, type: 'plan_changed', meta: { plan, by: req.user.email } })
  // Email user about plan activation/deactivation
  if (plan !== 'free') {
    await sendEmail({ to: user.email, subject: '🎉 Your CSCSPrep Pro plan is now active!', html: planActivatedEmailHtml(user, plan) })
  }
  res.json({ user: toSafeUser(updated) })
})

app.get('/api/admin/users/:id/export', requireAuth, requireAdmin, (req, res) => {
  const user = findById(req.params.id)
  if (!user) return res.status(404).json({ error: 'User not found.' })
  const payload = { user: toSafeUser(user), activity: getUserActivity(user.id, 1000), exportedAt: new Date().toISOString(), exportedBy: req.user.email }
  res.setHeader('Content-Disposition', `attachment; filename="user-${user.id}-export.json"`)
  res.setHeader('Content-Type', 'application/json')
  res.send(JSON.stringify(payload, null, 2))
})

// Admin: get pending payment requests
app.get('/api/admin/payment-requests', requireAuth, requireAdmin, (req, res) => {
  const pending = listAll().filter(u => u.pendingPlan).map(u => ({
    ...toSafeUser(u),
    pendingPlan: u.pendingPlan,
    pendingPlanAt: u.pendingPlanAt,
  }))
  res.json({ requests: pending })
})

// ---- Leaderboard ----
app.post('/api/leaderboard/submit', requireAuth, (req, res) => {
  const { testType, score, total } = req.body || {}
  const numScore = Number(score), numTotal = Number(total)
  if (!testType || !Number.isFinite(numScore) || !Number.isFinite(numTotal) || numTotal <= 0)
    return res.status(400).json({ error: 'testType, score and total are required.' })
  const percentage = Math.round((numScore / numTotal) * 100)
  const bestScore = Math.max(req.user.bestScore || 0, percentage)
  const testsCompleted = (req.user.testsCompleted || 0) + 1
  const updated = updateUser(req.user.id, { bestScore, testsCompleted })
  logActivity({ userId: req.user.id, type: 'test_submit', meta: { testType, score: numScore, total: numTotal, percentage } })
  res.json({ user: toSafeUser(updated) })
})

app.get('/api/leaderboard', (req, res) => {
  const entries = listAll()
    .filter((u) => typeof u.bestScore === 'number')
    .sort((a, b) => (b.bestScore - a.bestScore) || ((b.testsCompleted || 0) - (a.testsCompleted || 0)))
    .slice(0, 20)
    .map((u) => {
      const parts = (u.name || 'Anonymous').trim().split(' ')
      const displayName = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0]
      return { name: displayName, bestScore: u.bestScore, testsCompleted: u.testsCompleted || 0, isPro: !!u.isPro }
    })
  res.json({ leaderboard: entries })
})

// ---- AI (Pro only) ----
// ---- Audio Assist: translate a question into one of 14 languages so the
// browser's built-in text-to-speech can read it aloud. Available to
// EVERYONE (free + guests), not gated behind login — matches the free
// "Audio Assist" widget on every question. Cached in memory since the
// question bank is fixed, so the same question+language is only ever
// translated once per server run.
const SUPPORTED_AUDIO_LANGUAGES = {
  en: 'English', cy: 'Welsh', bg: 'Bulgarian', cs: 'Czech', fr: 'French',
  de: 'German', hu: 'Hungarian', lt: 'Lithuanian', pl: 'Polish',
  pt: 'Portuguese', pa: 'Punjabi', ro: 'Romanian', ru: 'Russian', es: 'Spanish',
}
const translateCache = new Map() // `${lang}::${text}` -> translated text

app.get('/api/translate/languages', (req, res) => {
  res.json({ languages: SUPPORTED_AUDIO_LANGUAGES, configured: aiConfigured() })
})

app.post('/api/translate', async (req, res) => {
  const { text, lang } = req.body || {}
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'Missing text.' })
  if (text.length > 1000) return res.status(400).json({ error: 'Text too long.' })
  const languageName = SUPPORTED_AUDIO_LANGUAGES[lang]
  if (!languageName) return res.status(400).json({ error: 'Unsupported language.' })

  if (lang === 'en') return res.json({ translated: text, lang, cached: false })

  const cacheKey = `${lang}::${text}`
  if (translateCache.has(cacheKey)) {
    return res.json({ translated: translateCache.get(cacheKey), lang, cached: true })
  }
  if (!aiConfigured()) {
    return res.status(503).json({ error: 'Translation is not configured on the server yet.' })
  }
  try {
    const translated = await translateText({ text, targetLanguage: languageName })
    translateCache.set(cacheKey, translated)
    res.json({ translated, lang, cached: false })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Translation failed.' })
  }
})

app.get('/api/ai/status', requireAuth, (req, res) => res.json({ configured: aiConfigured(), isPro: !!req.user.isPro }))

// AI Explain — Pro only
app.post('/api/ai/explain', requireAuth, requirePro, async (req, res) => {
  const { question, options, correctAnswer, userAnswer, topic } = req.body || {}
  if (!question || !correctAnswer) return res.status(400).json({ error: 'question and correctAnswer required.' })
  try {
    const explanation = await explainAnswer({ question, options, correctAnswer, userAnswer, topic })
    res.json({ explanation })
  } catch (err) { res.status(500).json({ error: err.message || 'AI explanation failed.' }) }
})

// AI Chat — ALL logged-in users (free basic, pro full)
app.post('/api/ai/chat', requireAuth, async (req, res) => {
  const { messages } = req.body || {}
  if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: 'messages array required.' })
  try {
    const reply = await chatReply({ history: messages, isPro: !!req.user.isPro })
    res.json({ reply })
  } catch (err) { res.status(500).json({ error: err.message || 'AI chat failed.' }) }
})

// AI Study Tips — available to all users (demo feature)
app.post('/api/ai/study-tip', requireAuth, async (req, res) => {
  const { topic } = req.body || {}
  try {
    const { askAI } = await import('./ai.js')
    const tip = await askAI({
      system: 'You are a friendly CSCS exam tutor. Give one short, practical study tip (2-3 sentences max) for the given CSCS topic.',
      messages: [{ role: 'user', content: `Give me a study tip for: ${topic || 'general CSCS health and safety'}` }],
      maxTokens: 150,
    })
    res.json({ tip })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// AI Mock Test Analysis — Pro only
app.post('/api/ai/analyze-test', requireAuth, requirePro, async (req, res) => {
  const { results, testType } = req.body || {}
  try {
    const { askAI } = await import('./ai.js')
    const analysis = await askAI({
      system: 'You are a CSCS exam coach. Analyse these test results and give 3 specific, actionable improvement tips. Be concise and encouraging.',
      messages: [{ role: 'user', content: `Test type: ${testType}. Results: ${JSON.stringify(results)}` }],
      maxTokens: 400,
    })
    res.json({ analysis })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// ---- Stripe ----
app.post('/api/stripe/create-checkout-session', requireAuth, async (req, res) => {
  if (!stripe) return res.status(500).json({ error: 'Stripe not configured.' })
  const { plan } = req.body || {}
  const priceId = PRICE_IDS[plan]
  if (!priceId) return res.status(400).json({ error: 'Unknown plan.' })
  try {
    const session = await stripe.checkout.sessions.create({
      mode: plan === 'lifetime' ? 'payment' : 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: req.user.email,
      client_reference_id: req.user.id,
      metadata: { plan, userId: req.user.id },
      success_url: `${CLIENT_URL}/checkout?plan=${plan}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/checkout?plan=${plan}&canceled=true`,
    })
    res.json({ url: session.url })
  } catch (err) { res.status(500).json({ error: 'Could not start checkout.' }) }
})

app.get('/api/stripe/verify-session', requireAuth, async (req, res) => {
  if (!stripe) return res.status(500).json({ error: 'Stripe not configured.' })
  const { session_id } = req.query
  if (!session_id) return res.status(400).json({ error: 'Missing session_id.' })
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id)
    if (session.payment_status === 'paid' || session.status === 'complete') {
      const plan = session.metadata?.plan || 'monthly'
      const updated = updateUser(req.user.id, { isPro: true, plan, stripeCustomerId: session.customer, stripeSubscriptionId: session.subscription || null })
      return res.json({ user: toSafeUser(updated) })
    }
    res.status(402).json({ error: 'Payment not completed yet.' })
  } catch (err) { res.status(500).json({ error: 'Could not verify payment.' }) }
})

app.listen(PORT, () => console.log(`✅ CSCSPrep API running on http://localhost:${PORT}`))
