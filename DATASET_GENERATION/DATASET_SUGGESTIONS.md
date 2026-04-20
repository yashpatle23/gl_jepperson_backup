# Datasets for Isaacus API Testing & RAG Applications

Here are practical, publicly available datasets you can use with the Isaacus API to test embeddings and build semantic search applications:

---

## 🏆 Best Datasets by Use Case

### 1. **Legal & Policy Documents** (Like GitHub TOS)
Perfect for: Legal document analysis, contract search, compliance

#### Options:
- **⭐ CUAD (Contract Understanding Attentive Dataset)**
  - Download: https://huggingface.co/datasets/theatticusproject/cuad
  - Format: JSON/Hugging Face Datasets
  - Size: 500+ contracts with legal clauses
  - Use: Contract understanding, clause extraction, legal search
  - Benefit: Specifically trained for contract analysis - perfect for Kanon 2!
  - Example: `from datasets import load_dataset; ds = load_dataset("theatticusproject/cuad")`

- **US Laws & Acts**
  - Download: https://www.govinfo.gov/
  - Example: Constitution, Federal Acts, State Laws
  - Use: Search compliance documents, regulatory Q&A

- **Open Legal Documents**
  - Download: https://archive.org/ (search for "legal documents")
  - Example: Historical contracts, legislation, policies
  - Use: Legal precedent search

- **Creative Commons Licenses**
  - Download: https://creativecommons.org/licenses/
  - Example: CC-BY, CC-BY-SA, CC0 licenses
  - Use: License compatibility search

---

### 2. **Product Manuals & Technical Documentation**
Perfect for: Customer support, technical Q&A, troubleshooting

#### Options:
- **Apple Product Manuals**
  - Download: https://support.apple.com/manuals/
  - Example: iPhone, Mac, iPad user guides
  - Use: Build customer support chatbot

- **Microsoft Documentation**
  - Download: https://learn.microsoft.com/
  - Example: Windows, Office, Azure docs
  - Use: Technical support search

- **Linux Man Pages**
  - Download: https://man7.org/
  - Example: Command documentation, system calls
  - Use: Developer reference search

---

### 3. **Academic & Research Papers**
Perfect for: Scientific literature search, research discovery

#### Options:
- **ArXiv (Computer Science)**
  - Download: https://arxiv.org/
  - Format: PDF abstracts + full text
  - Use: Search ML/AI papers by concept
  - Sample: `https://arxiv.org/list/cs.AI/recent`

- **JSTOR Daily**
  - Download: https://daily.jstor.org/
  - Example: Academic articles across disciplines
  - Use: Multidisciplinary research search

- **PubMed Central**
  - Download: https://www.ncbi.nlm.nih.gov/pmc/
  - Example: Biomedical research papers
  - Use: Medical literature discovery

---

### 4. **Knowledge Bases & Wikis**
Perfect for: General knowledge Q&A, trivia search

#### Options:
- **Wikipedia Articles**
  - Download: https://en.wikipedia.org/wiki/Special:Export
  - Example: Any Wikipedia page (export as XML → convert to text)
  - Use: Build general knowledge search
  - Tip: Popular categories for variety:
    - History
    - Science
    - Technology
    - Geography

- **Wikibooks**
  - Download: https://en.wikibooks.org/
  - Example: Textbooks, cook books, guides
  - Use: Educational content search

---

### 5. **FAQ & Support Documentation**
Perfect for: Customer support automation, troubleshooting

#### Options:
- **Stack Overflow**
  - Download: https://archive.org/details/stackexchange
  - Example: Q&A pairs, solved problems
  - Use: Build developer support search
  - Format: XML dump available

- **GitHub Issues & Discussions**
  - Download: GitHub API or https://www.gharchive.org/
  - Example: Real problem-solving conversations
  - Use: Build community support search

- **Common Crawl**
  - Download: https://commoncrawl.org/
  - Example: Thousands of websites crawled
  - Use: General web knowledge search

---

### 6. **News & Current Events**
Perfect for: News search, sentiment analysis, event tracking

#### Options:
- **BBC News**
  - Download: https://www.bbc.com/news
  - Example: Daily news articles
  - Use: News search engine

