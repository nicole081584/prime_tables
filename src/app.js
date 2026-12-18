import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generatePrimes } from './primeGenerator.js';

// Initialise the Express application.
const app = express();

// Limit the number of primes requested through the API
// to keep the multiplication table at a manageable size.
const MAX_TABLE_SIZE = 100;

// Resolve the directory containing the frontend files,
// independently of the current working directory.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicPath = path.join(__dirname, '..', 'public');

// Serve the frontend HTML, CSS and JavaScript files.
app.use(express.static(publicPath));

/**
 * Handles GET requests for the first N prime numbers.
 *
 * Validates the query parameter and enforces the application's
 * permitted input range before calling the prime generator.
 *
 * @param {import('express').Request} req - The HTTP request
 * containing the query parameter n.
 * @param {import('express').Response} res - The HTTP response.
 * @returns {import('express').Response} HTTP 200 with the generated
 * prime numbers, or HTTP 400 with an error message for invalid input.
 */
app.get('/api/primes', (req, res) => {
    const rawN = req.query.n;

    // Ensure that n is supplied as a single string containing only digits.
    if (typeof rawN !== 'string' || !/^[0-9]+$/.test(rawN)) {
        return res.status(400).json({
            error: `n must be an integer between 1 and ${MAX_TABLE_SIZE}`
        });
    }

    const n = Number(rawN);

    // Enforce the application's supported input range
    // before calling the prime generator.
    if (!Number.isSafeInteger(n) || n < 1 || n > MAX_TABLE_SIZE) {
        return res.status(400).json({
            error: `n must be an integer between 1 and ${MAX_TABLE_SIZE}`
        });
    }

    // Generate the requested prime numbers and return them as JSON.
    const primes = generatePrimes(n);

    return res.status(200).json({ primes });
});

// Export the application separately from server startup
// so that it can be imported for integration testing.
export default app;