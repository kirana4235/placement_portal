const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config(); // This loads the .env file

const Internship = require('./models/Internship'); // Import the Internship model
const Placement = require('./models/Placement'); // Add this line
const Contact = require('./models/Contact');     // And this line
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// --- API Routes ---
app.get('/api/internships', async (req, res) => {
    try {
        const internships = await Internship.find();
           console.log('Database response:', internships); 
        res.json(internships);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching internships', error: err });
    }
});

// This is the NEW code that fetches from the database
app.get('/api/placements', async (req, res) => {
    try {
        const placements = await Placement.find(); // Fetches all documents from the 'placements' collection
        console.log('placement Response:', placements);
        res.json(placements); // Sends the data back to the browser
    } catch (err) {
        res.status(500).json({ message: 'Error fetching placements', error: err });
    }
});

// This is the NEW code that saves the message to the database
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newSubmission = new Contact({ name, email, message });
        await newSubmission.save(); // Saves the submission
        res.json({ success: true, message: 'Your message has been received!' });
    } catch (err) {
        console.error('Error saving contact form submission:', err);
        res.status(500).json({ success: false, message: 'An error occurred on the server.' });
    }
});

// --- Connect to DB and Start Server ---
// Add { tlsAllowInvalidCertificates: true } as the second argument
mongoose.connect(process.env.MONGODB_URI, { tlsAllowInvalidCertificates: true })
    .then(() => {
        console.log('MongoDB connected successfully.');
        // Only start the server if the database connection is successful
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => console.error('MongoDB connection error:', err));