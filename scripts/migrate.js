const { MongoClient } = require('mongodb');

async function migrate() {
  const localUri = 'mongodb://localhost:27017/rakshit-air-conditioners';
  const remoteUri = 'mongodb://sherlaproperties_db_user:UF6cbv20fTPtLfuC@ac-bpcyyco-shard-00-00.xorihca.mongodb.net:27017,ac-bpcyyco-shard-00-01.xorihca.mongodb.net:27017,ac-bpcyyco-shard-00-02.xorihca.mongodb.net:27017/rakshit-air-conditioners?ssl=true&replicaSet=atlas-13a8zy-shard-0&authSource=admin&retryWrites=true&w=majority';

  console.log('Connecting to local DB...');
  const localClient = await MongoClient.connect(localUri);
  const localDb = localClient.db();

  console.log('Connecting to remote DB...');
  const remoteClient = await MongoClient.connect(remoteUri);
  const remoteDb = remoteClient.db();

  const collections = await localDb.listCollections().toArray();
  console.log(`Found ${collections.length} collections locally.`);

  for (const colInfo of collections) {
    const colName = colInfo.name;
    if (colName.startsWith('system.')) continue;

    console.log(`Migrating collection: ${colName}...`);
    const documents = await localDb.collection(colName).find({}).toArray();
    console.log(`Fetched ${documents.length} documents from ${colName}.`);

    if (documents.length > 0) {
      // Clear remote collection first
      await remoteDb.collection(colName).deleteMany({});
      // Insert documents
      await remoteDb.collection(colName).insertMany(documents);
      console.log(`Successfully migrated ${colName}.`);
    } else {
      console.log(`Collection ${colName} is empty, skipping.`);
    }
  }

  await localClient.close();
  await remoteClient.close();
  console.log('Migration complete!');
}

migrate().catch(console.error);
