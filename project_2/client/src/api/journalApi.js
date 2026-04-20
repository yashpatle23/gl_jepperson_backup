const API_URL = import.meta.env.VITE_API_URL || ''

export async function generateJournalEntry(transactionText) {
  const response = await fetch(`${API_URL}/generate-entry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ transactionText }),
  })

  const rawText = await response.text()
  let data = {}

  try {
    data = rawText ? JSON.parse(rawText) : {}
  } catch {
    data = { error: rawText || 'Invalid server response.' }
  }

  if (!response.ok) {
    const message = [data.error, data.details].filter(Boolean).join(' ')
    throw new Error(message || `Unable to generate journal entry (HTTP ${response.status}).`)
  }

  return data
}
