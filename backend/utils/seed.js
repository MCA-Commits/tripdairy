const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Destination = require('../models/Destination');
const { destinationsData } = require('./seedData');

dotenv.config();

const ensureSeedData = async (forceReset = false) => {
  const existingDestinations = await Destination.countDocuments();
  if (existingDestinations > 0 && !forceReset) {
    return { seeded: false };
  }

  if (forceReset) {
    await Destination.deleteMany({});
  }

  const createdDestinations = await Destination.insertMany(destinationsData);
  return { seeded: true, count: createdDestinations.length };
};

if (require.main === module) {
  connectDB()
    .then(async () => {
      const res = await ensureSeedData(true);
      console.log('Destinations seeded successfully:', res);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}

module.exports = { ensureSeedData };
