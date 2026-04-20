import { NavLink, Route, Routes } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-10">
      <header className="rounded-2xl border border-edge bg-panel/75 p-6 shadow-card backdrop-blur">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-signal">
              AI Finance Assistant
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              AI Journal Entry Generator
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Convert unstructured financial text into double-entry journal entries
              with GL codes, narration, and explainable AI reasoning.
            </p>
          </div>

          <nav className="flex items-center gap-2 self-start rounded-xl border border-edge/80 bg-slate-950/40 p-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-signal text-slate-950' : 'text-muted hover:text-ink'}`
              }
            >
              Generator
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-signal text-slate-950' : 'text-muted hover:text-ink'}`
              }
            >
              About
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <footer className="pb-2 font-mono text-xs text-muted">
        Built for finance teams • Double-entry • Lightweight RAG • AI-powered GL mapping
      </footer>
    </main>
  )
}

export default App
