const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB ডাটাবেস সফলভাবে যুক্ত হয়েছে!');
  } catch (error) {
    console.error('❌ ডাটাবেস কানেকশন ব্যর্থ:', error.message);
  }
};

module.exports = connectDB;
