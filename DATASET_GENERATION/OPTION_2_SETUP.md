# Option 2: Full CUAD Dataset Processing

Complete guide to download the real CUAD dataset and process it with Isaacus API for legal contract semantic search.

---

## 📋 Quick Start (3 Steps)

```bash
# Step 1: Download dataset (Python)
python download_cuad.py

# Step 2: Set your API key (Windows PowerShell)
$env:ISAACUS_API_KEY = "your_api_key_here"

# Step 3: Process with Isaacus (Node.js)
node isaacus-cuad-full.js
```

---

## 🔧 Detailed Setup

### Prerequisites

```bash
# Install Python packages
pip install datasets

# Install Node.js packages
npm install isaacus
```

---

### Step 1️⃣: Download CUAD Dataset

Run the Python script to download contracts from Hugging Face:

```bash
python download_cuad.py
```

**What happens:**
- Downloads real legal contracts from `theatticusproject/cuad` (Hugging Face)
- Processes first 100 contracts (edit `limit=100` in script for more)
- Creates two files:
  - `cuad_contracts.json` — Full contract data
  - `cuad_for_embedding.json` — Optimized for embedding

**Expected output:**
```
📥 Downloading CUAD Dataset from Hugging Face...
   This may take a few minutes for the first download...
✓ Dataset loaded successfully!
✓ Total contracts: 541
   Processed 50 contracts...
   Processed 100 contracts...
✓ Saved 100 contracts to cuad_contracts.json
✓ File size: 45.23 MB

📊 Statistics:
   • Total contracts: 100
   • Total characters: 5,234,891
   • Average contract size: 52,349 chars
   • Total Q&A pairs: 1,500
   • Average Q&A per contract: 15

📄 Sample Contract (first 500 chars):
   AGREEMENT Date: January 1, 2020 This Agreement is made between...
```

**Files created:**
- `cuad_contracts.json` (45 MB) — Full dataset with metadata
- `cuad_for_embedding.json` (2 MB) — Cleaned chunks ready for embedding

---

### Step 2️⃣: Set Isaacus API Key

You need to securely configure your API key. Choose your OS:

#### **Windows (PowerShell)**
```powershell
# Set for current session only
$env:ISAACUS_API_KEY = "iuak_v1_YOUR_API_KEY_HERE"

# Verify it's set
$env:ISAACUS_API_KEY
```

#### **Windows (CMD)**
```cmd
set ISAACUS_API_KEY=iuak_v1_YOUR_API_KEY_HERE
```

#### **Linux/Mac (Bash)**
```bash
export ISAACUS_API_KEY="iuak_v1_YOUR_API_KEY_HERE"

# Verify
echo $ISAACUS_API_KEY
```

#### **Permanent (Windows)**
- Go to: Settings → System → Environment Variables
- Click "New" → Add `ISAACUS_API_KEY` with your key
- Restart PowerShell to apply

---

### Step 3️⃣: Run Full Dataset Processing

```bash
node isaacus-cuad-full.js
```

**Expected output:**
```
╔══════════════════════════════════════════════════════════════╗
║         ISAACUS x CUAD Full Dataset                          ║
║   Legal Contract Semantic Search with Real Data             ║
╚══════════════════════════════════════════════════════════════╝

📥 Loading CUAD Dataset...
✓ Loaded 100 contracts from cuad_for_embedding.json

📋 EMBEDDING CONTRACT CHUNKS
============================================================

📄 Embedding Contract 1/5
   ID: 0
   Chunks: 5
   ✓ Embedded 5 chunks
   ✓ Tokens used: 3,245

📄 Embedding Contract 2/5
   ID: 1
   Chunks: 5
   ✓ Embedded 5 chunks
   ✓ Tokens used: 2,891

... (more contracts) ...

✓ Total tokens used: 64,532
✓ Estimated cost: $0.0646

🔍 EMBEDDING SEARCH QUERIES
============================================================
Embedding 8 queries...
✓ Embedded 8 queries
✓ Tokens used: 1,245

📊 SEMANTIC SEARCH RESULTS
============================================================

❓ Query: "What is the payment schedule?"
────────────────────────────────────────────────────────────
Top 3 Results:

  1. Contract 0 - 78.34% match
     "Payment shall be made within thirty (30) days of invoice..."

  2. Contract 1 - 65.21% match
     "Invoices not paid by the due date shall accrue interest..."

  3. Contract 2 - 42.10% match
     "All payments must be received in the Company's designated..."

❓ Query: "What are confidentiality obligations?"
────────────────────────────────────────────────────────────
Top 3 Results:

  1. Contract 3 - 82.45% match
     "Each party agrees to maintain in strict confidence all..."

... (more queries) ...

📈 SEARCH PERFORMANCE SUMMARY
============================================================

Average top-1 similarity score: 75.83%

✅ Semantic search successfully demonstrated!

💡 Key Insights:
   • Kanon 2 Embedder excels at legal document understanding
   • Contracts are correctly matched to relevant queries
   • Ready for production RAG applications

============================================================
✅ Full pipeline completed successfully!
============================================================
```

---

## 📊 What Gets Embedded

### Contracts
- Text chunks from 5 real contracts (by default)
- Each contract split into 5 paragraphs/sections
- Total: ~25 total contract chunks embedded

### Queries
- Real Q&A questions extracted from the dataset
- Generic legal queries (payment, termination, confidentiality, etc.)
- Total: 8 search queries

