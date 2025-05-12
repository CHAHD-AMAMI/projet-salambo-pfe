// MongoDB script to remove the 'collaborateurs' and 'dossiers' fields from all documents in the groupedossiers collection
// To run this script: 
// mongo mongodb://localhost:27017/salambo remove_collaborateurs_field.js

// Connect to the database
db = db.getSiblingDB('salambo');

print('Starting to remove collaborateurs and dossiers fields from groupedossiers collection...');

// Count documents before update
const totalDocuments = db.groupedossiers.countDocuments({});
print(`Total documents in groupedossiers collection: ${totalDocuments}`);

// Count documents with 'collaborateurs' field
const documentsWithCollaborateursField = db.groupedossiers.countDocuments({ collaborateurs: { $exists: true } });
print(`Documents with 'collaborateurs' field: ${documentsWithCollaborateursField}`);

// Count documents with 'dossiers' field
const documentsWithDossiersField = db.groupedossiers.countDocuments({ dossiers: { $exists: true } });
print(`Documents with 'dossiers' field: ${documentsWithDossiersField}`);

// Remove both fields from all documents
const result = db.groupedossiers.updateMany(
  {}, // match all documents
  { $unset: { "collaborateurs": "", "dossiers": "" } } // remove both fields
);

// Print the result
print(`Modified ${result.modifiedCount} documents`);
print('Operation completed successfully.');

// Verify
const remainingDocumentsWithCollaborateursField = db.groupedossiers.countDocuments({ collaborateurs: { $exists: true } });
print(`Remaining documents with 'collaborateurs' field: ${remainingDocumentsWithCollaborateursField}`);

const remainingDocumentsWithDossiersField = db.groupedossiers.countDocuments({ dossiers: { $exists: true } });
print(`Remaining documents with 'dossiers' field: ${remainingDocumentsWithDossiersField}`); 