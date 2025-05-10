import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const groupeDossierSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  collaborateurs: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User (collaborators)
  }],
}, { timestamps: true });

const GroupeDossier = model('GroupeDossier', groupeDossierSchema);
export default GroupeDossier;