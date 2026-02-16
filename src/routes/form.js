// routes/form.js
const express = require('express');
const router = express.Router();
const axios = require('axios'); // For making API calls
const Form = require('../models/form');

// Route to get countries from the external API
router.get('/countries', async (req, res) => {
  try {
    const response = await axios.get('https://restcountries.com/v3.1/all');
    const countries = response.data.map((country) => country.name.common);
    res.json(countries);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch countries' });
  }
});

// Route to save form data to MongoDB
router.post('/submit', async (req, res) => {
  const { firstName, lastName, email, country, state, city } = req.body;
  try {
    const formData = new Form({
      firstName,
      lastName,
      email,
      country,
      state,
      city,
    });
    await formData.save();
    res.json({ message: 'Form data saved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save form data' });
  }
});

module.exports = router;
