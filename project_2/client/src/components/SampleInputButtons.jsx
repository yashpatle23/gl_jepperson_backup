import { useEffect, useState } from 'react'

export function SampleInputButtons({ onSelectSample }) {
  const [samples, setSamples] = useState([])

  useEffect(() => {
    const loadSamples = async () => {
      try {
        const response = await fetch('/sample_transactions.json')
        const data = await response.json()
        setSamples(data.slice(0, 3))
      } catch (error) {
        console.error('Failed to load samples:', error)
      }
    }

    loadSamples()
  }, [])

  if (samples.length === 0) return null

  return (
    <div>
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        Quick Examples
      </p>
      <div className="flex flex-col gap-2">
        {samples.map((sample) => (
          <button
            key={sample.text}
            onClick={() => onSelectSample(sample.text)}
            className="rounded-lg border border-edge bg-slate-900/60 px-3 py-2.5 text-left text-xs text-ink transition hover:border-signal/70 hover:bg-slate-800/60 hover:text-signal active:bg-slate-700/60"
          >
            <div className="font-mono text-signal/80">{sample.category}</div>
            <div className="text-ink">{sample.text}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
