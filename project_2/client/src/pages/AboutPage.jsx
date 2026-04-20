const flowSteps = [
  {
    title: '1. Capture Input',
    body: 'The frontend accepts raw financial narration such as rent, salary, legal settlements, or mixed accounting paragraphs.',
  },
  {
    title: '2. Retrieve Accounting Context',
    body: 'The backend loads matching rules from a lightweight JSON knowledge base. This is a lightweight RAG layer that injects domain rules before generation.',
  },
  {
    title: '3. Generate With LLM',
    body: 'OpenAI is called with GL mappings and retrieved accounting rules. The application is configured for LLM-only output and rejects invalid model responses instead of generating fallback entries.',
  },
  {
    title: '4. Present Journal Output',
    body: 'The UI renders transaction-wise debit and credit lines, narration, confidence, explanation, and total debit versus total credit.',
  },
]

const pillars = [
  {
    title: 'Multi-Transaction Parsing',
    text: 'Long paragraphs are split into separate accounting fragments so rent, salary, legal, revenue, and utilities can each become their own journal block.',
  },
  {
    title: 'GL Code Mapping',
    text: 'The system maps known accounting keywords to GL codes like 6200 for Rent Expense, 6300 for Salary Expense, and 6100 for Legal Expense.',
  },
  {
    title: 'Double-Entry Control',
    text: 'Each transaction is validated into a debit and a credit line with matching amounts, and the UI totals confirm whether the complete response is balanced.',
  },
  {
    title: 'Explainability',
    text: 'Every response includes plain-language explanations and accounting narration so the result feels closer to enterprise finance software than a raw AI answer.',
  },
]

const architecture = [
  'React + Vite frontend captures user text, calls the API, and renders journal blocks.',
  'Express backend exposes POST /generate-entry and orchestrates the accounting pipeline.',
  'Knowledge base retrieval adds accounting rules into the prompt as lightweight RAG context.',
  'OpenAI generates structured JSON, and the backend validates that output before the UI renders it.',
]

const glMappings = [
  {
    keyword: 'rent',
    glCode: '6200',
    account: 'Rent Expense',
    rule: 'Rent and lease payments are treated as operating expenses and are typically credited against Bank.',
  },
  {
    keyword: 'salary',
    glCode: '6300',
    account: 'Salary Expense',
    rule: 'Salary, payroll, and wage payouts are classified as employee expense and credited against Bank.',
  },
  {
    keyword: 'legal',
    glCode: '6100',
    account: 'Legal Expense',
    rule: 'Legal settlements, lawyer fees, and counsel charges are mapped to Legal Expense.',
  },
  {
    keyword: 'utilities',
    glCode: '6500',
    account: 'Utilities Expense',
    rule: 'Electricity, water, internet, and utility bills are posted to Utilities Expense.',
  },
  {
    keyword: 'revenue',
    glCode: '4000',
    account: 'Revenue',
    rule: 'Client receipts and earned income credit Revenue while debiting Bank.',
  },
  {
    keyword: 'bank',
    glCode: '1000',
    account: 'Bank',
    rule: 'Bank is the default settlement account for cash outflow and inflow in the current app design.',
  },
]

const accountingRules = [
  'Each transaction must produce a balanced double-entry result: one debit line and one credit line with equal amount.',
  'Expense transactions debit the mapped expense account and credit Bank.',
  'Revenue transactions debit Bank and credit Revenue.',
  'The parser tries to split a paragraph into multiple transaction fragments using separators such as commas, periods, semicolons, and the word “and”.',
  'The response includes narration and explanation so the accounting decision is inspectable by a reviewer.',
]

const constraints = [
  'The current implementation is optimized for simple two-line journal entries, not complex multi-leg entries involving tax, accruals, or multiple offsets.',
  'GL coverage is limited to the configured mapping set: Rent, Salary, Legal, Utilities, Revenue, Bank, and Cash-like bank settlement behavior.',
  'Because the app is running in LLM-only mode, invalid or unavailable model responses will return an API error instead of a fallback journal entry.',
  'The lightweight RAG layer uses JSON rule retrieval, not embeddings or a vector database.',
  'If the input is ambiguous or missing amount information, the output may require manual review even when the entry remains balanced.',
]

const ragRules = [
  'The backend reads accounting rules from a local knowledge base file.',
  'Only the rules relevant to the current input are injected into the LLM prompt.',
  'The prompt also includes the GL mapping table and strict JSON output requirements.',
  'If the LLM fails or returns invalid JSON, the request fails explicitly and must be retried or corrected.',
]

const promptRules = [
  'If money is received from customer, invoice, NEFT credit, bank credit, receipt, or payment collection, the system should Debit Bank and Credit Revenue.',
  'If money is paid for rent, salary, legal, or utilities, the system should Debit the mapped expense account and Credit Bank.',
  'If a paragraph contains multiple transactions, each one should be split and converted into its own balanced journal block.',
  'The model is forced to return strict JSON only so the frontend can validate and render results safely.',
]

