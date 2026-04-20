# ✅ AI Journal Entry Generator – Quick Start Checklist

## 🔧 Setup (First Time Only)

- [ ] **Backend Setup**
  - [ ] Navigate to `server/` folder
  - [ ] Run: `npm init -y` (if not done)
  - [ ] Copy `.env.example` → `.env`
  - [ ] Add `OPENAI_API_KEY=sk-...` in `.env` (optional but recommended)
  - [ ] Run: `npm run dev` 
  - [ ] Verify: Server starts on `http://localhost:8787`
  - [ ] Check: `/health` endpoint returns `{"status":"ok"}`

- [ ] **Frontend Setup**
  - [ ] Navigate to `client/` folder
  - [ ] Run: `npm install`
  - [ ] Verify: All dependencies installed
  - [ ] Run: `npm run dev`
  - [ ] Verify: React app opens on `http://localhost:5173`

---

## 🚀 Running the Demo

- [ ] **Before Demo**
  - [ ] Terminal 1: Run `npm run dev` in `server/` folder
  - [ ] Wait for: `Server running on http://localhost:8787`
  - [ ] Terminal 2: Run `npm run dev` in `client/` folder
  - [ ] Wait for: Frontend to compile (~5 seconds)
  - [ ] Open: `http://localhost:5173` in browser

- [ ] **During Demo**
  - [ ] Test **Sample #1 (Rent):** Paid office rent ₹20,000
    - [ ] Should show: Dr 6200, Cr 1000
    - [ ] Confidence: ~92%
  
  - [ ] Test **Sample #2 (Salary):** Salary credited ₹50,000
    - [ ] Should show: Dr 6300, Cr 1000
    - [ ] Confidence: ~90%
  
  - [ ] Test **Sample #3 (Legal):** Paid legal settlement ₹1,00,000
    - [ ] Should show: Dr 6100, Cr 1000
    - [ ] Confidence: ~88%
  
  - [ ] Test **Custom Input:** Type any transaction
    - [ ] Click "Generate Entry"
    - [ ] Verify: Spinner shows and result appears
    - [ ] Check: Double-entry balanced (Dr=Cr)

---

## 📊 Expected Results

### Working Correctly ✅
- [x] Sample buttons load and populate text
- [x] Generate button works and shows spinner
- [x] Output card displays GL codes and amounts
- [x] Confidence scores between 0.65–0.95
- [x] Explanations are provided
- [x] Dark theme displays properly
- [x] Responsive on mobile/tablet

### If Something's Wrong ❌

| Issue | Solution |
| --- | --- |
| "Cannot GET /generate-entry" | Backend not running; check Terminal 1 |
| "Failed to load samples" | Check `client/public/sample_transactions.json` exists |
| Empty output card on generate | Check browser console for errors; may need OpenAI key |
| "Module not found" errors | Run `npm install` in the problematic folder |
| CORS errors | Verify Vite proxy in `client/vite.config.js` |

---

## 🔑 Environment Config

### `.env` Setup (Backend)

```env
# Required
OPENAI_API_KEY=sk-YOUR_KEY_HERE

# Optional (defaults shown)
PORT=8787
OPENAI_MODEL=gpt-4o-mini
```

### Get API Key
1. Go to: https://platform.openai.com/api-keys
2. Create new secret key
3. Copy and paste into `.env`

### Without API Key (Works Offline!)
- Leave `OPENAI_API_KEY` blank or commented out
- App uses fallback logic (deterministic GL mapping)
- Confidence scores: 65% (less reliable but always balanced)

---

## 📱 Testing Checklist

- [ ] Test on **Desktop (Chrome/Firefox/Safari)**
- [ ] Test on **Mobile (iPhone/Android)**
- [ ] Test with **empty input** (should error gracefully)
- [ ] Test with **very long input** (>1000 chars)
- [ ] Test with **multiple currencies** (₹, $, €, £)
- [ ] Test with **edge cases** (single rupee, zero amount, etc.)

---

## 🎯 Demo Timing

| Section | Time |
| --- | --- |
| Intro | 30s |
| Show interface | 1 min |
| Sample #1 (Rent) | 1 min |
| Sample #2 (Revenue) | 1 min |
| Sample #3 (Custom) | 2 min |
| Tech explanation | 2 min |
| Q&A | 3 min |
| **Total** | **~10 min** |

---

## 💡 Tips for Smooth Demo

1. **Pre-test everything:** Run demo on same machine 30 min before
2. **Have backup data:** Screenshot good outputs in case something breaks
3. **Practice narrative:** Know your talking points by heart
4. **Show the code:** Have VS Code open in second monitor to show architecture
5. **Internet ready:** Have OpenAI dashboard open to show API usage cost
6. **Offline backup:** Have offline transaction examples ready in case API fails

---

## 📞 Support & Troubleshooting

**Backend logs show errors?**
```
→ Check Node.js version: node --version (need 18+)
→ Check port 8787 not in use: netstat -ano | findstr :8787 (Windows)
→ Try clearing node_modules: rm -rf node_modules && npm install
```

**Frontend won't connect?**
```
→ Check browser console: F12 → Console tab
→ Look for CORS or 404 errors
→ Verify backend on http://localhost:8787/health
```

**Slow responses?**
```
→ Check internet connection (OpenAI API needs it)
→ Try without API key (uses instant fallback)
→ Monitor OpenAI usage: https://platform.openai.com/usage
```

---

✅ **Ready to demo!** Questions? Check README.md or DEMO_GUIDE.md
