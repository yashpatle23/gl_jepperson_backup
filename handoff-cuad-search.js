import fs from 'fs';
import path from 'path';
import { Isaacus } from 'isaacus';

const apiKey = process.env.ISAACUS_API_KEY;

if (!apiKey) {
    console.error('ISAACUS_API_KEY is not set.');
    console.error("PowerShell: $env:ISAACUS_API_KEY = 'your_key_here'");
    process.exit(1);
}

const client = new Isaacus({ apiKey });

function loadDataset(fileName = 'cuad_for_embedding.json') {
    const filePath = path.join(process.cwd(), fileName);

    if (!fs.existsSync(filePath)) {
        throw new Error(`Missing dataset file: ${fileName}`);
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed.contracts || [];
}

async function embedDocuments(contracts, maxContracts = 5) {
    const selectedContracts = contracts.slice(0, maxContracts);
    const embeddedContracts = [];
    let totalTokens = 0;

    console.log(`Loaded ${selectedContracts.length} contracts for embedding.`);

    for (const contract of selectedContracts) {
        const chunks = Array.isArray(contract.chunks) ? contract.chunks.filter(Boolean) : [];

        if (chunks.length === 0) {
            continue;
        }

        const response = await client.embeddings.create({
            model: 'kanon-2-embedder',
            texts: chunks,
            task: 'retrieval/document',
        });

        totalTokens += response.usage.input_tokens;

        embeddedContracts.push({
            id: contract.id,
            title: contract.title,
            chunks,
            vectors: response.embeddings.map((item) => item.embedding),
        });

        console.log(`Embedded contract ${contract.id}: ${contract.title} (${chunks.length} chunk(s))`);
    }

    return { embeddedContracts, totalTokens };
}

function buildQueries() {
    return [
        'What are the payment terms?',
        'How can this agreement be terminated?',
        'What are the parties\' confidentiality obligations?',
        'What intellectual property rights apply?',
    ];
}

async function embedQueries(queries) {
    const response = await client.embeddings.create({
        model: 'kanon-2-embedder',
        texts: queries,
        task: 'retrieval/query',
    });

    return {
        queryVectors: response.embeddings.map((item, index) => ({
            query: queries[index],
            embedding: item.embedding,
        })),
        totalTokens: response.usage.input_tokens,
    };
}

function dot(left, right) {
    let total = 0;
    for (let index = 0; index < left.length; index += 1) {
        total += left[index] * right[index];
    }
    return total;
}

function rankResults(embeddedContracts, queryVectors) {
    return queryVectors.map(({ query, embedding }) => {
        const scored = [];

        for (const contract of embeddedContracts) {
            for (let index = 0; index < contract.vectors.length; index += 1) {
                scored.push({
                    contractId: contract.id,
                    title: contract.title,
                    similarity: dot(embedding, contract.vectors[index]),
                    snippet: contract.chunks[index].slice(0, 120),
                });
            }
        }

        scored.sort((first, second) => second.similarity - first.similarity);

        return {
            query,
            topMatches: scored.slice(0, 3),
        };
    });
}

function printResults(results, documentTokens, queryTokens) {
    console.log('\nSemantic Search Results');
    console.log('='.repeat(60));

    for (const result of results) {
        console.log(`\nQuery: ${result.query}`);
        result.topMatches.forEach((match, index) => {
            console.log(`${index + 1}. ${match.title} (${(match.similarity * 100).toFixed(2)}%)`);
            console.log(`   ${match.snippet}...`);
        });
    }

    const totalTokens = documentTokens + queryTokens;
    const averageTopScore = results.reduce((sum, item) => sum + item.topMatches[0].similarity, 0) / results.length;

    console.log('\nSummary');
    console.log('='.repeat(60));
    console.log(`Document tokens: ${documentTokens}`);
    console.log(`Query tokens: ${queryTokens}`);
    console.log(`Total tokens: ${totalTokens}`);
    console.log(`Estimated cost: $${(totalTokens * 0.000001).toFixed(4)}`);
    console.log(`Average top-1 similarity: ${(averageTopScore * 100).toFixed(2)}%`);
}

async function main() {
    const contracts = loadDataset();
    const { embeddedContracts, totalTokens: documentTokens } = await embedDocuments(contracts, 5);

    if (embeddedContracts.length === 0) {
        throw new Error('No contracts were embedded.');
    }

    const queries = buildQueries();
    const { queryVectors, totalTokens: queryTokens } = await embedQueries(queries);
    const results = rankResults(embeddedContracts, queryVectors);
    printResults(results, documentTokens, queryTokens);
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});