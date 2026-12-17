/**
 * Generates a symmetric multiplication matrix from an array
 * of prime numbers, avoiding duplicate multiplication operations.
 *
 * @param {number[]} primes - The prime numbers to multiply.
 * @returns {number[][]} An N × N multiplication matrix,
 * excluding row and column headers.
 */
export function generateMultiplicationTable(primes) {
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