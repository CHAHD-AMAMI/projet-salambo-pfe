import mongoose from 'mongoose';

const actualiteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    publicationDebut: { type: Date, required: true },
    publicationFin: { type: Date, required: true },
    includeCollaborators: { type: Boolean, default: false },
    files: [{ type: String ,required: false}],
    description: { type: String, required: true } 
}, { timestamps: true });

const Actualite = mongoose.model('Actualite', actualiteSchema);
export default Actualite; 