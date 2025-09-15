const express = require('express');
const router = express.Router();
const Pizza = require('../models/Pizza');

// GET /api/pizzas - Return all pizzas
router.get('/', async (req, res) => {
  try {
    const pizzas = await Pizza.find({});
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pizzas' });
  }
});

module.exports = router;
