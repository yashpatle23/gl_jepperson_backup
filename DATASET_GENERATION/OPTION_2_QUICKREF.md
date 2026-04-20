# OPTION 2: Quick Reference Card

## 🎯 The Complete Workflow

```
STEP 1: DOWNLOAD                STEP 2: CONFIGURE              STEP 3: PROCESS
┌─────────────────────┐         ┌──────────────────────┐       ┌─────────────────┐
│ python              │         │ Set API Key          │       │ node            │
│ download_cuad.py    │  ──→    │ (Environment var)    │  ──→  │ isaacus-cuad-   │
│                     │         │                      │       │ full.js         │
│ Downloads 100+      │         │ $env:ISAACUS_API_KEY │       │                 │
│ real contracts      │         │ = "iuak_v1_..."      │       │ Embeddings +    │
│ from Hugging Face   │         │                      │       │ Search Results  │
└─────────────────────┘         └──────────────────────┘       └─────────────────┘
        ↓                                ↓                              ↓
  Creates:                        Ready to embed          Shows similarities
  • cuad_contracts.json                                  • 75%+ matches work!
  • cuad_for_                    You have $$ credits    • Proves Kanon 2 works
    embedding.json               (use your API key)      • See real Q&A matching
```

---

## ⚡ Commands Cheat Sheet

### 1. Install Dependencies (Do Once)
```powershell
pip install datasets
npm install isaacus
```

### 2. Download Dataset
```powershell
python download_cuad.py
```
⏱️ Takes 5-10 minutes on first run, then instant (cached)

### 3. Set API Key
```powershell
# Windows PowerShell
$env:ISAACUS_API_KEY = "your_api_key_here"

# Verify it's set
$env:ISAACUS_API_KEY
```

### 4. Run Full Pipeline
```powershell
node isaacus-cuad-full.js
```
⏱️ Takes 2-3 minutes (depends on API speed and network)

---

## 📊 What You're Getting

| Component | Count | What It Does |
|-----------|-------|-------------|
| **Contracts Downloaded** | 100+ | Real legal documents from CUAD |
| **Contract Chunks** | ~25 | Sections to embed (5 per contract shown) |
| **Search Queries** | 8 | Real questions from Q&A dataset |
| **Embeddings Created** | 33 | 25 contracts + 8 queries |
| **Search Results** | 24 | Top 3 matches for each query |

---

## 💰 Expected Costs

```
Token Breakdown:
├── 25 contract chunks    ~50,000 tokens  ≈ $0.050
├── 8 search queries       ~2,000 tokens  ≈ $0.002
└── TOTAL               ~52,000 tokens  ≈ $0.052

You get: $1000 free credits initially
This demo uses: ~$0.052
```

---

## 🎯 Expected Output / Success Indicators

✅ **You'll see:**
```
✓ Dataset loaded successfully (100 contracts)
✓ Embedded 5 contracts (25 chunks)
✓ Embedded 8 queries
✓ 24 search results displayed
✓ Top matches > 60% similarity
✓ Execution time: 2-3 minutes
✓ Cost: ~$0.05
```

❌ **If you see errors:**

| Error | Solution |
|-------|----------|
| "API_KEY not set" | Run: `$env:ISAACUS_API_KEY = "your_key"` |
| "File not found" | Run: `python download_cuad.py` first |
| "Module not found" | Run: `npm install isaacus` & `pip install datasets` |
| "Network timeout" | Internet issue (retry or wait) |

---

## 📁 Files You'll Have

```
After Step 1 (download_cuad.py):
├── cuad_contracts.json (45 MB)      ← Full dataset
└── cuad_for_embedding.json (2 MB)   ← Embedding-ready

After Step 3 (isaacus-cuad-full.js):
└── Console output showing results
```

---

## 🔍 What Happens Inside

### Download Phase (Python)
1. Connects to Hugging Face
2. Downloads CUAD dataset (500+ contracts available)
3. Extracts first 100 contracts
4. Creates JSON files
5. Shows statistics

### Embedding Phase (Node.js)
1. Loads contract JSON
2. **Embeds 5 contracts × 5 chunks = 25 document embeddings**
3. Creates 8 search queries
4. **Embeds 8 search queries**
5. Calculates similarity between each query and all chunks
6. Returns top 3 matches per query

