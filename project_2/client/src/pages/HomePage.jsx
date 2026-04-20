import { useMemo, useState } from 'react'
import { generateJournalEntry } from '../api/journalApi'
import { InputBox } from '../components/InputBox'
import { OutputCard } from '../components/OutputCard'
import { SampleInputButtons } from '../components/SampleInputButtons'

export function HomePage() {
  const [transactionText, setTransactionText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const canGenerate = useMemo(
    () => transactionText.trim().length > 0 && !isLoading,
    [transactionText, isLoading],
  )

  async function handleGenerate() {
    if (!transactionText.trim()) {
      setError('Please enter a transaction description first.')
      return
    }

    try {
      setError('')
      setIsLoading(true)
      const data = await generateJournalEntry(transactionText)
      setResult(data)
    } catch (requestError) {
      setResult(null)
      setError(requestError.message || 'Failed to generate entry.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <InputBox
          value={transactionText}
          onChange={setTransactionText}
          placeholder="Example: Paid office rent ₹20,000 via bank transfer"
          isLoading={isLoading}
        />

        <div className="mt-4">
          <SampleInputButtons onSelectSample={setTransactionText} />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="inline-flex items-center rounded-xl bg-signal px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 active:scale-95"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-r-transparent" />
                Generating...
              </span>
            ) : (
              'Generate Entry'
            )}
          </button>
          {error && <p className="text-sm font-medium text-rose-400">{error}</p>}
        </div>
      </div>

      <OutputCard result={result} isLoading={isLoading} />
    </section>
  )
}
