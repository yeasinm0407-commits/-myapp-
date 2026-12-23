const express = require('express');
const router = express.Router();
const Roster = require('../../models/Roster');

router.get('/', async (req, res) => {
  try {
    const roster = await Roster.find();
    res.json(roster);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:day', async (req, res) => {
  try {
    const updated = await Roster.findOneAndUpdate(
      { day: req.params.day },
      req.body,
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
