import { generateMultiplicationTable } from './multiplicationTable.js';

// Supported input range, matching the API's validation rules.
const MAX_TABLE_SIZE = 100;

// References to the frontend elements used throughout the application.
const form = document.getElementById('prime-form');
const primeCount = document.getElementById('prime-count');
const generateButton = document.getElementById('generate-button');
const statusMessage = document.getElementById('status-message');
const errorMessage = document.getElementById('error-message');
const resultsSection = document.getElementById('results-section');
const tableContainer = document.getElementById('table-container');

/**
 * Retrieves the first N prime numbers from the backend API.
 *
 * @param {number} n - The number of prime numbers to retrieve.
 * @returns {Promise<number[]>} The array of generated prime numbers.
 * @throws {Error} If the request fails or the API returns an error.
 */
async function fetchPrimes(n) {
    const response = await fetch(`/api/primes?n=${n}`);

    // Handle unsuccessful HTTP responses, including non-JSON errors.
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
            errorData?.error || 'Unable to retrieve prime numbers.'
        );
    }

    const rawPrimes = await response.json();
    return rawPrimes.primes;
}
    
/**
 * Renders a multiplication matrix as an accessible HTML table,
 * including the prime numbers as row and column headers.
 *
 * @param {number[]} primes - The prime numbers used as table headers.
 * @param {number[][]} matrix - The calculated multiplication matrix.
 * @returns {void}
 */
function renderTable(primes, matrix) {
    const table = document.createElement('table');
    const caption = document.createElement('caption');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    caption.textContent = `Multiplication table for the first ${primes.length} prime number${primes.length === 1 ? '' : 's'}`;
    table.appendChild(caption);

    // Create the header row with a multiplication symbol
    // in the top-left corner.
    const headerRow = document.createElement('tr');
    const cornerCell = document.createElement('td');

    cornerCell.textContent = '×';
    headerRow.appendChild(cornerCell);

    // Create the column headers from the prime numbers.
    for (const prime of primes) {
        const header = document.createElement('th');

        header.scope = 'col';
        header.textContent = prime;

        headerRow.appendChild(header);
    }

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create each row using the corresponding prime number
    // as its header and the matrix values as its data cells.
    for (let i = 0; i < primes.length; i++) {
        const row = document.createElement('tr');
        const rowHeader = document.createElement('th');

        rowHeader.scope = 'row';
        rowHeader.textContent = primes[i];

        row.appendChild(rowHeader);

        for (const value of matrix[i]) {
            const cell = document.createElement('td');

            cell.textContent = value;
            row.appendChild(cell);
        }

        tbody.appendChild(row);
    }

    table.appendChild(tbody);

    // Replace any previous table with the newly generated table.
    tableContainer.replaceChildren(table);

    resultsSection.hidden = false;
}
/**
 * Handles submission of the prime number form.
 *
 * Validates the requested number of primes, retrieves them
 * from the API, generates the multiplication matrix and
 * displays the resulting table.
 *
 * Provides loading feedback and handles errors without
 * requiring the page to reload.
 *
 * @param {SubmitEvent} event - The form submission event.
 * @returns {Promise<void>}
 */
async function handleFormSubmit(event) {
    event.preventDefault();

    // Clear feedback from any previous request.
    statusMessage.textContent = '';
    errorMessage.textContent = '';

    // Hide previous results to avoid displaying outdated information.
    resultsSection.hidden = true;

    const n = primeCount.valueAsNumber;

    // Validate the input before sending a request to the API.
    if (!Number.isSafeInteger(n) || n < 1 || n > MAX_TABLE_SIZE) {
        errorMessage.textContent =
            `Please enter a whole number between 1 and ${MAX_TABLE_SIZE}.`;
        return;
    }

    // Prevent duplicate submissions while processing the request.
    generateButton.disabled = true;
    statusMessage.textContent = 'Generating multiplication table...';

    // Hide previous results to avoid displaying outdated information.
    resultsSection.hidden = true;

    try {
        const primes = await fetchPrimes(n);
        const matrix = generateMultiplicationTable(primes);

        renderTable(primes, matrix);

        // Confirm successful generation to the user.
        statusMessage.textContent =
            `Table generated successfully for ${n} prime number${n === 1 ? '' : 's'}.`;

    } catch (error) {
        // Display an error message if any stage of generation fails.
        statusMessage.textContent = '';
        errorMessage.textContent =
            error.message || 'Unable to generate the multiplication table.';

    } finally {
        // Restore the button regardless of success or failure.
        generateButton.disabled = false;
    }
}

// Register the form submission handler to support both
// clicking the Generate button and pressing Enter.
form.addEventListener('submit', handleFormSubmit);