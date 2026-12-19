/**
 * Generates a symmetric multiplication matrix from an array
 * of prime numbers, avoiding duplicate multiplication operations.
 *
 * @param {number[]} primes - A non-empty array of positive safe
 * integer operands whose squares remain within the safe integer range.
 * @returns {number[][]} An N × N multiplication matrix,
 * excluding row and column headers.
 * @throws {RangeError} If the input is not a non-empty array
 * or contains invalid or numerically unsafe operands.
 */
export function generateMultiplicationTable(primes) {

    // Largest integer operand whose square remains within
    // JavaScript's safe integer range.
    const MAX_SAFE_OPERAND = Math.floor(Math.sqrt(Number.MAX_SAFE_INTEGER));

    // Validate that the input is a non-empty array.
    if (!Array.isArray(primes) || primes.length === 0) {
        throw new RangeError('primes must be a non-empty array');
    }

    // Validate each operand to ensure that all multiplication
    // results remain within JavaScript's safe integer range.
    for (const prime of primes) {
        if (!Number.isSafeInteger(prime) || prime < 1 || prime > MAX_SAFE_OPERAND) {
            throw new RangeError(
                `All operands must be integers between 1 and ${MAX_SAFE_OPERAND}`
            );
        }
    }

    const n = primes.length;
    const table = [];

    for (let i = 0; i < n; i++) {
        const row = [];

        for (let j = 0; j < n; j++) {

            // Exploit matrix symmetry by reusing previously calculated
            // values below the diagonal, as a × b equals b × a.
            if (j < i) {
                row.push(table[j][i]);
            } else {
                row.push(primes[i] * primes[j]);
            }
        }

        table.push(row);
    }

    return table;
}