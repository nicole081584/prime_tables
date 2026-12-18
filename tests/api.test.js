import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

let server;
let baseUrl;

// Start the Express application before running the tests.
// Port 0 allows the operating system to assign an available
// port, avoiding conflicts with the development server.
before(async () => {
    server = await new Promise((resolve, reject) => {
        const instance = app.listen(0, '127.0.0.1', () => {
            resolve(instance);
        });

        instance.once('error', reject);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

// Test 1: Verify that a valid request returns HTTP 200
// and the correct prime numbers in JSON format.
test('Returns the first 5 prime numbers for a valid request', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=5`);

    assert.equal(response.status, 200);

    const actual = await response.json();
    const expected = {
        primes: [2, 3, 5, 7, 11]
    };

    assert.deepEqual(actual, expected);
});
// Test 2: Verify that the minimum n value is handled correctly.
test('Returns the first 1 prime number for a valid request', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=1`);

    assert.equal(response.status, 200);

    const actual = await response.json();
    const expected = {
        primes: [2]
    };

    assert.deepEqual(actual, expected);
});
// Test 3: Verify that the maximum n value is handled correctly.
test('Returns the first 100 prime numbers for a valid request', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=100`);

    assert.equal(response.status, 200);

    const actual = await response.json();

    assert.equal(actual.primes.length, 100);
    assert.equal(actual.primes.at(-1), 541);
});
// Test 4: Verify that a request without the required n parameter
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is missing', async () => {
    const response = await fetch(`${baseUrl}/api/primes`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 5: Verify that a request with an empty n parameter
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is empty', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 6: Verify that a request with the n parameter zero 
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is zero', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=0`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 7: Verify that a request where the n parameter is negative 
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is negative', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=-5`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 8: Verify that a request where the n parameter is a decimal number
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is a decimal number', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=3.5`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 9: Verify that a request where the n parameter is a non-numeric string
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is a non-numeric string', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=abc`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 10: Verify that a request where the n parameter is above the maximum allowed value (100)
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is above the maximum allowed value', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=101`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});
// Test 11: Verify that a request where the n parameter is repeated multiple times in the query string
// returns HTTP 400 and a meaningful JSON error message.
test('Returns HTTP 400 when the n parameter is repeated multiple times', async () => {
    const response = await fetch(`${baseUrl}/api/primes?n=5&n=10`);

    assert.equal(response.status, 400);

    const actual = await response.json();
    const expected = {
        error: 'n must be an integer between 1 and 100'
    };

    assert.deepEqual(actual, expected);
});

// Close the HTTP server after all tests have finished
// to release resources and allow the test process to exit.
after(async () => {
    if (server) {
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) {
                    reject(error);
                } else {
                    resolve();
                }
            });
        });
    }
});