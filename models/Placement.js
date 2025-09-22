// models/Placement.js
const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    package: { type: String, required: true },
});

const Placement = mongoose.model('Placement', placementSchema);

module.exports = Placement;