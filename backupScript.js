const mongoose = require('mongoose');

async function runBackup() {
  const remoteUri = 'mongodb://swarnalathadigitalraiz_db_user:ULzgFOfGilEpvbMd@ac-733ly26-shard-00-00.1tgx8wq.mongodb.net:27017,ac-733ly26-shard-00-01.1tgx8wq.mongodb.net:27017,ac-733ly26-shard-00-02.1tgx8wq.mongodb.net:27017/test?authSource=admin&replicaSet=atlas-11gx0u-shard-0&ssl=true';
  const localUri = 'mongodb://localhost:27017/rakshit-air-conditioners';

  console.log('Connecting to remote DB...');
  const remoteConn = await mongoose.createConnection(remoteUri).asPromise();
  
  console.log('Connecting to local DB...');
  const localConn = await mongoose.createConnection(localUri).asPromise();

  console.log('Fetching collections from remote DB...');
  const collections = await remoteConn.db.listCollections().toArray();
  
  for (const col of collections) {
    const colName = col.name;
    // skip system collections
    if (colName.startsWith('system.')) continue;
    
    console.log(`Processing collection: ${colName}`);
    
    const docs = await remoteConn.db.collection(colName).find({}).toArray();
    console.log(`Found ${docs.length} documents in ${colName}`);
    
    if (docs.length > 0) {
      console.log(`Clearing local collection: ${colName}...`);
      await localConn.db.collection(colName).deleteMany({});
      
      console.log(`Inserting ${docs.length} documents into local collection: ${colName}...`);
      await localConn.db.collection(colName).insertMany(docs);
    }
  }

  console.log('Backup and restoration complete!');
  await remoteConn.close();
  await localConn.close();
}

runBackup().catch(console.error);
