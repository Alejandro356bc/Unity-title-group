const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// GET /api/services -> all services, ordered
router.get('/', async (req, res) => {
  try {
    const services = await Service.find().sort({ order: 1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load services', error: err.message });
  }
});

// GET /api/services/:key -> single service by key
router.get('/:key', async (req, res) => {
  try {
    const service = await Service.findOne({ key: req.params.key });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load service', error: err.message });
  }
});

// POST /api/services -> create (basic admin use)
router.post('/', async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create service', error: err.message });
  }
});

// PUT /api/services/:key -> update
router.put('/:key', async (req, res) => {
  try {
    const service = await Service.findOneAndUpdate({ key: req.params.key }, req.body, {
      new: true,
      runValidators: true
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update service', error: err.message });
  }
});

// DELETE /api/services/:key
router.delete('/:key', async (req, res) => {
  try {
    const service = await Service.findOneAndDelete({ key: req.params.key });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete service', error: err.message });
  }
});

module.exports = router;
