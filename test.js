// test.js
require('dotenv').config();
const mongoose = require('mongoose');
const UserPreferences = require('./schema');

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    // Clean up for repeated runs (optional)
    await UserPreferences.deleteMany({});

    // Create a sample user
    const u = await UserPreferences.create({
      username: 'test_user_1',
      preferences: {
        theme: 'dark',
        language: 'en',
        notifications: { email: true, sms: false }
      }
    });

    console.log('Inserted:', u);

    // Query
    const found = await UserPreferences.findOne({ username: 'test_user_1' }).lean();
    console.log('Found:', found);

    await mongoose.disconnect();
    console.log('Disconnected');
  } catch (err) {
    console.error('Error:', err);
    await mongoose.disconnect();
  }
}

run();
