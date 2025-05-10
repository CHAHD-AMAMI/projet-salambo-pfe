import mongoose from 'mongoose';

// Define the schema for the log
const logSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },  // The log message
    type: { type: String, enum: ['error', 'info', 'warning'], required: true }, // Type of log (error, info, etc.)
    timestamp: { type: Date, default: Date.now },  // Timestamp of when the log was created
    additionalData: { type: mongoose.Schema.Types.Mixed },  // Any additional data related to the log (e.g., error details)
  },
  { timestamps: true }  // Adds createdAt and updatedAt fields automatically
);

const Log = mongoose.model('Log', logSchema);

export default Log;
