// test.js
require('dotenv').config();
const mongoose = require('mongoose');
const UserPreferences = require('./schema');

async function main(){
  try{
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    // Clean up for repeated runs (optional)
    // await UserPreferences.deleteMany({});

    // Insert sample doc
    const user = new UserPreferences({
      username: 'alice123',
      // preferences omitted to test defaults
    });

    const saved = await user.save();
    console.log('Saved:', saved);

    // Find
    const found = await UserPreferences.findOne({ username: 'alice123' }).lean();
    console.log('Found:', found);

    await mongoose.disconnect();
  } catch (err){
    console.error(err);
    process.exit(1);
  }
}

main();
