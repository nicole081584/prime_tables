# Prime Tables

A browser-based application that generates a multiplication table for the first N prime numbers. It uses JavaScript, Node.js and Express, with a frontend built using HTML, CSS and vanilla JavaScript.

## How to run the application

### Prerequisites

Node.js and npm (developed and tested using Node.js v22.13.0).

### Installation and startup

Clone the repository, install the dependencies and start the server:

```bash
git clone https://github.com/nicole081584/prime_tables.git
cd prime_tables
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in a web browser. Enter a whole number between 1 and 100 and select **Generate table**. The default value is 10.

To stop the server, press `Ctrl+C` in the terminal.

## Testing

Run the automated tests and coverage report using Node.js's built-in test runner:

```bash
npm test
npm run test:coverage
```

All 44 unit and integration tests passed, including a performance test requiring 10,000 primes to be generated in under one second. The three tested application modules achieved 100% line and function coverage, with branch coverage ranging from 93.33% to 100%. Manual testing also covered table generation, keyboard navigation and recovery from invalid input.

## What I'm pleased with

I am particularly pleased with the optimisations in the two core modules. For prime generation, I reduced unnecessary computations by considering only odd candidates after 2, using previously identified primes as divisors and limiting divisibility checks to the square root of each candidate. For the multiplication table, I exploited symmetry to eliminate almost half of the multiplication operations for larger tables.

I am also pleased that I considered JavaScript's numerical limitations and used the square root of `Number.MAX_SAFE_INTEGER` to establish a safe upper boundary for multiplication operands.

Finally, I found Test-Driven Development (TDD) particularly suited to my way of working, as it naturally divided the project into smaller, manageable stages and encouraged incremental Git commits.

## What I would do with more time

I would benchmark prime generation, matrix generation and browser rendering more thoroughly to establish their practical limitations in terms of execution time and memory consumption. I would also investigate alternative prime generation algorithms, such as the Sieve of Eratosthenes, and compare their performance with my current implementation. This would help establish a more evidence-based application limit than the current maximum of 100 primes.

To improve usability, I would introduce scrolling within the table container, keep row and column headers visible and implement a responsive layout suitable for mobile devices.

## Use of AI

Without AI assistance, I would probably have opted for a simpler console-based application that fulfilled the same functional requirements. AI helped me implement a more presentable browser-based interface, particularly by speeding up the development of the HTML, styling and frontend JavaScript. It also assisted with code documentation, debugging and code reviews, allowing me to focus on design decisions, core algorithm development, application functionality and automated testing.
