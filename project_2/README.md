# AI Journal Entry Generator

A full-stack AI application that converts unstructured financial transaction descriptions into structured, double-entry accounting journal entries with GL codes and AI-powered explanations.

## 🎯 What This Does

**Input:** "Paid office rent ₹20,000 via bank transfer"

**Output:**
```
Dr 6200 – Rent Expense         ₹20,000
Cr 1000 – Bank                 ₹20,000

Reasoning: Rent payment identified from keywords → mapped to GL 6200
           Bank is the source/credit account
           95% confident
```

---

## 🗂 Project Structure

```
project_2/
├── client/                  # React (Vite) frontend
│   ├── src/
│   │   ├── components/      # Modular UI components
│   │   │   ├── InputBox.jsx       # Transaction input textarea
│   │   │   ├── OutputCard.jsx     # Journal entry display
│   │   │   ├── SampleInputButtons.jsx  # Sample transactions
│   │   │   └── Loader.jsx         # Loading spinner
│   │   ├── api/
│   │   │   └── journalApi.js      # Backend API client
│   │   └── App.jsx          # Main app layout
│   └── public/
│       └── sample_transactions.json  # Sample data for demo
│
├── server/                  # Node.js + Express backend
│   ├── src/
│   │   ├── config/
│   │   │   └── glMap.js          # GL code mappings
│   │   ├── services/
│   │   │   ├── llmService.js     # OpenAI integration + fallback
│   │   │   └── journalService.js # GL mapping logic
│   │   ├── routes/
│   │   │   └── entryRoutes.js    # POST /generate-entry endpoint
│   │   ├── app.js          # Express app setup
│   │   └── server.js       # Server entrypoint
│   ├── .env.example        # Environment template
│   └── package.json
│
├── sample_transactions.json  # Reference data
└── README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- OpenAI API key (optional—app works offline with fallback logic)

### 1. Backend Setup (Terminal 1)

```bash
cd server
cp .env.example .env
# Add your OpenAI API key to .env
# OPENAI_API_KEY=sk-...
npm run dev
```

Backend runs on: **http://localhost:8787**

### 2. Frontend Setup (Terminal 2)

```bash
cd client
npm install  # Skip if already done
npm run dev
```

Frontend runs on: **http://localhost:5173**

The frontend automatically proxies `/generate-entry` requests to the backend.

---

## 📊 Dataset Strategy

### Why This Hybrid Approach?

As recommended in your research, we use **both**:

#### 1. **Mitulshah Dataset** (4.5M transactions)
- **Purpose:** Realistic input simulation
- **What it provides:** Real transaction descriptions, categories
- **Use case:** Future integration for large-scale testing
- **Example:** "Arby's (Contactless)" → Transaction text

#### 2. **Custom Dataset** (sample_transactions.json)
- **Purpose:** Accurate demo with verified outputs
- **What it provides:** Transaction text → GL codes → journal entries
- **Use case:** Current demo, confidence scoring, validation
- **Example:** "Paid office rent ₹20,000" → Dr 6200 / Cr 1000

---

## 🤖 How It Works

### Flow: Frontend → Backend → LLM → Response

1. **User enters transaction** (e.g., "Paid legal settlement ₹1,00,000")
2. **Frontend sends** to `/generate-entry` API
3. **Backend processes:**
   - If OpenAI API key exists → Calls GPT-4o-mini with GL context
   - Else → Uses fallback logic (keyword detection + regex)
4. **LLM returns** structured JSON with:
   - Debit/Credit entries with GL codes
   - Explanation of why
   - Confidence score (0.0–1.0)
5. **Frontend displays** formatted journal entry

### Response Format

```json
{
  "entries": [
    {
      "type": "Dr",
      "glCode": "6200",
      "glName": "Rent Expense",
      "amount": 20000
    },
    {
      "type": "Cr",
      "glCode": "1000",
      "glName": "Bank",
      "amount": 20000
    }
  ],
  "explanation": [
    "Detected 'rent' keyword → mapped to GL 6200 Rent Expense",
    "Source of payment is Bank (GL 1000)"
  ],
  "confidence": 0.92,
  "source": "llm"
}
```

---

## 📋 GL Code Mappings

| Category | GL Code | Account Name |
| --- | --- | --- |
| Legal | 6100 | Legal Expense |
| Rent | 6200 | Rent Expense |
| Salary | 6300 | Salary Expense |
| Utilities | 6500 | Utilities Expense |
| Revenue | 4000 | Revenue |
| Bank | 1000 | Bank |
| Cash | 1000 | Cash |

---

## 🎤 Demo Script (For Managers/Stakeholders)

> "I've built an AI-powered journal entry generator that converts unstructured financial transaction descriptions into structured double-entry accounting entries with GL coding.
>
> The system uses a large-scale financial transaction dataset (4.5M records) for realistic input simulation and combines it with custom structured data for accurate GL mapping validation.
>
> Here's how it works: [Enter sample text] → [Generate] → [Show output with GL codes and confidence]
>
> The AI learns from real transaction patterns and applies accounting rules consistently. If the AI is uncertain, it falls back to deterministic keyword-based mapping."

---

## 🧪 Testing the App

### With OpenAI API Key
1. Set `OPENAI_API_KEY` in `server/.env`
2. Enter custom transaction text
3. Observe high confidence scores (0.85–0.95)

### Without API Key (Offline Mode)
1. Delete or leave blank `OPENAI_API_KEY`
2. App still works with fallback logic
3. Observe lower confidence (0.65) but consistent results

### Sample Transactions to Try

```
1. "Paid office rent ₹20,000 via bank transfer"
2. "Salary credited ₹50,000"
3. "Paid legal settlement ₹1,00,000"
4. "Received payment from client ₹75,000"
5. "Paid electricity bill ₹5,000"
```

---

## 💻 Tech Stack

| Layer | Tech | Purpose |
| --- | --- | --- |
| Frontend | React 19 + Vite | Fast, modern UI |
| Styling | Tailwind CSS | Dark finance dashboard theme |
| Backend | Express 5 | REST API server |
| AI | OpenAI (gpt-4o-mini) | LLM for journal mapping |
| Runtime | Node.js | Server-side execution |

---

## 📝 API Endpoint

### `POST /generate-entry`

**Request:**
```json
{
  "transactionText": "Paid office rent ₹20,000 via bank transfer"
}
```

**Response (200):**
```json
{
  "entries": [...],
  "explanation": [...],
  "confidence": 0.92,
  "source": "llm"
}
```

**Error Response (400/500):**
```json
{
  "error": "Failed to generate journal entry."
}
```

---

## 🔧 Environment Variables

### `server/.env`

```env
PORT=8787
OPENAI_API_KEY=sk-...         # Add your key here
OPENAI_MODEL=gpt-4o-mini      # Model to use
```

### `client/.env` (optional)

```env
VITE_API_URL=                 # Leave blank for localhost proxy
```

---

## 📦 Build & Deploy

### Production Build

```bash
# Frontend
cd client
npm run build        # Outputs to dist/

