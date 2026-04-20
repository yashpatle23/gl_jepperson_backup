const contractsElement = document.getElementById('contracts');
const form = document.getElementById('search-form');
const queryInput = document.getElementById('query-input');
const resultsElement = document.getElementById('results');
const statusElement = document.getElementById('status');
const sampleQueryButton = document.getElementById('sample-query');
const queryPillsElement = document.getElementById('query-pills');
const previewEmptyElement = document.getElementById('preview-empty');
const previewCardElement = document.getElementById('preview-card');
const previewTitleElement = document.getElementById('preview-title');
const previewScoreElement = document.getElementById('preview-score');
const previewTextElement = document.getElementById('preview-text');

const suggestedQueries = [
    "What are the parties' confidentiality obligations?",
    'What are the payment deadlines and late fee terms?',
    'How can either party terminate this agreement?',
    'Who owns the intellectual property created under this contract?',
    'What warranties does the seller provide?',
    'Which clauses survive termination?',
    'What restrictions apply to using the licensed IP?',
    'Are there any liability limitations or damage caps?',
];

const sampleQuery = suggestedQueries[0];

function setStatus(message, kind = 'neutral') {
    statusElement.textContent = message;
    statusElement.dataset.kind = kind;
}

function renderContracts(contracts) {
    contractsElement.innerHTML = contracts.map((contract) => `
        <article class="contract-card">
            <h3>${contract.title}</h3>
            <p>${contract.preview}...</p>
        </article>
    `).join('');
}

function renderQueryPills() {
    queryPillsElement.innerHTML = suggestedQueries.map((query) => `
        <button type="button" class="query-pill" data-query="${query.replace(/"/g, '&quot;')}">${query}</button>
    `).join('');

    queryPillsElement.querySelectorAll('.query-pill').forEach((button) => {
        button.addEventListener('click', () => {
            queryInput.value = button.dataset.query;
            queryInput.focus();
        });
    });
}

function showPreview(match) {
    previewEmptyElement.classList.add('hidden');
    previewCardElement.classList.remove('hidden');
    previewTitleElement.textContent = match.title;
    previewScoreElement.textContent = `${(match.similarity * 100).toFixed(2)}% match`;
    previewTextElement.textContent = match.fullText;
}

function renderResults(data) {
    resultsElement.innerHTML = data.matches.map((match, index) => `
        <article class="result-card" data-result-index="${index}" tabindex="0" role="button" aria-label="Open ${match.title}">
            <div class="result-rank">${index + 1}</div>
            <div class="result-body">
                <div class="result-topline">
                    <h3>${match.title}</h3>
                    <span>${(match.similarity * 100).toFixed(2)}% match</span>
                </div>
                <p>${match.snippet}...</p>
            </div>
        </article>
    `).join('');

    resultsElement.querySelectorAll('.result-card').forEach((element) => {
        const index = Number(element.dataset.resultIndex);
        const match = data.matches[index];

        element.addEventListener('click', () => showPreview(match));
        element.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showPreview(match);
            }
        });
    });

    if (data.matches.length > 0) {
        showPreview(data.matches[0]);
    }
}

async function loadContracts() {
    setStatus('Loading indexed contracts...');
    const response = await fetch('/api/contracts');
    const data = await response.json();
    renderContracts(data.contracts);
    setStatus('Contracts loaded. Enter a query to test semantic search.', 'success');
}

async function runSearch(query) {
    setStatus('Running semantic search...', 'neutral');
    resultsElement.innerHTML = '';

    const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Search failed.');
    }

    renderResults(data);
    setStatus(`Top result for "${data.query}" is ready.`, 'success');
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const query = queryInput.value.trim();

    if (!query) {
        setStatus('Enter a query before searching.', 'error');
        return;
    }

    try {
        await runSearch(query);
    } catch (error) {
        setStatus(error.message, 'error');
    }
});

sampleQueryButton.addEventListener('click', () => {
    queryInput.value = sampleQuery;
});

renderQueryPills();

loadContracts().catch((error) => {
    setStatus(error.message, 'error');
});