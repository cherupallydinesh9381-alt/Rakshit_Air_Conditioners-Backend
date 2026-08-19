const mongoose = require('mongoose');

async function testConnection() {
  const remoteUri = 'mongodb://swarnalathadigitalraiz_db_user:ULzgFOfGilEpvbMd@ac-733ly26-shard-00-00.1tgx8wq.mongodb.net:27017,ac-733ly26-shard-00-01.1tgx8wq.mongodb.net:27017,ac-733ly26-shard-00-02.1tgx8wq.mongodb.net:27017/?authSource=admin&replicaSet=atlas-11gx0u-shard-0&ssl=true';
  console.log('Attempting to connect to remote DB...');
  
  try {
    const conn = await mongoose.createConnection(remoteUri).asPromise();
    console.log('Successfully connected to remote DB!');
    
    // Get list of databases to see what database to use
    const admin = conn.db.admin();
    const dbs = await admin.listDatabases();
    console.log('Available databases:', dbs.databases.map(db => db.name).join(', '));
    
    await conn.close();
  } catch (err) {
    console.error('Connection failed:', err.message);
  }
}

testConnection();
