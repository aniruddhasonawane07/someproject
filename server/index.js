require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// --- Minimal Database Schema ---
// For now, we won't enforce a strict schema so we can be flexible with template designs
const templateSchema = new mongoose.Schema({
    name: String,
    category: String, // e.g., 'Festival', 'College', 'Business'
    defaultColors: Object,
    structure: String, // standard, modern-split, etc.
    thumbnailUrl: String
});
const Template = mongoose.model('Template', templateSchema);

// --- Routes ---
app.get('/api/templates', async (req, res) => {
    // In a real app, fetch from DB. For MVP, we'll return hardcoded to start fast.
    const mockTemplates = [
        { id: '1', name: 'Diwali Dhamaka', category: 'Festival', structure: 'classic',
          defaultColors: { bg: 'bg-festive-red', text: 'text-festive-gold', accent: 'bg-india-saffron' }},
        { id: '2', name: 'Tech Symposium', category: 'College', structure: 'modern',
          defaultColors: { bg: 'bg-india-blue', text: 'text-white', accent: 'bg-sky-400' }},
        { id: '3', name: 'Grand Opening', category: 'Business', structure: 'minimal',
          defaultColors: { bg: 'bg-white', text: 'text-gray-900', accent: 'bg-india-green' }},
    ];
    res.json(mockTemplates);
});

// Connect to Mongo (Optional for purely local MVP if you just want to test UI first)
// mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB Connected"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));