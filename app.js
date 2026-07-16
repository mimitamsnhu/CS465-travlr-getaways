// Load environment variables at the very beginning
require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const cors = require('cors');
const passport = require('passport');

// Connect to database models
require('./app_server/models/db');
// Load passport configuration (must happen after database models are loaded)
require('./app_api/config/passport');

console.log(">>> [1] app.js FILE HAS STARTED LOADING");

const app = express();
const PORT = 3000;

const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

console.log(">>> [2] Routers have been imported");

// Parse JSON request bodies
app.use(express.json()); 

// Initialize passport middleware
app.use(passport.initialize());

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

// --- Customer-Facing Website Routes ---

// Default Home Page Route (Fixed to render 'index')
app.get('/', (req, res) => {
    res.render('index');
});

// Rooms Route
app.get('/rooms', (req, res) => {
    res.render('rooms');
});

// Meals Route
app.get('/meals', (req, res) => {
    res.render('meals');
});

// News Route
app.get('/news', (req, res) => {
    res.render('news');
});

// About Route
app.get('/about', (req, res) => {
    res.render('about');
});

// Contact Route
app.get('/contact', (req, res) => {
    res.render('contact');
});

// === CATCH UNAUTHORIZED JWT ERRORS ===
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    console.log(">>> [ERROR] Unauthorized request blocked by JWT middleware.");
    return res
      .status(401)
      .json({ "message": err.name + ": " + err.message });
  }
  next(err);
});

// Start the server
app.listen(PORT, () => {
    console.log(`>>> [8] Server is running at http://localhost:${PORT}`);
});