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