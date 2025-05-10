import mongoose from "mongoose";
import GroupeDossier from "./groupeDossierModel.js";
import fs from 'fs';

// Debug: Check if groupeDossierModel.js exists
console.log('Checking if groupeDossierModel.js exists:', fs.existsSync('./groupeDossierModel.js'));

const affectationSchema = new mongoose.Schema({
    groupeDossier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "GroupeDossier",
        required: true,
    },
    assignedDossiers: [{
        dossierId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DossierClient",
            required: true,
        }
    }],
    collaborateur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    fonction: {
        type: String,
        required: false,
    },
    assignedAt: {
        type: Date,
        default: Date.now,
        required: false,
    },
});

// Pre-save: Set fonction from the collaborator's User document
affectationSchema.pre('save', async function (next) {
    try {
        // Fetch the User document for the collaborateur
        const user = await mongoose.model('User').findById(this.collaborateur);
        if (user && user.fonction) {
            this.fonction = user.fonction;
        } else {
            return next(new Error('Collaborateur fonction is required'));
        }
        next();
    } catch (error) {
        console.error('Error in pre-save middleware:', error);
        next(error);
    }
});

// Post-save: Add collaborateur to GroupeDossier’s collaborateurs array
affectationSchema.post('save', async function () {
    try {
        if (this.groupeDossier && this.collaborateur) {
            console.log('Post-save middleware triggered for Affectation:', this._id);
            console.log('GroupeDossier ID:', this.groupeDossier);
            console.log('Collaborateur ID:', this.collaborateur);

            const updateResult = await GroupeDossier.updateOne(
                { _id: this.groupeDossier },
                {
                    $addToSet: {
                        collaborateurs: this.collaborateur,
                    },
                }
            );
            console.log('Post-save update result:', updateResult);
        } else {
            console.log('No groupeDossier or collaborateur associated with this Affectation.');
        }
    } catch (error) {
        console.error('Error in post-save middleware:', error);
    }
});

const Affectation = mongoose.model("Affectation", affectationSchema);
export default Affectation;