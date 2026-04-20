export function Loader() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="space-y-4 w-full">
        <div className="h-4 bg-gradient-to-r from-signal via-slate-700 to-transparent rounded-full animate-pulse" />
        <div className="h-4 bg-gradient-to-r from-money via-slate-700 to-transparent rounded-full animate-pulse animation-delay-100" />
        <div className="h-4 bg-gradient-to-r from-signal/50 via-slate-700 to-transparent rounded-full animate-pulse animation-delay-200" />
      </div>
    </div>
  )
}
