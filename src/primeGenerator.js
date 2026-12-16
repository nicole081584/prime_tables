/**
 * Generates the first n prime numbers in ascending order
 * using trial division with previously identified primes.
 *
 * @param {number} n - The number of prime numbers to generate.
 * @returns {number[]} An array containing the first n prime numbers.
 * @throws {RangeError} If n is less than 1, as at least one prime number must be requested.
 */
export function generatePrimes(n) {

 // Validate the input to ensure that n is a positive safe integer.
if (!Number.isSafeInteger(n) || n < 1) {
    throw new RangeError('n must be a positive safe integer');
}
    // Initialise with 2, as it is the only even prime number.
    const primeNumbers = [2];

    // Start with 3 so that only odd candidates need to be considered.
    let nextCandidate = 3;

    while (primeNumbers.length < n) {
        // Assume each new candidate is prime until proven otherwise.
        let isPrime = true;

        for (const prime of primeNumbers) {
            // No further divisibility checks are required beyond
            // the square root of the candidate. Comparing squares
            // avoids calculating the square root explicitly.
            if (prime * prime > nextCandidate) {
                break;
            }

            // If a known prime divides the candidate exactly,
            // the candidate is composite and testing can stop.
            else if (nextCandidate % prime === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            primeNumbers.push(nextCandidate);
        }

        // Skip even numbers, as they cannot be prime.
        nextCandidate += 2;
    }

    return primeNumbers;
} 