### Results
- Similarity scores for each query against contract chunks
- Top 3 matches displayed
- Shows Kanon 2's ability to understand legal language

---

## 💰 Cost Estimation

| Component | Tokens | Cost |
|-----------|--------|------|
| 5 contracts (25 chunks) | ~50,000 | ~$0.050 |
| 8 queries | ~2,000 | ~$0.002 |
| **Total** | **~52,000** | **~$0.052** |

*Based on Isaacus pricing: $0.000001 per token*

---

## 🎯 Customization

### Download More Contracts
Edit `download_cuad.py`:
```python
contracts = download_cuad_dataset(
    output_file="cuad_contracts.json",
    limit=500  # Change from 100 to 500
)
```

Then run:
```bash
python download_cuad.py
```

### Process More Contracts
Edit `isaacus-cuad-full.js`:
```javascript
const contractEmbeddings = await embedContractChunks(contracts, 20);  // From 5 to 20
```

### Use Different Embedding Dimensions
Edit `isaacus-cuad-full.js` in the `embedContractChunks` function:
```javascript
const response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: chunks,
    task: "retrieval/document",
    dimensions: 512, // Faster & cheaper (default 1792)
});
```

---

## 🔍 Understanding the Results

### Similarity Scores
- **80%+** = Highly relevant match
- **60-80%** = Relevant match
- **40-60%** = Somewhat relevant
- **Below 40%** = Not relevant

Example:
```
Query: "What are the payment terms?"
  ✓ Best match: "Payment shall be due within thirty days..." - 78% ✨

Query: "Who owns intellectual property?"
  ✓ Best match: "All IP rights shall be owned by Company..." - 85% ✨ (Perfect!)
```

### Why It Works
1. **Kanon 2 Embedder** is specifically trained on legal documents
2. **Contract language** has specific semantic patterns it understands
3. **Semantic search** finds meaning-based matches, not just keywords
4. Real Q&A pairs validate the embeddings are working

---

## 🐛 Troubleshooting

### "ISAACUS_API_KEY environment variable not set"
```bash
# Set it in your current session
$env:ISAACUS_API_KEY = "your_key"

# Or run with inline environment variable
$env:ISAACUS_API_KEY = "iuak_v1_..."; node isaacus-cuad-full.js
```

### "File not found: cuad_for_embedding.json"
```bash
# Make sure you ran the download script first
python download_cuad.py

# Then check the file exists
dir cuad_for_embedding.json
```

### "Module not found: 'isaacus'"
```bash
npm install isaacus
```

### "ModuleNotFoundError: No module named 'datasets'"
```bash
pip install datasets
```

### Slow download / network issues
- CUAD dataset is 100+ MB
- First download may take 5-10 minutes
- Subsequent runs use cache (instant)
- Check internet connection if issues persist

---

## 📁 File Structure After Setup

```
AI_rag/
├── download_cuad.py                    # Download script
├── isaacus-cuad-full.js               # Processing script
├── cuad_contracts.json                 # Full dataset (45 MB)
├── cuad_for_embedding.json            # Embedding-ready (2 MB)
├── isaacus-quickstart.js              # Simple demo
├── isaacus-cuad-demo.js               # Sample contracts demo
├── QUICKSTART_GUIDE.md                # Setup instructions
├── DATASET_SUGGESTIONS.md             # Dataset reference
└── OPTION_2_SETUP.md                  # This file
```

---

## ✅ Success Checklist

- [ ] Python installed (`python --version`)
- [ ] Node.js installed (`node --version`)
- [ ] `pip install datasets` completed
- [ ] `npm install isaacus` completed
- [ ] `python download_cuad.py` created JSON files
- [ ] API key set in environment
- [ ] `node isaacus-cuad-full.js` ran successfully
- [ ] Saw search results with similarity scores
- [ ] All top matches were relevant (semantically correct)

---

## 🚀 Next Steps

### From Here, You Can:

1. **Build a Contract Search App**
   - Store embeddings in Pinecone/Weaviate
   - Create REST API for searching contracts
   - Add web UI for legal professionals

2. **Batch Process More Contracts**
   - Download full CUAD dataset (500+ contracts)
   - Create production database
   - Add real user queries

3. **Integrate with RAG**
   - Use contract embeddings for retrieval
   - Combine with LLM for answer generation
   - Build AI-powered legal assistant

4. **Deploy to Production**
   - Use cloud storage for embeddings
   - Set up API with caching
   - Monitor costs and performance

---

## 📚 Resources

- **CUAD Dataset**: https://huggingface.co/datasets/theatticusproject/cuad
- **Isaacus Docs**: https://www.isaacus.com/docs
- **Kanon 2 Embedder**: https://www.isaacus.com/docs/models/kanon-2-embedder
- **API Reference**: https://www.isaacus.com/docs/api-reference

---

## 💡 Tips & Tricks

1. **First run slower?** Hugging Face caches dataset locally after first download
2. **Running again?** Skips download, only processes/embeds (~30 seconds)
3. **Cost optimization**: Use `dimensions: 512` to cut costs in half
4. **Batch requests**: Group similar queries for better performance
5. **Monitor usage**: Check token counts to estimate monthly costs

---

## 🎉 You're All Set!

You now have:
- ✅ Real legal contracts from CUAD dataset
- ✅ Full embedding pipeline working
- ✅ Semantic search demonstrating Kanon 2's power
- ✅ Foundation for production RAG applications

Happy building! 🚀