- **Reuters** (historical)
  - Download: Various news archives
  - Example: Breaking news by category
  - Use: News classification/search

- **GDELT Project**
  - Download: https://www.gdeltproject.org/
  - Example: Global events database (2013-present)
  - Use: Event detection, geopolitical analysis

---

### 7. **Code Documentation & HOWTOs**
Perfect for: Developer assistance, code examples search

#### Options:
- **MDN Web Docs**
  - Download: https://github.com/mdn/content
  - Example: JavaScript, CSS, HTML documentation
  - Use: Web developer search engine

- **Python Official Docs**
  - Download: https://github.com/python/cpython/tree/main/Doc
  - Example: Standard library documentation
  - Use: Python developer reference

- **Linux Documentation Project**
  - Download: https://tldp.org/
  - Example: Linux HOWTO guides
  - Use: System admin knowledge search

---

### 8. **Product Reviews & Feedback**
Perfect for: Sentiment analysis, recommendation systems

#### Options:
- **Amazon Reviews** (sample datasets)
  - Download: https://snap.stanford.edu/data/web-Amazon.html
  - Example: Product reviews with ratings
  - Use: Review-based recommendation search

- **User Review Datasets**
  - Download: https://www.kaggle.com/datasets
  - Example: Movies, restaurants, products
  - Use: Opinion mining, recommendation systems

---

### 9. **Programming Tutorials & Books**
Perfect for: Educational content search, learning paths

#### Options:
- **GitHub Learn**
  - Download: GitHub repositories with tutorials
  - Example: Free coding tutorials
  - Use: Learning resource discovery

- **Full Stack Python**
  - Download: https://github.com/mattmakai/fullstackpython.com
  - Example: Python web development guide
  - Use: Python development search

---

### 10. **Medical/Healthcare Information**
Perfect for: Health Q&A, medical research

#### Options:
- **FDA Documentation**
  - Download: https://www.fda.gov/
  - Example: Drug information, recalls, guidance
  - Use: Healthcare compliance search

- **MedlinePlus**
  - Download: https://medlineplus.gov/
  - Example: Consumer health information
  - Use: Health education Q&A

---

## 🚀 Quick Start Recommendations

### Best for Testing (Easy to Implement):
1. **CUAD Dataset** - Legal contracts, specific for contract understanding ⭐
2. **Wikipedia Articles** - Diverse, well-formatted, easy to access
3. **GitHub TOS** - Already used in the official tutorial
4. **Random Stack Overflow Q&A** - Real-world examples, great for testing

### Best for Production RAG Apps:
1. **CUAD Dataset** - Excellent for legal/contract applications ⭐
2. **Your own company docs** - Most relevant for your needs
3. **Customer support FAQs** - High ROI
4. **Product manuals** - Clear structure, practical
5. **Research papers** - Deep knowledge

### Best for Demonstrating Embeddings Quality:
1. **Legal documents** - Shows semantic understanding of complex text
2. **Academic papers** - Tests understanding of technical concepts
3. **FAQ pairs** - Shows question-answer semantic matching

---

## 📥 How to Use These Datasets

### Option 1: Hugging Face Datasets (Easy!)
```javascript
// Python: Load CUAD dataset
import { exec } from 'child_process';

// First, install: pip install datasets
// Then load via Python and pass to Node.js

// Or use Node.js to fetch the dataset JSON
const fetch = require('node-fetch');
const response = await fetch('https://huggingface.co/api/datasets/theatticusproject/cuad');
const data = await response.json();

// Extract contract texts
const contracts = data.contract_texts;

for (const contract of contracts) {
    const result = await client.embeddings.create({
        model: "kanon-2-embedder",
        texts: contract.text,
        task: "retrieval/document",
    });
}
```

### Option 2: Download & Parse Locally
```javascript
// Example: Read Wikipedia article
const fs = require('fs');
const document = fs.readFileSync('wikipedia-article.txt', 'utf-8');

const response = await client.embeddings.create({
    model: "kanon-2-embedder",
    texts: document,
    task: "retrieval/document",
});
```

