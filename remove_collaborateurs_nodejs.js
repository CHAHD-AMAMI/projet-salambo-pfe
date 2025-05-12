// Node.js script to remove the 'collaborateurs' field from all documents in the groupedossiers collection
const { MongoClient } = require('mongodb');

// Connection URL and Database Name
const url = 'mongodb://localhost:27017';
const dbName = 'salambo'; // Database name set to salambo

async function removeCollaborateursField() {
  let client;

  try {
    // Connect to the MongoDB server
    client = new MongoClient(url);
    await client.connect();
    console.log('Connected successfully to MongoDB server');

    // Get the database and collection
    const db = client.db(dbName);
    const collection = db.collection('groupedossiers');

    // Count total documents
    const totalDocuments = await collection.countDocuments({});
    console.log(`Total documents in groupedossiers collection: ${totalDocuments}`);

    // Count documents with 'collaborateurs' field
    const documentsWithField = await collection.countDocuments({ collaborateurs: { $exists: true } });
    console.log(`Documents with 'collaborateurs' field: ${documentsWithField}`);

    // Remove the 'collaborateurs' field from all documents
    const result = await collection.updateMany(
      {}, // match all documents
      { $unset: { "collaborateurs": "" } } // remove the collaborateurs field
    );

    // Print the result
    console.log(`Modified ${result.modifiedCount} documents`);
    console.log('Operation completed successfully.');

    // Verify
    const remainingDocumentsWithField = await collection.countDocuments({ collaborateurs: { $exists: true } });
    console.log(`Remaining documents with 'collaborateurs' field: ${remainingDocumentsWithField}`);

  } catch (error) {
    console.error('An error occurred:', error);
  } finally {
    // Close the connection
    if (client) {
      await client.close();
      console.log('MongoDB connection closed');
    }
  }
}

// Run the function
removeCollaborateursField().catch(console.error); 