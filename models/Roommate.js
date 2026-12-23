const mongoose = require('mongoose');

const roommateSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  role: { type: String, enum: ['roommate', 'admin'], default: 'roommate' },
  pin: { type: String, default: null }, // শুধুমাত্র Admin-এর জন্য (এনক্রিপ্টেড)
  avatarUrl: { type: String, default: '' } // Cloudinary থেকে আসা ছবির লিংক
}, { timestamps: true });

module.exports = mongoose.model('Roommate', roommateSchema);
