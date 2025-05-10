import mongoose from 'mongoose';

const corbeilleSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true // e.g., 'modeleDossier', 'user', etc.
  },
  deletedData: {
    type: Object,
    required: true // store the full deleted object
  },
  deletedAt: {
    type: Date,
    default: Date.now
  },
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

export default mongoose.model('Corbeille', corbeilleSchema);
