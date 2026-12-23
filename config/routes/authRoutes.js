const express = require('express');
const router = express.Router();
const Roommate = require('../../models/Roommate');

// সব রুমমেটের তালিকা দেখা
router.get('/roommates', async (req, res) => {
  try {
    const list = await Roommate.find().select('-pin');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// রুমমেট বা Admin লগইন / নতুন প্রোফাইল তৈরি
router.post('/login', async (req, res) => {
  const { name, role, pin } = req.body;
  try {
    let user = await Roommate.findOne({ name });
    if (!user) {
      user = await Roommate.create({ name, role: role || 'roommate', pin: role === 'admin' ? pin : null });
    } else if (role === 'admin' && user.pin !== pin) {
      return res.status(401).json({ error: 'ভুল Admin PIN!' });
    }
    res.json({ message: 'লগইন সফল!', user: { name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
