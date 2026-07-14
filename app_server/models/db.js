const mongoose = require('mongoose');

// Load the Trip model (this registers the schema)
require('./travlr');

// MongoDB connection
const dbURI = 'mongodb://127.0.0.1/travlr';

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
    console.log(`Mongoose connection error: ${err}`);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});