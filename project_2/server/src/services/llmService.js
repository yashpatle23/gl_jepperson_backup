const { GoogleGenAI } = require('@google/genai')
const OpenAI = require('openai')
const fs = require('fs')
const path = require('path')
const { GL_MAP } = require('../config/glMap')
const { buildFallbackEntry } = require('./journalService')

const PROVIDER = (process.env.LLM_PROVIDER || 'gemini').toLowerCase()
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
const GEMINI_MODEL_FALLBACKS = (process.env.GEMINI_MODEL_FALLBACKS || '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean)
const GEMINI_MAX_RETRIES = Math.max(Number(process.env.GEMINI_MAX_RETRIES || 2), 1)
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini'
const ENABLE_PROTOTYPE_FALLBACK =
  (process.env.ENABLE_PROTOTYPE_FALLBACK || 'true').toLowerCase() === 'true'

let geminiClient = null
if (process.env.GEMINI_API_KEY) {
  geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
}

let openaiClient = null
if (process.env.OPENAI_API_KEY) {
  openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
}

const knowledgeBasePath = path.join(__dirname, '..', 'data', 'knowledge_base.json')
const KNOWLEDGE_BASE = JSON.parse(fs.readFileSync(knowledgeBasePath, 'utf-8'))

function parseJsonContent(rawContent) {
  const stripped = rawContent.replace(/```json|```/g, '').trim()

  // Some models prepend prose. Try extracting the first JSON object block.
  const start = stripped.indexOf('{')
  const end = stripped.lastIndexOf('}')
  if (start >= 0 && end > start) {
    const candidate = stripped.slice(start, end + 1)
    return JSON.parse(candidate)
  }

  return JSON.parse(stripped)
}

function retrieveKnowledge(transactionText) {
  const text = transactionText.toLowerCase()
  const matched = KNOWLEDGE_BASE.filter((item) => {
    const aliases = Array.isArray(item.aliases) ? item.aliases : []

    return [item.keyword, ...aliases].some((token) => text.includes(token))
  })

  if (matched.length > 0) {
    return matched
  }

  return KNOWLEDGE_BASE
}

function formatGlMap() {
  return Object.entries(GL_MAP)
    .map(([keyword, account]) => `- ${keyword}: ${account.code} – ${account.name}`)
    .join('\n')
}

function formatRetrievedKnowledge(items) {
  return items
    .map(
      (item) =>
        `- ${item.keyword} -> ${item.gl_code} (${item.account}): ${item.rule}`,
    )
    .join('\n')
}

function normalizeTransactions(parsed) {
  if (Array.isArray(parsed.transactions) && parsed.transactions.length > 0) {
    const normalizedTransactions = parsed.transactions
      .map((txn) => ({
        input: txn.input || txn.transaction || '',
        narration: txn.narration || '',
        entries: Array.isArray(txn.entries) ? txn.entries : [],
        explanation: Array.isArray(txn.explanation) ? txn.explanation : [],
      }))
      .filter((txn) => txn.entries.length >= 2)

    if (normalizedTransactions.length > 0) {
      return {
        transactions: normalizedTransactions,
        entries: normalizedTransactions.flatMap((txn) => txn.entries),
        explanation:
          Array.isArray(parsed.explanation) && parsed.explanation.length > 0
            ? parsed.explanation
            : normalizedTransactions.flatMap((txn) => txn.explanation),
      }
    }
  }

  if (Array.isArray(parsed.entries) && parsed.entries.length >= 2) {
    return {
      transactions: [
        {
          input: '',
          narration: parsed.narration || '',
          entries: parsed.entries,
          explanation: Array.isArray(parsed.explanation) ? parsed.explanation : [],
        },
      ],
      entries: parsed.entries,
      explanation: Array.isArray(parsed.explanation) ? parsed.explanation : [],
    }
  }

  return null
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function shouldRetryGeminiModel(message) {
  return /503|UNAVAILABLE|high demand|temporar|timeout|ETIMEDOUT|ECONNRESET/i.test(message)
}

function shouldTryNextGeminiModel(message) {
  return /429|RESOURCE_EXHAUSTED|quota|NOT_FOUND|not found|503|UNAVAILABLE|high demand|temporar|timeout|ETIMEDOUT|ECONNRESET/i.test(message)
}

async function generateWithGemini(prompt) {
  if (!geminiClient) {
    throw new Error('Gemini API key is not configured.')
  }

  const tried = []
  const modelsToTry = [GEMINI_MODEL, ...GEMINI_MODEL_FALLBACKS]

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= GEMINI_MAX_RETRIES; attempt += 1) {
      try {
        const response = await geminiClient.models.generateContent({
          model,
          contents: prompt,
          config: { temperature: 0.1 },
        })

        return {
          text: response.text || '{}',
          model,
        }
      } catch (error) {
        const message = error?.message || String(error)
        tried.push({ model, message: `attempt ${attempt}/${GEMINI_MAX_RETRIES}: ${message}` })

        if (shouldRetryGeminiModel(message) && attempt < GEMINI_MAX_RETRIES) {
          await wait(300 * attempt)
          continue
        }

        if (shouldTryNextGeminiModel(message)) {
          break
        }

        throw new Error(`Gemini model ${model} failed: ${message}`)
      }
    }
  }

  const summary = tried
    .map((item) => `${item.model}: ${item.message}`)
    .join(' | ')
  throw new Error(`All configured Gemini models failed. ${summary}`)
}