const promptPreview = `You are a professional accounting assistant. Convert input text into strict double-entry journal entries.

Rules:
1. Return only valid JSON.
2. If money is received from customer, invoice, NEFT credit, bank credit, receipt, or payment collection -> Debit Bank and Credit Revenue.
3. If money is paid for rent, salary, legal, or utilities -> Debit Expense and Credit Bank.
4. Split multi-transaction paragraphs and process each separately.
5. Include narration, explanation, and confidence.
`

export function AboutPage() {
  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-signal">
            About This Application
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
            What the application does
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            This application converts unstructured financial text into structured,
            balanced journal entries. A user can enter one sentence or a full
            accounting paragraph, and the system identifies the transaction types,
            assigns GL codes, builds debit and credit lines, adds narration, and
            explains why the accounts were chosen.
          </p>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            The goal is to make AI-generated accounting output trustworthy enough
            for demos, internal tooling, and explainable finance workflows. The
            app is intentionally designed so it can still produce output when the
            model is unavailable by using deterministic business rules.
          </p>
        </article>

        <aside className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Architecture Snapshot</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
            {architecture.map((item) => (
              <li key={item} className="rounded-xl border border-edge/70 bg-slate-950/35 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
        <h3 className="text-lg font-semibold text-ink">How it works step by step</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {flowSteps.map((step) => (
            <div key={step.title} className="rounded-xl border border-edge/70 bg-slate-950/35 p-4">
              <h4 className="text-sm font-semibold text-ink">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Why the output is reliable</h3>
          <div className="mt-5 space-y-4">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-xl border border-edge/70 bg-slate-950/35 p-4">
                <h4 className="text-sm font-semibold text-ink">{pillar.title}</h4>
                <p className="mt-2 text-sm leading-6 text-muted">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Example processing flow</h3>
          <div className="mt-4 rounded-xl border border-edge/70 bg-slate-950/50 p-4 font-mono text-xs leading-7 text-muted">
            User Input
            <br />
            ↓
            <br />
            Paragraph Splitter
            <br />
            ↓
            <br />
            Knowledge Retrieval From JSON Rules
            <br />
            ↓
            <br />
            OpenAI Prompt With GL Map + RAG Context
            <br />
            ↓
            <br />
            JSON Response Validation
            <br />
            ↓
            <br />
            Transaction Blocks + Narration + Totals
          </div>
          <div className="mt-4 rounded-xl border border-edge/70 bg-slate-950/35 p-4 text-sm leading-6 text-muted">
            The About page exists so a reviewer or manager can understand both the
            business value and the technical path: the app is not just calling an
            LLM blindly, it uses accounting rules, validates structure, and keeps
            debit-credit balance as a control point.
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
        <h3 className="text-lg font-semibold text-ink">GL code mapping used by the application</h3>
        <div className="mt-5 overflow-hidden rounded-xl border border-edge/70">
          <div className="grid grid-cols-[0.9fr_0.7fr_1fr_2fr] bg-slate-950/65 px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-signal">
            <span>Keyword</span>
            <span>GL Code</span>
            <span>Account</span>
            <span>Rule</span>
          </div>
          {glMappings.map((item) => (
            <div
              key={item.keyword}
              className="grid grid-cols-[0.9fr_0.7fr_1fr_2fr] gap-3 border-t border-edge/70 bg-slate-950/35 px-4 py-4 text-sm text-muted"
            >
              <span className="font-mono text-ink">{item.keyword}</span>
              <span className="font-mono text-ink">{item.glCode}</span>
              <span className="text-ink">{item.account}</span>
              <span>{item.rule}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Accounting rules and controls</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
            {accountingRules.map((rule) => (
              <li key={rule} className="rounded-xl border border-edge/70 bg-slate-950/35 px-4 py-3">
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Lightweight RAG rules</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
            {ragRules.map((rule) => (
              <li key={rule} className="rounded-xl border border-edge/70 bg-slate-950/35 px-4 py-3">
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Prompt rules sent to the model</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
            {promptRules.map((rule) => (
              <li key={rule} className="rounded-xl border border-edge/70 bg-slate-950/35 px-4 py-3">
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-ink">Prompt preview</h3>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-edge/70 bg-slate-950/50 p-4 font-mono text-xs leading-6 text-muted whitespace-pre-wrap">
            {promptPreview}
          </pre>
        </div>
      </section>

      <section className="rounded-2xl border border-edge bg-panel/85 p-6 shadow-card">
        <h3 className="text-lg font-semibold text-ink">Current constraints</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {constraints.map((constraint) => (
            <div key={constraint} className="rounded-xl border border-edge/70 bg-slate-950/35 p-4 text-sm leading-6 text-muted">
              {constraint}
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}
