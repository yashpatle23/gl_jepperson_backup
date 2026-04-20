# Isaacus API Quickstart - What To Do (JavaScript)

## Quick Overview
This guide shows you how to build a semantic search application using the Isaacus API in JavaScript. You'll embed documents and queries, then measure their similarity.

---

## ⚙️ SETUP STEPS

### 1. Create an Isaacus Account
- Go to https://www.isaacus.com/platform
- Sign up for a free account
- Add a payment method (no charges for having an account - you only pay per usage)
- Create an API key and **save it safely** (you can't see it again)

### 2. Install Dependencies
```bash
npm install isaacus
```

### 3. Set Your API Key
Choose ONE of these options:
- **Option A (Environment Variable)**: 
  ```bash
  export ISAACUS_API_KEY="your_api_key_here"
  ```
- **Option B (In Code)**: 
  ```javascript
  const client = new Isaacus({ apiKey: "your_api_key_here" });
  ```

---

## 🚀 HOW TO RUN THE CODE

### Using Node.js with ES Modules
1. Make sure you have Node.js 18+ installed
2. Create a `package.json`:
   ```json
   {
     "type": "module",
     "name": "isaacus-quickstart",
     "version": "1.0.0",
     "dependencies": {
       "isaacus": "latest"
     }
   }
   ```
3. Run the script:
   ```bash
   node isaacus-quickstart.js
   ```

### Expected Output
```
🚀 Starting Isaacus API Quickstart...

📄 Fetching document...
✓ Document fetched (123456 characters)

🔄 Embedding document with Kanon 2 Embedder...
✓ Document embedded
  - Embedding dimensionality: 1792
  - Tokens used: 45234

🔍 Embedding search queries...
✓ Queries embedded
  - Relevant query embedding generated
  - Irrelevant query embedding generated

📊 Calculating similarity scores...
✓ Similarity scores calculated:
  - Relevant query similarity: 52.87%
  - Irrelevant query similarity: 24.86%

✅ Quickstart completed successfully!
```

---

## 📋 WHAT THE CODE DOES (Step-by-Step)

### Step 1: Initialize Client
```javascript
const client = new Isaacus({ apiKey: "your_api_key_here" });
```
- Connects you to the Isaacus API
- Your API key authenticates all requests

### Step 2: Fetch a Document
```javascript
const tos = await client.get("https://examples.isaacus.com/github-tos.md");
```
- Retrieves the GitHub Terms of Service document
- This is what we'll embed for semantic search

### Step 3: Embed the Document
```javascript
const document_response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: documentText,
    task: "retrieval/document",
});
```
- **What's an embedding?** A mathematical representation of text as numbers in 1,792 dimensions
- **Why "retrieval/document"?** Optimizes the embedding for being *searched against*
- Result: A vector that captures the semantic meaning of the entire document

### Step 4: Embed Search Queries
```javascript
const query_responses = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: ["What are GitHub's billing policies?", "What are Microsoft's billing policies?"],
    task: "retrieval/query",
});
```
- Embeds TWO queries: one relevant (GitHub billing) and one irrelevant (Microsoft billing)
- **Why "retrieval/query"?** Optimizes the embedding for being *search queries*
- This shows how the embedder correctly identifies relevant vs irrelevant content

### Step 5: Calculate Similarity
```javascript
function dot(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i];
    }
    return sum;
}
```
- **Cosine similarity** measures how similar two vectors are (0 = different, 1 = identical)
- We compute the dot product (mathematically equivalent for normalized embeddings)
- **Result:**
  - Relevant query: ~53% similar to document ✓
  - Irrelevant query: ~25% similar to document ✓
  - Proves the embedder understands semantics!

---

## 🔧 CUSTOMIZATION OPTIONS

### Reduce Embedding Dimensions (Save Costs)
```javascript
const document_response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: documentText,
    task: "retrieval/document",
    dimensions: 512, // Instead of full 1,792
});
```
**Trade-off:** Faster & cheaper, but slightly less accurate

### Embed Multiple Documents at Once
```javascript
const response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: [document1, document2, document3], // Array of texts
    task: "retrieval/document",
});
// Returns embeddings for all three documents
```

### Use Your Own Document
```javascript
const myDocument = "Your own text here...";
const response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: myDocument,
    task: "retrieval/document",
});
```

---

## 📊 UNDERSTANDING THE RESULTS

### Embedding Dimensionality
- **1,792 dimensions** = Maximum accuracy (for Kanon 2 Embedder)
- Lower dimensions (512, 256) = Faster & cheaper, slightly less accurate

### Similarity Scores
- **0.5 or higher** = Highly relevant
- **0.3 - 0.5** = Somewhat relevant
- **Below 0.3** = Not relevant

### Token Usage
- Affects your API costs
- Check pricing at: https://www.isaacus.com/pricing

---

## 🚀 NEXT STEPS

1. **Try other capabilities:**
   - Enrichment: Add context and metadata to documents
   - Reranking: Re-score search results for better accuracy
   - Universal Classification: Classify text into custom categories

2. **Build a real search app:**
   - Store embeddings in a vector database (Pinecone, Weaviate, Qdrant)
   - Search against millions of documents

3. **Read the full docs:**
   - API Reference: https://www.isaacus.com/docs/api-reference
   - Capabilities: https://www.isaacus.com/docs/capabilities

4. **Questions?**
   - Email support: https://www.isaacus.com/support
   - They're happy to help!

---

## ✅ SUCCESS CHECKLIST

- [ ] Created Isaacus account
- [ ] Generated API key
- [ ] Installed `isaacus` npm package
- [ ] Set API key in code or environment
- [ ] Ran the script successfully
- [ ] Saw relevant query score > irrelevant query score
- [ ] Ready to build something awesome! 🎉
