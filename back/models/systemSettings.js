import mongoose from 'mongoose';

const systemSettingsSchema = new mongoose.Schema({
  isMaintenanceMode: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model('SystemSettings', systemSettingsSchema);
