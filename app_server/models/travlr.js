const mongoose = require('mongoose');

// Define the Trip schema with validation
const tripSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 100
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 500
  }
});

// Compile the model
const Trip = mongoose.model('trips', tripSchema);
module.exports = Trip;
