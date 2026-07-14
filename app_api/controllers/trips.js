const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: /api/trips - Returns all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        res.status(200).json(trips);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET: /api/trips/:tripCode - Returns a single trip
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({ name: req.params.tripCode });
        if (!trip) {
            return res.status(404).json({ message: "Trip not found" });
        }
        res.status(200).json(trip);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};