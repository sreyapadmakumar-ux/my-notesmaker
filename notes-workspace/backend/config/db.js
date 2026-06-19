const mongoose = require('mongoose');
const dns = require('dns');

// Force Node to look up IPv4 addresses directly instead of asking your router
dns.setDefaultResultOrder('ipv4first');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`📡 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Connection Failure: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;