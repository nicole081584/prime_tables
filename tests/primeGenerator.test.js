import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generatePrimes } from '../src/primeGenerator.js';

// Test 1: Verify that the generator handles the smallest valid input
// and correctly identifies 2 as the first prime number.
test('Generates the first prime number when n is 1', () => {
    const actual = generatePrimes(1);
    const expected = [2];

    assert.deepEqual(actual, expected);
});
// Test 2: Verify that multiple primes are generated in ascending order,
// including the exclusion of odd composite numbers such as 9.
test('Generates the first 5 prime numbers when n is 5', () => {
    const actual = generatePrimes(5);
    const expected = [2, 3, 5, 7, 11];

    assert.deepEqual(actual, expected);
});
// Test 3: Verify that the generator correctly identifies the first 10 
// prime numbers in ascending order
test('Generates the first 10 prime numbers when n is 10', () => {
    const actual = generatePrimes(10);
    const expected = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

    assert.deepEqual(actual, expected);
});
// Test 4: Verify that the generator can handle a larger input and 
// identifies the first 100 prime numbers in ascending order
test('Generates the first 100 prime numbers when n is 100', () => {
    const actual = generatePrimes(100);
    const expected = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
                    31, 37, 41, 43, 47, 53, 59, 61, 67, 71,
                    73, 79, 83, 89, 97, 101, 103, 107, 109, 113,
                    127, 131, 137, 139, 149, 151, 157, 163, 167, 173,
                    179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 
                    233, 239, 241, 251, 257, 263, 269, 271, 277, 281,
                    283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 
                    353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 
                    419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 
                    467, 479, 487, 491, 499, 503, 509, 521, 523, 541];
    assert.deepEqual(actual, expected);
});
// Test 5: Verify that the generator rejects zero because
// at least one prime number must be requested.
test('Throws a RangeError when n is 0', () => {
    assert.throws(() => generatePrimes(0), RangeError);
}); 
// Test 6: Verify that the generator rejects negative numbers because
// at least one prime number must be requested.
test('Throws a RangeError when n is negative', () => {
    assert.throws(() => generatePrimes(-5), RangeError);
}); 
// Test 7: Verify that the generator rejects decimal numbers
// because the number of requested primes must be a whole number.
test('Throws a RangeError when n is a decimal', () => {
    assert.throws(() => generatePrimes(2.5), RangeError);
}); 
// Test 8: Verify that non-numeric strings are rejected
// because the generator requires a numerical input.
test('Throws a RangeError when n is a non-numeric string', () => {
    assert.throws(() => generatePrimes('hello'), RangeError);
}); 
// Test 9: Verify that empty strings are rejected rather
// than implicitly converted into a numerical value.
test('Throws a RangeError when n is an empty string', () => {
    assert.throws(() => generatePrimes(''), RangeError);
}); 
// Test 10: Verify that numeric strings are rejected because
// the generator requires a number rather than a string.
test('Throws a RangeError when n is a numeric string', () => {
    assert.throws(() => generatePrimes('5'), RangeError);
}); 
// Test 11: Verify that null is rejected as it is not a numeric value.
test('Throws a RangeError when n is null', () => {
    assert.throws(() => generatePrimes(null), RangeError);
});
// Test 12: Verify that NaN is rejected because it does not
// represent a valid integer.
test('Throws a RangeError when n is NaN', () => {
    assert.throws(() => generatePrimes(NaN), RangeError);
});
// Test 13: Verify that Infinity is rejected to prevent
// unbounded execution of the prime generation algorithm.
test('Throws a RangeError when n is Infinity', () => {
    assert.throws(() => generatePrimes(Infinity), RangeError);
});
// Test 14: Verify that integers exceeding JavaScript's safe integer
// range are rejected to prevent numerical precision issues.
test('Throws a RangeError when n exceeds the safe integer range', () => {
    assert.throws(
        () => generatePrimes(Number.MAX_SAFE_INTEGER + 1),
        RangeError
    );
});
// Test 15: Verify that boolean values are rejected rather than
// implicitly converted into numbers.
test('Throws a RangeError when n is a boolean', () => {
    assert.throws(() => generatePrimes(true), RangeError);
});
// Test 16: Verify that objects are rejected because they
// are not valid integer inputs.
test('Throws a RangeError when n is an object', () => {
    assert.throws(() => generatePrimes({}), RangeError);
});
// Test 17: Verify that symbols are rejected with a RangeError
// without attempting an incompatible numerical comparison.
test('Throws a RangeError when n is a symbol', () => {
    assert.throws(() => generatePrimes(Symbol()), RangeError);
});
// Test 18: Verify that omitting the required argument results
// in a RangeError rather than an unexpected result.
test('Throws a RangeError when n is undefined', () => {
    assert.throws(() => generatePrimes(), RangeError);
});
// Test 19: Verify that values exceeding the maximum are rejected.
test('Throws a RangeError when n exceeds the maximum', () => {
    assert.throws(() => generatePrimes(100001), RangeError);
});
// Test 20: Verify that the algorithm generates 10,000 primes correctly
// within a generous performance threshold, allowing for
// differences in hardware and runtime conditions.
test('Generates 10000 prime numbers within 1000 ms', () => {
    const n = 10000;
    const maxExecutionTime = 1000;

    // Measure only the execution time of the prime generator.
    const start = performance.now();
    const primes = generatePrimes(n);
    const executionTime = performance.now() - start;

    // Verify the number of generated primes and the final prime.
    assert.equal(primes.length, n);
    assert.equal(primes[primes.length - 1], 104729);

    // Verify that execution meets the performance requirement.
    assert.ok(
        executionTime < maxExecutionTime,
        `Prime generation took ${executionTime.toFixed(2)} ms, exceeding the performance threshold.`
    );
});
// Test 21: Verify that the generator accepts the maximum supported input
// and returns the correct number of primes and expected final prime.
test('Generates 100000 primes at the maximum supported input', () => {
    const actual = generatePrimes(100000);

    assert.equal(actual.length, 100000);
    assert.equal(actual[actual.length - 1], 1299709);
});