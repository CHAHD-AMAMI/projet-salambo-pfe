import mongoose from "mongoose";

const factureSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filePath: { type: String, required: true },
    originalName: { type: String, required: true }, // le nom original (affiché)
    storedName: { type: String, required: true },

       // le nom réel du fichier sur disque
  }, { timestamps: true });
const Facture = mongoose.model("Facture", factureSchema);

export default Facture ;
