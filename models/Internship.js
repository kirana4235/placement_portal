const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    stipend: { type: String, required: true },
});

const Internship = mongoose.model('Internship', internshipSchema);

module.exports = Internship;