import mongoose from 'mongoose';

const platformSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    site: { type: String, required: false },
    description: { type: String, required: true },
}, { timestamps: true });

const Platform = mongoose.model('Platform', platformSchema);
export default Platform;
