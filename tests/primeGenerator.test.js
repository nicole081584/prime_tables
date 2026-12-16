import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generatePrimes } from '../src/primeGenerator.js';

// Verify that the generator handles the smallest valid input
// and correctly identifies 2 as the first prime number.
test('Generates the first prime number when n is 1', () => {
    const actual = generatePrimes(1);
    const expected = [2];

    assert.deepEqual(actual, expected);
});
// Verify that multiple primes are generated in ascending order,
// including the exclusion of odd composite numbers such as 9.
test('Generates the first 5 prime numbers when n is 5', () => {
    const actual = generatePrimes(5);
    const expected = [2, 3, 5, 7, 11];

    assert.deepEqual(actual, expected);
});