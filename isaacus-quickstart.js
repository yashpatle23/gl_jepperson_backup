/**
 * Isaacus API Quickstart - JavaScript
 * 
 * This script demonstrates how to:
 * 1. Initialize the Isaacus API client
 * 2. Fetch a document
 * 3. Embed a document using Kanon 2 Embedder
 * 4. Embed search queries
 * 5. Calculate cosine similarity between embeddings
 */

import { Isaacus } from 'isaacus';

// ============================================================================
// STEP 1: Initialize the Isaacus API Client
// ============================================================================
// Set your API key here or use the ISAACUS_API_KEY environment variable
const client = new Isaacus({ apiKey: "iuak_v1_I5Ck0Bzkhm_j7PJkVlXiqsp4BQxuHwIqUEwXxe5AYul_e938fe62" });

// ============================================================================
// STEP 2: Fetch a Document to Embed
// ============================================================================
// For this example, we'll use GitHub's terms of service
async function fetchDocument() {
    console.log("📄 Fetching document...");
    const tos = await client.get("https://examples.isaacus.com/github-tos.md");
    console.log(`✓ Document fetched (${tos.length} characters)`);
    return tos;
}

// ============================================================================
// STEP 3: Embed the Document
// ============================================================================
async function embedDocument(documentText) {
    console.log("\n🔄 Embedding document with Kanon 2 Embedder...");
    
    const document_response = await client.embeddings.create({
        model: "kanon-2-embedder",
        texts: documentText,
        task: "retrieval/document", // Optimizes embedding for retrieval
    });
    
    // Extract embedding data
    const document_embedding_data = document_response.embeddings[0];
    const document_embedding = document_embedding_data.embedding;
    const document_index = document_embedding_data.index;
    const document_usage = document_response.usage;
    
    console.log(`✓ Document embedded`);
    console.log(`  - Embedding dimensionality: ${document_embedding.length}`);
    console.log(`  - Tokens used: ${document_usage.input_tokens}`);
    
    return { embedding: document_embedding, usage: document_usage };
}

// ============================================================================
// STEP 4: Embed Search Queries
// ============================================================================
async function embedQueries() {
    console.log("\n🔍 Embedding search queries...");
    
    const query_responses = await client.embeddings.create({
        model: "kanon-2-embedder",
        texts: [
            "What are GitHub's billing policies?",      // Relevant query
            "What are Microsoft's billing policies?",    // Irrelevant query
        ],
        task: "retrieval/query", // Optimizes embedding for queries
    });
    
    const query_embeddings = query_responses.embeddings;
    const relevant_query_embedding = query_embeddings[0].embedding;
    const irrelevant_query_embedding = query_embeddings[1].embedding;
    
    console.log(`✓ Queries embedded`);
    console.log(`  - Relevant query embedding generated`);
    console.log(`  - Irrelevant query embedding generated`);
    
    return { relevant: relevant_query_embedding, irrelevant: irrelevant_query_embedding };
}

// ============================================================================
// STEP 5: Calculate Cosine Similarity
// ============================================================================
// Compute the dot product of two vectors (equivalent to cosine similarity 
// since embeddings are L2-normalized)
function dot(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i];
    }
    return sum;
}

function calculateSimilarity(documentEmbedding, queryEmbeddings) {
    console.log("\n📊 Calculating similarity scores...");
    
    const relevant_similarity = dot(queryEmbeddings.relevant, documentEmbedding);
    const irrelevant_similarity = dot(queryEmbeddings.irrelevant, documentEmbedding);
    
    console.log(`✓ Similarity scores calculated:`);
    console.log(`  - Relevant query similarity: ${(relevant_similarity * 100).toFixed(2)}%`);
    console.log(`  - Irrelevant query similarity: ${(irrelevant_similarity * 100).toFixed(2)}%`);
    
    return { relevant: relevant_similarity, irrelevant: irrelevant_similarity };
}

// ============================================================================
// MAIN: Run the Quickstart
// ============================================================================
async function main() {
    try {
        console.log("🚀 Starting Isaacus API Quickstart...\n");
        
        // Step 2: Fetch document
        const document = await fetchDocument();
        
        // Step 3: Embed document
        const documentData = await embedDocument(document);
        
        // Step 4: Embed queries
        const queryData = await embedQueries();
        
        // Step 5: Calculate similarity
        const similarities = calculateSimilarity(documentData.embedding, queryData);
        
        console.log("\n✅ Quickstart completed successfully!");
        console.log("\n💡 What you learned:");
        console.log("   - How to initialize the Isaacus API client");
        console.log("   - How to embed documents for retrieval tasks");
        console.log("   - How to embed queries for semantic search");
        console.log("   - How to measure similarity using embeddings");
        
    } catch (error) {
        console.error("❌ Error:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
