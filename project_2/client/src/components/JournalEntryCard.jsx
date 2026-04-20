function currency(value) {
  const numberValue = Number(value || 0)
  return numberValue.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })
}

function JournalLine({ line }) {
  return (
    <div className="grid grid-cols-[56px_1fr_auto] items-start gap-3 rounded-lg border border-edge/80 bg-slate-950/45 px-3 py-2">
      <span className="font-mono text-sm text-signal">{line.type}</span>
      <span className="text-sm text-ink">
        {line.glCode} - {line.glName}
      </span>
      <span className="font-mono text-sm text-money">{currency(line.amount)}</span>
    </div>
  )
}

export function JournalEntryCard({ result, isLoading }) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-edge/70 bg-slate-950/45 p-4 text-sm text-muted">
        Creating accounting entry...
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-edge/80 bg-slate-950/30 p-4 text-sm text-muted">
        Generated journal lines will appear here in Dr/Cr format.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {result.entries.map((entry, index) => (
          <JournalLine key={`${entry.type}-${entry.glCode}-${index}`} line={entry} />
        ))}
      </div>

      {result.explanation?.length > 0 && (
        <div className="rounded-xl border border-edge/80 bg-slate-950/50 p-4">
          <h3 className="mb-2 text-sm font-semibold text-ink">Why these GLs?</h3>
          <ul className="space-y-1.5 text-sm text-muted">
            {result.explanation.map((item, index) => (
              <li key={`${item}-${index}`}>- {item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
