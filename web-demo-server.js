import http from 'http';
import fs from 'fs';
import path from 'path';
import { Isaacus } from 'isaacus';

const apiKey = process.env.ISAACUS_API_KEY;
const port = process.env.PORT || 3000;
const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'web-demo');
const datasetPath = path.join(rootDir, 'cuad_for_embedding.json');

if (!apiKey) {
    console.error('ISAACUS_API_KEY is not set.');
    console.error("PowerShell: $env:ISAACUS_API_KEY = 'your_key_here'");
    process.exit(1);
}

if (!fs.existsSync(datasetPath)) {
    console.error('Missing cuad_for_embedding.json. Run the dataset generation step first.');
    process.exit(1);
}

const client = new Isaacus({ apiKey });

let embeddedContracts = [];
let contractUsageTokens = 0;

function readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify(payload));
}

function sendFile(response, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
    };

    if (!fs.existsSync(filePath)) {
        response.writeHead(404);
        response.end('Not found');
        return;
    }

    response.writeHead(200, { 'Content-Type': contentTypes[ext] || 'text/plain; charset=utf-8' });
    response.end(fs.readFileSync(filePath));
}

function getContracts() {
    const parsed = readJson(datasetPath);
    return (parsed.contracts || []).slice(0, 5);
}

async function embedContracts() {
    const contracts = getContracts();
    const results = [];
    let totalTokens = 0;

    for (const contract of contracts) {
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
        results.push({
            id: contract.id,
            title: contract.title,
            fullText: contract.full_text,
            chunks,
            vectors: response.embeddings.map((item) => item.embedding),
        });
    }

    embeddedContracts = results;
    contractUsageTokens = totalTokens;
}

function dot(left, right) {
    let total = 0;
    for (let index = 0; index < left.length; index += 1) {
        total += left[index] * right[index];
    }
    return total;
}

async function searchContracts(query) {
    const queryResponse = await client.embeddings.create({
        model: 'kanon-2-embedder',
        texts: [query],
        task: 'retrieval/query',
    });

    const queryEmbedding = queryResponse.embeddings[0].embedding;
    const results = [];

    for (const contract of embeddedContracts) {
        for (let index = 0; index < contract.vectors.length; index += 1) {
            results.push({
                contractId: contract.id,
                title: contract.title,
                similarity: dot(queryEmbedding, contract.vectors[index]),
                snippet: contract.chunks[index].slice(0, 220),
                fullText: contract.fullText,
            });
        }
    }

    results.sort((first, second) => second.similarity - first.similarity);

    return {
        query,
        usage: {
            documentTokens: contractUsageTokens,
            queryTokens: queryResponse.usage.input_tokens,
            totalTokens: contractUsageTokens + queryResponse.usage.input_tokens,
        },
        matches: results.slice(0, 5),
    };
}

async function readRequestBody(request) {
    const chunks = [];
    for await (const chunk of request) {
        chunks.push(chunk);
    }
    return Buffer.concat(chunks).toString('utf-8');
}

const server = http.createServer(async (request, response) => {
    const requestUrl = new URL(request.url, `http://${request.headers.host}`);

    if (request.method === 'GET' && requestUrl.pathname === '/api/contracts') {
        sendJson(response, 200, {
            contracts: embeddedContracts.map((contract) => ({
                id: contract.id,
                title: contract.title,
                preview: contract.fullText.slice(0, 180),
            })),
        });
        return;
    }

    if (request.method === 'POST' && requestUrl.pathname === '/api/search') {
        try {
            const body = await readRequestBody(request);
            const parsed = JSON.parse(body || '{}');
            const query = String(parsed.query || '').trim();

            if (!query) {
                sendJson(response, 400, { error: 'Query is required.' });
                return;
            }

            const payload = await searchContracts(query);
            sendJson(response, 200, payload);
            return;
        } catch (error) {
            sendJson(response, 500, { error: error.message });
            return;
        }
    }

    if (request.method === 'GET') {
        const relativePath = requestUrl.pathname === '/' ? 'index.html' : requestUrl.pathname.slice(1);
        sendFile(response, path.join(publicDir, relativePath));
        return;
    }

    response.writeHead(405);
    response.end('Method not allowed');
});

embedContracts()
    .then(() => {
        server.listen(port, () => {
            console.log(`Web demo running at http://localhost:${port}`);
        });
    })
    .catch((error) => {
        console.error(error.message);
        process.exit(1);
    });