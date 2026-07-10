// server/ai.js
// Small AI helper shared by the /api/ai/* routes. Supports THREE providers —
// use whichever key(s) you put in server/.env:
//   - GEMINI_API_KEY    -> Google Gemini. Genuinely FREE tier, no credit
//                          card needed. Get a key in 2 minutes at
//                          https://aistudio.google.com/apikey
//   - OPENAI_API_KEY    -> requires billing set up on OpenAI's platform.
//   - ANTHROPIC_API_KEY -> requires billing set up on Anthropic's console.
// If more than one is set, AI_PROVIDER decides which is used (default: gemini).
//
// No SDK packages needed — all three providers have a simple JSON REST API,
// so this just uses the built-in fetch() (Node 18+).

const {
  GEMINI_API_KEY,
  OPENAI_API_KEY,
  ANTHROPIC_API_KEY,
  AI_PROVIDER = 'gemini', // 'gemini' | 'openai' | 'anthropic'
  GEMINI_MODEL = 'gemini-2.0-flash',
  OPENAI_MODEL = 'gpt-4o-mini',
  ANTHROPIC_MODEL = 'claude-sonnet-4-6',
} = process.env

export function aiConfigured() {
  return Boolean(GEMINI_API_KEY || OPENAI_API_KEY || ANTHROPIC_API_KEY)
}

function pickProvider() {
  if (AI_PROVIDER === 'gemini' && GEMINI_API_KEY) return 'gemini'
  if (AI_PROVIDER === 'openai' && OPENAI_API_KEY) return 'openai'
  if (AI_PROVIDER === 'anthropic' && ANTHROPIC_API_KEY) return 'anthropic'
  // Fall back to whichever key actually exists.
  if (GEMINI_API_KEY) return 'gemini'
  if (ANTHROPIC_API_KEY) return 'anthropic'
  if (OPENAI_API_KEY) return 'openai'
  return null
}

// messages: [{ role: 'user' | 'assistant', content: string }]
// system: a system prompt string
async function callGemini({ system, messages, maxTokens = 500 }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents,
      generationConfig: { maxOutputTokens: maxTokens },
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error?.message || 'Gemini request failed.')
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim() || ''
}

async function callOpenAI({ system, messages, maxTokens = 500 }) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'system', content: system }, ...messages],
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error?.message || 'OpenAI request failed.')
  return data.choices?.[0]?.message?.content?.trim() || ''
}

async function callAnthropic({ system, messages, maxTokens = 500 }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      max_tokens: maxTokens,
      system,
      messages,
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error?.message || 'Anthropic request failed.')
  return data.content?.map((b) => b.text || '').join('').trim() || ''
}

// Core function: send a system prompt + chat history, get plain text back.
export async function askAI({ system, messages, maxTokens }) {
  const provider = pickProvider()
  if (!provider) {
    throw new Error(
      'No AI key configured on the server. Add GEMINI_API_KEY (free, no card needed — https://aistudio.google.com/apikey) to server/.env.'
    )
  }
  if (provider === 'gemini') return callGemini({ system, messages, maxTokens })
  if (provider === 'openai') return callOpenAI({ system, messages, maxTokens })
  return callAnthropic({ system, messages, maxTokens })
}

// Specific helper for "explain this answer" — used by the Pro
// "AI Explanation" button on every mock test result screen.
export async function explainAnswer({ question, options, correctAnswer, userAnswer, topic }) {
  const system = `You are a friendly UK CSCS (Construction Skills Certification Scheme) exam tutor. \
A student just answered a practice question. Explain, in 2-4 short sentences, WHY the correct \
answer is correct and (if they got it wrong) why their chosen answer is wrong. Be encouraging, \
simple, and specific to UK construction health & safety rules. Do not repeat the full question back.`

  const userMsg = [
    topic ? `Topic: ${topic}` : null,
    `Question: ${question}`,
    `Options: ${options?.join(', ')}`,
    `Correct answer: ${correctAnswer}`,
    userAnswer ? `Student's answer: ${userAnswer}` : 'Student has not answered yet — just explain the correct answer.',
  ].filter(Boolean).join('\n')

  return askAI({
    system,
    messages: [{ role: 'user', content: userMsg }],
    maxTokens: 300,
  })
}

// Specific helper for the "Audio Assist" multi-language question reader.
// Translates a question (or any short piece of UI text) into the target
// language so the browser's built-in text-to-speech can read it aloud.
// Kept deliberately literal/plain — this is spoken aloud, not displayed as
// a polished translation, so we ask for ONLY the translated text back.
export async function translateText({ text, targetLanguage }) {
  if (!text) return ''
  const system = `You are a precise translation engine for a UK construction-safety exam app. \
Translate the user's message into ${targetLanguage}. Reply with ONLY the translated text — \
no quotes, no notes, no explanations, no original text repeated back.`

  const out = await askAI({
    system,
    messages: [{ role: 'user', content: text }],
    maxTokens: 400,
  })
  return out.replace(/^["'“”]+|["'“”]+$/g, '').trim()
}

// Specific helper for the general "AI Assistant" chat widget.
export async function chatReply({ history }) {
  const system = `You are the friendly in-app AI study assistant for CSCSPrep, a UK construction \
CSCS card test-preparation app (Green Card, Black Card, Supervisor, Skilled Worker tests, etc.). \
Help the user understand health & safety topics, explain practice questions, and give study tips. \
Keep answers short (2-5 sentences) and easy to read out loud, since this reply may also be spoken \
to the user via text-to-speech.`

  return askAI({
    system,
    messages: history,
    maxTokens: 400,
  })
}
