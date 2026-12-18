import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generatePrimes } from './primeGenerator.js';

// Initialise the Express application.
const app = express();

// Resolve the directory containing the frontend files,
// independently of the current working directory.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicPath = path.join(__dirname, '..', 'public');

// Serve the frontend HTML, CSS and JavaScript files.
app.use(express.static(publicPath));

// Handle requests for the first N prime numbers.
app.get('/api/primes', (req, res) => {
    const n = Number(req.query.n);
    const primes = generatePrimes(n);
    res.json({ primes });
});

// Export the application separately from server startup
// so that it can be imported for integration testing.
export default app;