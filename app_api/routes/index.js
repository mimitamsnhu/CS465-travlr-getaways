const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Configure JWT middleware to validate incoming tokens
const auth = jwt({
  secret: process.env.JWT_SECRET,
  userProperty: 'payload',
  algorithms: ['HS256'] // Explicitly declare the encryption algorithm
});

// Public Authentication Routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Define API routes for Trips
router
    .route('/trips')
    .get(tripsController.tripsList)         // Public: Anyone can view trips
    .post(auth, tripsController.tripsAdd);   // Protected: Must pass 'auth' middleware

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)                     // Public: Anyone can view a trip
    .put(auth, tripsController.tripsUpdate)                    // Protected: Must pass 'auth' middleware
    .delete(auth, tripsController.tripsDelete);                // Protected: Must pass 'auth' middleware

module.exports = router;