const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('./models/travlr');

const Trip = mongoose.model('trips');

// MongoDB connection string
const dbURI = 'mongodb://127.0.0.1/travlr';

// Connect to MongoDB
mongoose.connect(dbURI);

// Read trip data from trips.json
const trips = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'data', 'trips.json'), 'utf8')
);

const seedDatabase = async () => {
    try {
        // Delete existing trips to avoid duplicates
        await Trip.deleteMany({});
        console.log('Existing trips deleted');

        // Insert new trips from trips.json
        await Trip.insertMany(trips);
        console.log('Trips seeded successfully');
    } catch (err) {
        console.error('Seeding error:', err);
    } finally {
        mongoose.connection.close();
    }
};

seedDatabase();