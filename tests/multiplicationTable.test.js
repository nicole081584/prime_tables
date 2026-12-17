import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateMultiplicationTable } from '../public/multiplicationTable.js';

// Test 1: Verify that the multiplication table is generated correctly for just 1 prime number.
test('Generates a correct multiplication table for 1 prime number', () => {
    const actual = generateMultiplicationTable([2]);
    const expected = [[4]];
    assert.deepEqual(actual, expected);
});

// Test 2: Verify that the multiplication table is generated correctly for 3 prime numbers.
test('Generates a correct multiplication table for 3 prime numbers', () => {
    const actual = generateMultiplicationTable([2, 3, 5]);
    const expected = [[4, 6, 10], [6, 9, 15], [10, 15, 25]];
    assert.deepEqual(actual, expected);
});
// Test 3: Verify that generating the multiplication matrix
// does not modify the original array of prime numbers.
test('Does not modify the original prime numbers array', () => {
    const primes = [2, 3, 5];
    const expected = [...primes];

    generateMultiplicationTable(primes);

    assert.deepEqual(primes, expected);
});
