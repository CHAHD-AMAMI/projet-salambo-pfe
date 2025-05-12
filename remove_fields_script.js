// Script to remove collaborateurs and dossiers fields from the groupedossiers collection
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/salambo';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Count documents before update
      const totalCount = await mongoose.connection.db.collection('groupedossiers')
        .countDocuments({});
      console.log(`Total documents in groupedossiers collection: ${totalCount}`);
      
      // Count documents with 'collaborateurs' field
      const docsWithCollaborateurs = await mongoose.connection.db.collection('groupedossiers')
        .countDocuments({ collaborateurs: { $exists: true } });
      console.log(`Documents with 'collaborateurs' field: ${docsWithCollaborateurs}`);
      
      // Count documents with 'dossiers' field
      const docsWithDossiers = await mongoose.connection.db.collection('groupedossiers')
        .countDocuments({ dossiers: { $exists: true } });
      console.log(`Documents with 'dossiers' field: ${docsWithDossiers}`);
      
      // If fields still exist, remove them
      if (docsWithCollaborateurs > 0 || docsWithDossiers > 0) {
        console.log("Removing fields...");
        // Remove fields from all documents
        const result = await mongoose.connection.db.collection('groupedossiers')
          .updateMany({}, { $unset: { collaborateurs: "", dossiers: "" } });
        
        console.log(`Modified ${result.modifiedCount} documents`);
        
        // Verify
        const remainingCollaborateurs = await mongoose.connection.db.collection('groupedossiers')
          .countDocuments({ collaborateurs: { $exists: true } });
        console.log(`Remaining documents with 'collaborateurs' field: ${remainingCollaborateurs}`);
        
        const remainingDossiers = await mongoose.connection.db.collection('groupedossiers')
          .countDocuments({ dossiers: { $exists: true } });
        console.log(`Remaining documents with 'dossiers' field: ${remainingDossiers}`);
      } else {
        console.log("No fields to remove.");
      }
      
      // Print all documents
      console.log("\nAll documents:");
      const allDocs = await mongoose.connection.db.collection('groupedossiers').find({}).toArray();
      allDocs.forEach((doc, index) => {
        console.log(`Document ${index + 1}:`);
        console.log(JSON.stringify(doc, null, 2));
        console.log('----------------------------------');
      });
      
    } catch (error) {
      console.error('Error:', error);
    } finally {
      // Close connection
      await mongoose.connection.close();
      console.log('MongoDB connection closed');
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  }); 