const express = require('express');
const router = express.Router();
const RequestType = require('../models/RequestType');

// GET /api/request-types
router.get('/', async (req, res) => {
  const requestTypes = await RequestType.find({ isActive: true });
  res.json(requestTypes);
});

// GET /api/request-types/:id
router.get('/:id', async (req, res) => {
  const requestType = await RequestType.findById(req.params.id);
  if (!requestType) return res.status(404).json({ error: 'Type non trouvé' });
  res.json(requestType);
});

// POST /api/request-types
router.post('/', async (req, res) => {
  const requestType = new RequestType(req.body);
  await requestType.save();
  res.status(201).json(requestType);
});

module.exports = router;
