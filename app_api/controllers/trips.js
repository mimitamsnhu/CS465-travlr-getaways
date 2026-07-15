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

// POST: /api/trips - Add a new trip
const tripsAdd = async (req, res) => {
    try {
        const newTrip = new Trip(req.body);
        const savedTrip = await newTrip.save();
        res.status(201).json(savedTrip);
    } catch (err) {
        console.error(">>> Mongoose Error when adding trip:", err);
        res.status(400).json(err);
    }
};

// PUT: /api/trips/:tripCode - Update an existing trip
const tripsUpdate = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { name: req.params.tripCode },
            req.body,
            { new: true }
        );
        if (!trip) {
            return res.status(404).json({ message: "Trip not found" });
        }
        res.status(200).json(trip);
    } catch (err) {
        res.status(400).json(err);
    }
};

// DELETE: /api/trips/:tripCode - Delete a trip
const tripsDelete = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({ name: req.params.tripCode });
        if (!trip) {
            return res.status(404).json({ message: "Trip not found" });
        }
        res.status(200).json({ message: "Trip deleted successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAdd,
    tripsUpdate,
    tripsDelete
};