import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // assuming you have a Client model
    required: true
  },
  dossierClientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DossierClient', // assuming you have a DossierClient model
    required: true
  },
  folderType: {
    type: String,
    enum: ['Comptabilité', 'Social', 'Fiscal', 'Administratif'],
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  filePath: {
    type: String,
    required: true
  }
});

export default mongoose.model('File', fileSchema);