### Option 3: Fetch from URLs
```javascript
// Example: Fetch from GitHub
const document = await client.get("https://examples.isaacus.com/github-tos.md");

// Or fetch from your own server:
const myDoc = await client.get("https://yourserver.com/docs/guide.md");
```

### Option 4: Use APIs
```javascript
// Example: Fetch from Stack Overflow API
const fetch = require('node-fetch');
const response = await fetch('https://api.stackexchange.com/2.3/questions?site=stackoverflow');
const data = await response.json();

// Then embed the questions/answers
for (const question of data.items) {
    await client.embeddings.create({
        model: "kanon-2-embedder",
        texts: question.title + ' ' + question.body,
        task: "retrieval/document",
    });
}
```

---

## 💰 Cost Estimation by Dataset

| Dataset | Size | Tokens | Est. Cost* |
|---------|------|--------|-----------|
| 1 Wikipedia article | 10 KB | ~2,500 | $0.01 |
| 10 Stack Overflow Q&A | 50 KB | ~12,500 | $0.05 |
| Complete GitHub TOS | 40 KB | ~10,000 | $0.04 |
| 100 news articles | 500 KB | ~125,000 | $0.50 |
| 1,000 product reviews | 2 MB | ~500,000 | $2.00 |
| Full research paper | 100 KB | ~25,000 | $0.10 |

*Estimates based on typical Isaacus pricing (check current rates at isaacus.com/pricing)

---

## ✅ Dataset Selection Checklist

Choose your dataset based on:
- [ ] **Size**: Start small (1-10 documents) for testing
- [ ] **Domain**: Match your use case (legal, tech, medical, etc.)
- [ ] **Format**: Text/markdown/PDF (PDF needs conversion)
- [ ] **Availability**: Public & legal to use
- [ ] **Quality**: Well-written, structured content
- [ ] **License**: Check if commercial use is allowed
- [ ] **Update frequency**: Static (historical) or real-time needs?

---

## 🎯 Recommended First Project Ideas

### Idea 1: Legal Document Search
- **Dataset**: US Laws + TOS documents
- **Use**: Build a compliance search tool
- **Queries**: "What's the refund policy?" "Data privacy requirements?"

### Idea 2: Developer Support Chatbot
- **Dataset**: Stack Overflow + MDN Docs + GitHub Issues
- **Use**: Auto-answer programming questions
- **Queries**: "How do I loop through arrays?" "Debug memory leaks?"

### Idea 3: Academic Paper Discovery
- **Dataset**: ArXiv papers (select category)
- **Use**: Find research papers by concept
- **Queries**: "Papers about transformers", "Latest NLP advances"

### Idea 4: Customer Support Engine
- **Dataset**: Product manual + FAQ + Support tickets
- **Use**: Auto-route tickets, suggest solutions
- **Queries**: "App keeps crashing", "How to reset password?"

### Idea 5: Wikipedia Knowledge Search
- **Dataset**: 100-1000 Wikipedia articles
- **Use**: General knowledge Q&A
- **Queries**: "Tell me about ancient Rome", "How do solar panels work?"

---

## 🔗 Dataset URLs Reference

| Resource | URL | Format |
|----------|-----|--------|
| ArXiv | https://arxiv.org/ | PDF/Text |
| Wikipedia | https://en.wikipedia.org/ | HTML/XML |
| Stack Overflow | https://stackoverflow.com/ | API/Dump |
| GitHub | https://github.com/ | API |
| PubMed | https://www.ncbi.nlm.nih.gov/pubmed/ | Text |
| Kaggle | https://www.kaggle.com/datasets | CSV/JSON |
| Common Crawl | https://commoncrawl.org/ | WARC |
| GovInfo | https://www.govinfo.gov/ | PDF/Text |
| MDN Docs | https://developer.mozilla.org/ | HTML |

---

## 💡 Tips for Best Results

1. **Start Small**: Test with 5-10 documents first
2. **Clean Text**: Remove HTML, extra whitespace, special chars
3. **Use Meaningful Queries**: Test with questions relevant to your domain
4. **Batch Processing**: Embed multiple documents at once
5. **Reduce Dimensions**: Use 512-768 dims for faster testing, 1792 for production
6. **Monitor Costs**: Start with free credits, track token usage

Happy embedding! 🚀