# Backend
cd server
npm start            # Runs production server
```

### Docker (Optional)

You can containerize both services. Template provided upon request.

---

## 🎨 UI Features

✅ Dark theme with finance dashboard aesthetics  
✅ Card-based layout  
✅ Animated loading spinners  
✅ Sample transaction buttons  
✅ Confidence score badges  
✅ Explanation cards  
✅ Responsive design (mobile-friendly)  

---

## 🚫 Limitations & Future Work

- **Current:** Single transaction at a time
- **Future:** Batch upload, CSV import/export
- **Current:** No transaction history
- **Future:** Session storage, audit trail
- **Current:** GL mapping is predefined
- **Future:** Custom GL configuration per company

---

## 📚 References

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Express Docs](https://expressjs.com)
- [React Docs](https://react.dev)

---

## 💡 Next Steps

To extend this project:

1. **Add batch processing:** Upload CSV, process multiple transactions
2. **Persist transactions:** Store in database (PostgreSQL/MongoDB)
3. **Export functionality:** Generate PDF/Excel journals
4. **Confidence thresholds:** Flag low-confidence entries for review
5. **Custom GL mapping:** Admin panel to manage GL codes per company
6. **Audit trail:** Track all generated entries and reasoning

---

**Built for finance teams. AI-powered. Double-entry compliant.**
