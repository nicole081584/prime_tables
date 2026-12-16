import { generatePrimes } from '../src/primeGenerator.js';

/**
 * Measures the execution time required to generate the first n primes.
 *
 * @param {number} n - The number of prime numbers to generate.
 * @returns {{n: number, time: number, count: number, lastPrime: number}}
 * An object containing the requested number of primes, execution time
 * in milliseconds, actual number generated and the largest prime.
 * @throws {RangeError} If n is not a positive safe integer.
 */
function measurePrimeGeneration(n) {
    // Validate the input to ensure that n is a positive integer.
    if (n < 1) {
        throw new RangeError('Input must be a positive integer.');
    }
    // Measure only the execution time of the prime generation algorithm.
    const start = performance.now();
    const primes = generatePrimes(n);
    const end = performance.now();

    // Collect result information outside the timed section.
    return {
        n,
        time: end - start,
        count: primes.length,
        lastPrime: primes[primes.length - 1]
    };
}
// Define increasing input sizes to evaluate how the
// prime generation algorithm scales.
const inputSizes = [100, 1000, 10000, 100000];

for (const size of inputSizes) {
    try {
        const result = measurePrimeGeneration(size);

        console.log(
            `Generated ${result.count} primes up to ${result.lastPrime} in ${result.time.toFixed(4)} ms.`
        );
    } catch (error) {
        // Report failed benchmark executions and identify
        // the input size responsible for the failure.
        console.error(`Error generating primes for n=${size}:`, error.message);
        process.exitCode = 1;
    }
}