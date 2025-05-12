import mongoose from "mongoose";
import GroupeDossier from "./groupeDossierModel.js";
import fs from 'fs';

// Debug: Check if groupeDossierModel.js exists
console.log('Checking if groupeDossierModel.js exists:', fs.existsSync('./groupeDossierModel.js'));

const affectationSchema = new mongoose.Schema({
    // A collaborator can be assigned to groups and/or individual dossiers
    
    // For group-level assignments (first mission - managing entire groups)
    assignedGroups: [{
        groupId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "GroupeDossier",
        }
    }],
    
    // For individual dossier assignments (second mission - managing specific dossiers)
    assignedDossiers: [{
        dossierId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DossierClient",
            required: true,
        },
        // To track which group this dossier belongs to (for reference)
        groupeDossier: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "GroupeDossier"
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

// Post-save: Add collaborateur to each GroupeDossier's collaborateurs array
affectationSchema.post('save', async function () {
    try {
        if (this.collaborateur) {
            console.log('Post-save middleware triggered for Affectation:', this._id);
            
            // Get all unique group IDs (from both assignedGroups and assignedDossiers)
            const groupIds = [
                ...(this.assignedGroups || []).map(g => g.groupId),
                ...(this.assignedDossiers || [])
                    .filter(d => d.groupeDossier)
                    .map(d => d.groupeDossier)
            ].filter((id, index, self) => 
                // Remove duplicates
                id && self.findIndex(t => t && t.toString() === id.toString()) === index
            );
            
            console.log('Groups to update with collaborateur:', groupIds);
            
            if (groupIds.length > 0) {
                const updateResult = await GroupeDossier.updateMany(
                    { _id: { $in: groupIds } },
                    {
                        $addToSet: {
                            collaborateurs: this.collaborateur,
                        },
                    }
                );
                console.log('Post-save update result:', updateResult);
            } else {
                console.log('No groups to update with this collaborateur.');
            }
        } else {
            console.log('No collaborateur associated with this Affectation.');
        }
    } catch (error) {
        console.error('Error in post-save middleware:', error);
    }
});

const Affectation = mongoose.model("Affectation", affectationSchema);
export default Affectation;