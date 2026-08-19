const mongoose = require('mongoose');

const updatePriorities = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/rakshit-air-conditioners');
    console.log('Connected to DB');

    const collections = [
      'achievements', 'branches', 'clients', 'enquiries', 
      'products', 'projects', 'services', 'testimonials'
    ];

    for (const col of collections) {
      console.log(`Updating ${col}...`);
      const result = await mongoose.connection.db.collection(col).updateMany(
        { $or: [{ priority: null }, { priority: { $exists: false } }] },
        { $set: { priority: 999999 } }
      );
      console.log(`Updated ${result.modifiedCount} documents in ${col}.`);
    }

    console.log('Migration complete.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

updatePriorities();
