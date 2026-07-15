const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Define API routes
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAdd);

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdate)
    .delete(tripsController.tripsDelete);

module.exports = router;