async function generateWithOpenAI(prompt) {
  if (!openaiClient) {
    throw new Error('OpenAI API key is not configured.')
  }

  const response = await openaiClient.responses.create({
    model: OPENAI_MODEL,
    input: prompt,
    temperature: 0.1,
  })

  return response.output_text || '{}'
}

function formatProviderError(error, provider) {
  const message = error?.message || String(error)

  if (/429|RESOURCE_EXHAUSTED|quota/i.test(message)) {
    return `${provider} quota exhausted. Enable billing or use a different key/provider. Original error: ${message}`
  }

  if (/401|403|invalid api key|api key not valid|PERMISSION_DENIED/i.test(message)) {
    return `${provider} authentication failed. Check API key and project access. Original error: ${message}`
  }

  return `LLM generation failed: ${message}`
}

async function generateEntryFromLLM(transactionText) {
  if (PROVIDER === 'gemini' && !geminiClient && !ENABLE_PROTOTYPE_FALLBACK) {
    throw new Error('Gemini API key is not configured. Set GEMINI_API_KEY or switch LLM_PROVIDER=openai.')
  }

  if (PROVIDER === 'openai' && !openaiClient && !ENABLE_PROTOTYPE_FALLBACK) {
    throw new Error('OpenAI API key is not configured. Set OPENAI_API_KEY or switch LLM_PROVIDER=gemini.')
  }

  if (PROVIDER !== 'gemini' && PROVIDER !== 'openai' && !ENABLE_PROTOTYPE_FALLBACK) {
    throw new Error('Invalid LLM_PROVIDER. Use either gemini or openai.')
  }

  const retrievedKnowledge = retrieveKnowledge(transactionText)

  const prompt = `You are a professional accounting assistant. Convert input text into strict double-entry journal entries.

**Transaction:** "${transactionText}"

**GL Mapping Reference:**
${formatGlMap()}

**Retrieved Accounting Knowledge (RAG Context):**
${formatRetrievedKnowledge(retrievedKnowledge)}

**Rules:**
1. Return ONLY valid JSON in this exact format, no markdown, no extra text
2. Entries must balance (total debits = total credits)
3. If the paragraph contains multiple transactions, split and process each separately.
4. For each transaction include exactly 2 lines: one Dr and one Cr with equal amounts.
5. Use GL codes from the reference above.
6. If money is received from customer, invoice, NEFT credit, bank credit, receipt, or payment collection, treat it as incoming cash: Debit Bank and Credit Revenue.
7. If money is paid for rent, salary, legal, or utilities, treat it as outgoing expense: Debit Expense and Credit Bank.
8. Prefer revenue detection when the text clearly says customer invoice payment, NEFT credit, or receipt from customer rather than ignoring that clause.
9. Provide a brief explanation (1-2 sentences) justifying the GL codes.
10. Estimate confidence as a decimal 0.0-1.0 based on how clear the transaction is.
11. Include narration for each transaction in accounting style starting with "Being ...".

**Response Format:**
{
  "transactions": [
    {
      "input": "Paid office rent 20000 via bank transfer",
      "entries": [
        {"type": "Dr", "glCode": "6200", "glName": "Rent Expense", "amount": 20000},
        {"type": "Cr", "glCode": "1000", "glName": "Bank", "amount": 20000}
      ],
      "narration": "Being office rent paid via bank transfer.",
      "explanation": ["Rent detected and mapped to 6200", "Bank credited as payment source"]
    }
  ],
  "explanation": ["Parsed 1 or more transactions from the paragraph."],
  "confidence": 0.95
}`

  try {
    if (PROVIDER === 'gemini' && !geminiClient) {
      throw new Error('Gemini API key is not configured.')
    }

    if (PROVIDER === 'openai' && !openaiClient) {
      throw new Error('OpenAI API key is not configured.')
    }

    const rawContent =
      PROVIDER === 'openai'
        ? await generateWithOpenAI(prompt)
        : (await generateWithGemini(prompt)).text

    const parsed = parseJsonContent(rawContent)
    const normalized = normalizeTransactions(parsed)

    if (!normalized) {
      throw new Error('LLM returned an invalid journal entry format.')
    }

    return {
      ...normalized,
      source: PROVIDER,
      confidence: Math.min(Math.max(parsed.confidence || 0.85, 0), 1),
    }
  } catch (error) {
    console.error('LLM error:', error.message)

    if (!ENABLE_PROTOTYPE_FALLBACK) {
      throw new Error(formatProviderError(error, PROVIDER))
    }

    const fallback = buildFallbackEntry(transactionText)
    return {
      ...fallback,
      source: 'fallback',
      explanation: [
        `Prototype mode: ${formatProviderError(error, PROVIDER)}`,
        ...(Array.isArray(fallback.explanation) ? fallback.explanation : []),
      ],
    }
  }
}

module.exports = {
  generateEntryFromLLM,
}