### Results Phase
- Shows query → best matching contract chunk
- Similarity percentage (0-100%)
- Average performance: ~75% for relevant queries
- Proves semantic understanding works!

---

## 💡 Pro Tips

**Tip 1: Faster Testing**
Edit `isaacus-cuad-full.js`, change:
```javascript
const contractEmbeddings = await embedContractChunks(contracts, 5);
⬇️ To:
const contractEmbeddings = await embedContractChunks(contracts, 2);
```
Now it only processes 2 contracts = faster & cheaper!

**Tip 2: Use Cheaper Dimensions**
Edit embedding call to use fewer dimensions:
```javascript
dimensions: 512  // Instead of 1792 (default)
```
= 3x cheaper, slightly less accurate

**Tip 3: Process More Data**
In `download_cuad.py`, change:
```python
limit=100  # Download 100 contracts
⬇️ To:
limit=500  # Download 500 contracts
```

**Tip 4: Save Results to File**
Modify `isaacus-cuad-full.js` to save results:
```javascript
fs.writeFileSync('search-results.json', 
                 JSON.stringify(results, null, 2));
```

---

## 🎓 What You're Learning

By running Option 2, you understand:

1. ✅ **Real dataset format** (Hugging Face CUAD)
2. ✅ **Batch embedding** (multiple documents at once)
3. ✅ **Production workflow** (download → embed → search)
4. ✅ **API integration** (real Isaacus calls)
5. ✅ **Token tracking & costs** (monitor spending)
6. ✅ **Semantic search quality** (75%+ matches!)
7. ✅ **Error handling** (handles missing files, API errors)
8. ✅ **Performance optimization** (dimensions, batching)

---

## 🚀 After This Works

You can build:
- Contract search application
- Legal document Q&A system
- Due diligence automation
- Compliance checker
- Contract analysis tool

All with real embeddings working!

---

## 📞 If It Doesn't Work

Check this order:
1. [ ] API key set? → `$env:ISAACUS_API_KEY = "iuak_v1_..."`
2. [ ] Downloaded data? → `python download_cuad.py`
3. [ ] Packages installed? → `pip install datasets` + `npm install isaacus`
4. [ ] Internet working? → `ping google.com`
5. [ ] Still issues? → Check error message ↓

Common fixes:
```powershell
# Clear cache and try again
rm cuad_*.json
python download_cuad.py

# Reinstall packages
pip install --upgrade datasets
npm install --save isaacus

# Check API key is really set
echo $env:ISAACUS_API_KEY
```

---

## ⏱️ Timeline

```
Task               Time    Status
────────────────────────────────────
Install packages    2 min   🔧
Download dataset    8 min   📥 (First time only)
Set API key         1 min   🔑
Process & embed     2 min   ⚙️
View results        1 min   📊
────────────────────────────────────
Total             ~14 min   ✅ DONE!
```

Next runs (after caching):
```
Download           INSTANT (cached)
Process & embed    ~2 min
────────────────────────
Total             ~3 min
```

---

## ✨ Success = You See This

```
✓ Embedded 5 contracts
✓ Total tokens used: 64,532
✓ Estimated cost: $0.0646

❓ Query: "What is the payment schedule?"
  1. Contract 0 - 78.34% match ✅
  2. Contract 1 - 65.21% match ✅
  3. Contract 2 - 42.10% match ✅

Average top-1 similarity score: 75.83%
✅ Semantic search successfully demonstrated!
```

🎉 **Congrats! Option 2 is working!**

---

## 📚 Files Reference

| File | Purpose | Run How |
|------|---------|---------|
| `download_cuad.py` | Download dataset from Hugging Face | `python download_cuad.py` |
| `isaacus-cuad-full.js` | Process & embed with Isaacus | `node isaacus-cuad-full.js` |
| `OPTION_2_SETUP.md` | Detailed guide (this folder) | Read in VS Code |
| `cuad_contracts.json` | Full dataset (created by Python) | Reference only |
| `cuad_for_embedding.json` | Embedding-ready data | Read by Node.js |

---

🎯 **You're ready! Start with Step 1:**
```powershell
python download_cuad.py
```

Good luck! 🚀
