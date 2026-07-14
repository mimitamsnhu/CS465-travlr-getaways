const express = require('express');
const path = require('path');
const hbs = require('hbs');
require('./app_server/models/db');

const app = express();
const PORT = 3000;

// Import our new travel router
const travelRouter = require('./app_server/routes/travel');

// Import the API router                          // <-- ADDED (Week 5)
const apiRouter = require('./app_api/routes/index');   // <-- ADDED (Week 5)

// Set up the View Engine (Handlebars)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register partials (useful for modular HBS files like headers/footers)
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Serve static files (CSS, images, JS) from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Register our route
app.use('/travel', travelRouter);

// Register the API routes                        // <-- ADDED (Week 5)
app.use('/api', apiRouter);                            // <-- ADDED (Week 5)

// Default route
app.get('/', (req, res) => {
    res.render('travel');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});