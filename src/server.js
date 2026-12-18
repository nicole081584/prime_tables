import app from './app.js';

// Define the port on which the HTTP server will listen.
const PORT = 3000;

// Start the configured Express application.
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});