const { GL_MAP } = require('../config/glMap')

function extractAmount(transactionText) {
  const amountMatch = transactionText.match(/(?:₹|INR|Rs\.?|USD|\$)?\s?([\d,]+(?:\.\d+)?)/i)
  if (!amountMatch) {
    return 0
  }

  return Number(amountMatch[1].replace(/,/g, ''))
}

function normalizeNumberCommas(text) {
  return text.replace(/(?<=\d),(?=\d)/g, '')
}

function splitTransactions(transactionText) {
  const normalized = normalizeNumberCommas(transactionText)

  return normalized
    .split(/\s*(?:,|;|\.(?=\s|$)|\band\b)\s*/gi)
    .map((part) => part.trim())
    .filter(Boolean)
}

function detectKeyword(transactionText) {
  const text = transactionText.toLowerCase()
  const keywordRules = [
    { key: 'rent', terms: ['rent', 'lease'] },
    { key: 'salary', terms: ['salary', 'payroll', 'wages'] },
    { key: 'legal', terms: ['legal', 'settlement', 'lawyer', 'attorney'] },
    { key: 'utilities', terms: ['utilities', 'utility', 'electricity', 'water', 'internet'] },
    {
      key: 'revenue',
      terms: [
        'revenue',
        'income',
        'received payment',
        'sale',
        'sales',
        'client payment',
        'customer payment',
        'invoice payment',
        'invoice receipt',
        'payment received',
        'credit from customer',
        'customer invoice payment',
        'neft credit',
        'bank credit',
      ],
    },
  ]

  for (const rule of keywordRules) {
    if (rule.terms.some((term) => text.includes(term))) {
      return rule.key
    }
  }

  return null
}

function isRevenueTransaction(transactionText, keyword) {
  const text = transactionText.toLowerCase()

  if (['salary', 'rent', 'legal', 'utilities'].includes(keyword)) {
    return false
  }

  if (keyword === 'revenue') {
    return true
  }

  return [
    'received',
    'received payment',
    'customer payment',
    'payment from client',
    'customer invoice payment',
    'invoice payment',
    'invoice receipt',
    'credit from customer',
    'neft credit',
    'bank credit',
    'income',
    'revenue',
    'sales',
  ].some((token) => text.includes(token))
}

function buildNarration(keyword, isRevenue) {
  const narrationMap = {
    rent: 'Being office rent paid via bank transfer.',
    salary: 'Being salary paid to employees through bank.',
    legal: 'Being legal expense paid through bank.',
    utilities: 'Being utilities expense paid through bank.',
    revenue: 'Being amount received from client and recognized as revenue.',
  }

  if (isRevenue) {
    return narrationMap.revenue
  }

  return narrationMap[keyword] || 'Being transaction recorded through bank.'
}

function buildClauseEntry(clauseText) {
  const keyword = detectKeyword(clauseText)
  const amount = extractAmount(clauseText)

  if (!keyword || !amount) {
    return null
  }

  const isRevenue = isRevenueTransaction(clauseText, keyword)
  const debitAccount = isRevenue ? GL_MAP.bank : GL_MAP[keyword] || GL_MAP.legal
  const creditAccount = isRevenue ? GL_MAP.revenue : GL_MAP.bank

  return {
    input: clauseText,
    narration: buildNarration(keyword, isRevenue),
    entries: [
      {
        type: 'Dr',
        glCode: debitAccount.code,
        glName: debitAccount.name,
        amount,
      },
      {
        type: 'Cr',
        glCode: creditAccount.code,
        glName: creditAccount.name,
        amount,
      },
    ],
    explanation: [
      isRevenue
        ? `Detected incoming cash language and mapped Bank to GL ${debitAccount.code} ${debitAccount.name} with Revenue at GL ${creditAccount.code} ${creditAccount.name}.`
        : `Detected "${keyword}" and mapped to GL ${debitAccount.code} ${debitAccount.name}.`,
      isRevenue
        ? 'Revenue transactions debit Bank and credit Revenue.'
        : 'Expense transactions debit Expense accounts and credit Bank.',
    ],
  }
}

function buildFallbackEntry(transactionText) {
  const clauses = splitTransactions(transactionText)
  const parsedTransactions = clauses
    .map((clause) => buildClauseEntry(clause))
    .filter(Boolean)

  if (parsedTransactions.length === 0) {
    const keyword = detectKeyword(transactionText) || 'legal'
    const amount = extractAmount(transactionText)
    const debitAccount = GL_MAP[keyword] || GL_MAP.legal

    parsedTransactions.push({
      input: transactionText,
      narration: 'Being transaction recorded through bank.',
      entries: [
        {
          type: 'Dr',
          glCode: debitAccount.code,
          glName: debitAccount.name,
          amount,
        },
        {
          type: 'Cr',
          glCode: GL_MAP.bank.code,
          glName: GL_MAP.bank.name,
          amount,
        },
      ],
      explanation: [
        `No clear transaction split detected, defaulted to "${keyword}" mapping.`,
      ],
    })
  }

  const allEntries = parsedTransactions.flatMap((item) => item.entries)
  const combinedExplanation = [
    `Parsed ${parsedTransactions.length} transaction${parsedTransactions.length > 1 ? 's' : ''} from input text.`,
    ...parsedTransactions.map(
      (item, index) =>
        `Transaction ${index + 1}: ${item.entries[0].glCode} ${item.entries[0].glName} matched from text fragment.`,
    ),
  ]

  return {
    transactions: parsedTransactions,
    entries: allEntries,
    explanation: combinedExplanation,
    confidence: parsedTransactions.length > 1 ? 0.75 : 0.65,
    source: 'fallback',
  }
}

module.exports = {
  buildFallbackEntry,
  detectKeyword,
  extractAmount,
  splitTransactions,
}
