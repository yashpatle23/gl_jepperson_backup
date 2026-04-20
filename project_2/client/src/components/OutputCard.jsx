import { Loader } from './Loader'

function currency(value) {
  const numberValue = Number(value || 0)
  return numberValue.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  })
}

function JournalLine({ line }) {
  return (
    <div className="grid grid-cols-[56px_1fr_auto] items-start gap-3 rounded-lg border border-edge/80 bg-slate-950/45 px-3 py-2.5">
      <span className="font-mono text-sm font-semibold text-signal">{line.type}</span>
      <span className="text-sm text-ink">
        {line.glCode} – {line.glName}
      </span>
      <span className="font-mono text-sm font-medium text-money">
        ₹{currency(line.amount)}
      </span>
    </div>
  )
}

function computeTotals(result) {
  const lines = Array.isArray(result.entries) ? result.entries : []

  return lines.reduce(
    (acc, line) => {
      if (line.type === 'Dr') {
        acc.debit += Number(line.amount || 0)
      }

      if (line.type === 'Cr') {
        acc.credit += Number(line.amount || 0)
      }

      return acc
    },
    { debit: 0, credit: 0 },
  )
}

function TransactionBlock({ transaction, index }) {
  return (
    <div className="rounded-xl border border-edge/80 bg-slate-950/45 p-3">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
        Transaction {index + 1}
      </p>
      {transaction.input && (
        <p className="mb-3 text-xs text-muted/90">{transaction.input}</p>
      )}
      <div className="space-y-2">
        {transaction.entries?.map((entry, idx) => (
          <JournalLine key={`${entry.type}-${entry.glCode}-${idx}`} line={entry} />
        ))}
      </div>
      {transaction.narration && (
        <p className="mt-3 rounded-md bg-slate-900/65 px-3 py-2 text-xs italic text-muted">
          ({transaction.narration})
        </p>
      )}
    </div>
  )
}

export function OutputCard({ result, isLoading }) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-edge bg-panel/85 p-5 shadow-card">
        <h2 className="mb-4 text-lg font-semibold text-ink">Generated Entry</h2>
        <Loader />
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-2xl border border-edge bg-panel/85 p-5 shadow-card">
        <h2 className="mb-4 text-lg font-semibold text-ink">Generated Entry</h2>
        <div className="rounded-xl border border-dashed border-edge/80 bg-slate-950/30 p-6 text-center">
          <p className="text-sm text-muted">
            Enter transaction text and click "Generate" to see journal entries here.
          </p>
        </div>
      </div>
    )
  }

  const totals = computeTotals(result)
  const balanced = totals.debit === totals.credit

  return (
    <div className="rounded-2xl border border-edge bg-panel/85 p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">Generated Entry</h2>
        {result.confidence && (
          <span className="font-mono text-xs bg-signal/20 text-signal px-2.5 py-1 rounded">
            {Math.round(result.confidence * 100)}% confident
          </span>
        )}
      </div>

      <div className="space-y-4">
        {Array.isArray(result.transactions) && result.transactions.length > 0 ? (
          <div className="space-y-3">
            {result.transactions.map((transaction, index) => (
              <TransactionBlock
                key={`txn-${index}`}
                transaction={transaction}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {result.entries?.map((entry, idx) => (
              <JournalLine key={`${entry.type}-${entry.glCode}-${idx}`} line={entry} />
            ))}
          </div>
        )}

        {/* Explanation */}
        {result.explanation?.length > 0 && (
          <div className="rounded-xl border border-edge/80 bg-slate-950/50 p-4">
            <h3 className="mb-2 text-sm font-semibold text-ink">Why these GLs?</h3>
            <ul className="space-y-1.5 text-sm text-muted list-disc list-inside">
              {result.explanation.map((item, idx) => (
                <li key={`${item}-${idx}`}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Source */}
        {result.source && (
          <p className="font-mono text-xs text-muted/60 pt-2 border-t border-edge/50">
            Generated via {String(result.source).toUpperCase()} LLM
          </p>
        )}

        <div className="rounded-xl border border-edge/80 bg-slate-950/50 p-4">
          <h3 className="mb-2 text-sm font-semibold text-ink">Totals</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <p className="font-mono text-ink">Total Debit: ₹{currency(totals.debit)}</p>
            <p className="font-mono text-ink">Total Credit: ₹{currency(totals.credit)}</p>
          </div>
          <p
            className={`mt-2 text-xs font-mono ${balanced ? 'text-money' : 'text-rose-400'}`}
          >
            {balanced ? 'Balanced entry set' : 'Unbalanced entry set'}
          </p>
        </div>
      </div>
    </div>
  )
}
