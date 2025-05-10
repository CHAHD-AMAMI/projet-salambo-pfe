import mongoose from 'mongoose';

// Define the folder schema
const folderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subFolders: [] // This will be populated after schema definition
});

// Set up the recursive structure after initial definition
folderSchema.add({
  subFolders: [folderSchema]
});
  
const modeleDossierSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  name: { type: String, required: true },
  folders: [folderSchema]
}, { timestamps: true });

export default mongoose.model('ModeleDossier', modeleDossierSchema);