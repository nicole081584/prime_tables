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
// Test 4: Verify that sparse arrays are rejected to prevent
// missing operands from producing NaN multiplication results.
test('Throws a RangeError when input contains empty array slots', () => {
    assert.throws(() => generateMultiplicationTable([2, , 5]), RangeError);
});
// Test 5: Verify that the generator rejects inputs that are integers but not arrays, 
// as the multiplication table requires an array of prime numbers.
test('Throws a RangeError when input is an integer but not in an array', () => {
    assert.throws(() => generateMultiplicationTable(5), RangeError);
});
// Test 6: Verify that the generator rejects empty arrays.
test('Throws a RangeError when input is an empty array', () => {
    assert.throws(() => generateMultiplicationTable([]), RangeError);
});
// Test 7: Verify that the generator rejects a zero in an array of prime numbers, 
// as zero is not a prime number.
test('Throws a RangeError when input contains zero', () => {
    assert.throws(() => generateMultiplicationTable([0]), RangeError);
});
// Test 8: Verify that the generator rejects negative numbers in an array of prime numbers, 
// as negative numbers are not prime.
test('Throws a RangeError when input contains negative numbers', () => {
    assert.throws(() => generateMultiplicationTable([2, -3, 5]), RangeError);
});
// Test 9: Verify that the generator rejects decimal numbers in an array of prime numbers, 
// as decimal numbers are not prime.
test('Throws a RangeError when input contains decimal numbers', () => {
    assert.throws(() => generateMultiplicationTable([2, 3.5, 5]), RangeError);
});
// Test 10: Verify that the generator rejects strings in an array of prime numbers.
test('Throws a RangeError when input contains strings', () => {
    assert.throws(() => generateMultiplicationTable([2, "3", 5]), RangeError);
});
// Test 11: Verify that the first integer whose square exceeds
// Number.MAX_SAFE_INTEGER is rejected to prevent precision loss.
test('Throws a RangeError when multiplication exceeds the safe integer range', () => {
    const unsafeOperand = Math.floor(Math.sqrt(Number.MAX_SAFE_INTEGER)) + 1;

    assert.throws(
        () => generateMultiplicationTable([unsafeOperand]),
        RangeError
    );
});
// Test 12: Verify that the largest integer operand whose
// square remains within the safe integer range is accepted.
test('Generates a correct matrix at the maximum safe operand boundary', () => {
    const safeOperand = Math.floor(Math.sqrt(Number.MAX_SAFE_INTEGER));
    const actual = generateMultiplicationTable([safeOperand]);
    const expected = [[9007199136250225]];

    assert.deepEqual(actual, expected);
});