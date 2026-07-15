const express = require('express');
const path = require('path');
const hbs = require('hbs');
const cors = require('cors');
require('./app_server/models/db');

console.log(">>> [1] app.js FILE HAS STARTED LOADING");

const app = express();
const PORT = 3000;

const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

console.log(">>> [2] Routers have been imported");

// Parse JSON request bodies
app.use(express.json());                    // <-- ADD THIS LINE

// Set up the View Engine (Handlebars)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register partials
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Serve static files (CSS, images, JS) from the public directory
app.use(express.static(path.join(__dirname, 'public')));

console.log(">>> [3] Static files and view engine configured");

// === FORCEFUL CORS HANDLER ===
app.use((req, res, next) => {
  console.log(`>>> [4] Incoming request: ${req.method} ${req.url} from origin: ${req.headers.origin}`);
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    console.log(">>> [5] Handling OPTIONS preflight request");
    return res.sendStatus(200);
  }
  next();
});

console.log(">>> [6] CORS middleware has been registered");

// Register routes
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

console.log(">>> [7] Routes have been registered");

// Default route
app.get('/', (req, res) => {
    res.render('travel');
});

// Start the server
app.listen(PORT, () => {
    console.log(`>>> [8] Server is running at http://localhost:${PORT}`);
});