export function InputBox({ value, onChange, placeholder, isLoading }) {
  return (
    <div className="rounded-2xl border border-edge bg-panel/85 p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">Transaction Input</h2>
        <span className="font-mono text-xs text-muted">Unstructured Text</span>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className="h-44 w-full resize-y rounded-xl border border-edge bg-slate-950/70 p-4 text-sm text-ink outline-none transition focus:border-signal focus:ring-2 focus:ring-signal/30 disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  )
}
