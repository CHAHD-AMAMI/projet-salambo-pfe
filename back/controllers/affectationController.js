import Affectation from "../models/affectationModel.js";
import GroupeDossier from "../models/groupeDossierModel.js";
import DossierClient from "../models/dossierClientModel.js";
import User from "../models/userModel.js";

/**
 * Assign a Collaborateur to specific Dossiers in a GroupeDossier
 */
export const assignCollaborateur = async (req, res) => {
    try {
        const { groupeDossierName, dossierNames, collaborateurName } = req.body;

        // Validate input
        if (!groupeDossierName || !dossierNames || !collaborateurName || !Array.isArray(dossierNames)) {
            return res.status(400).json({
                success: false,
                message: "groupeDossierName, dossierNames (array), and collaborateurName are required",
            });
        }

        // Find the GroupeDossier by name
        const group = await GroupeDossier.findOne({ name: groupeDossierName }).populate("dossiers");
        if (!group) {
            return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
        }

        // Find the DossierClients by their names within the group
        const dossiers = await DossierClient.find({ 
            name: { $in: dossierNames }, 
            groupeDossier: group._id 
        });
        if (!dossiers.length || dossiers.length !== dossierNames.length) {
            return res.status(404).json({ success: false, message: "Certains dossiers sont introuvables dans ce groupe" });
        }

        // Find the Collaborateur by name
        const collaborateur = await User.findOne({ name: collaborateurName });
        if (!collaborateur) {
            return res.status(404).json({ success: false, message: "Collaborateur introuvable" });
        }

        // Check if an Affectation already exists for this collaborateur and groupeDossier
        let affectation = await Affectation.findOne({
            groupeDossier: group._id,
            collaborateur: collaborateur._id,
        });

        if (!affectation) {
            // Create a new Affectation if none exists
            affectation = new Affectation({
                groupeDossier: group._id,
                assignedDossiers: dossiers.map(dossier => ({ dossierId: dossier._id })),
                collaborateur: collaborateur._id,
            });
        } else {
            // Update existing Affectation by adding new dossiers (avoid duplicates)
            const newDossierIds = dossiers.map(dossier => dossier._id);
            const existingDossierIds = affectation.assignedDossiers.map(d => d.dossierId.toString());
            const dossiersToAdd = newDossierIds.filter(id => !existingDossierIds.includes(id.toString()));
            if (dossiersToAdd.length > 0) {
                affectation.assignedDossiers.push(...dossiersToAdd.map(id => ({ dossierId: id })));
            }
        }

        await affectation.save();

        res.status(201).json({ success: true, message: "Collaborateur assigné avec succès", affectation });
    } catch (error) {
        console.error("Erreur lors de l'assignation :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};

/**
 * Get all Collaborateurs assigned to a GroupeDossier using the name of the GroupeDossier
 */
export const getCollaborateursByGroupeDossier = async (req, res) => {
    try {
        const { groupeDossierName } = req.params;

        // Find the GroupeDossier by name
        const group = await GroupeDossier.findOne({ name: groupeDossierName });
        if (!group) {
            return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
        }

        // Find all affectations for this group
        const affectations = await Affectation.find({ groupeDossier: group._id })
            .populate("collaborateur")
            .populate("assignedDossiers.dossierId");

        res.status(200).json({ success: true, collaborateurs: affectations });
    } catch (error) {
        console.error("Erreur lors de la récupération des collaborateurs :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};

/**
 * Get all Collaborateurs assigned to specific Dossiers in a GroupeDossier
 */
export const getCollaborateursByDossier = async (req, res) => {
    try {
        const { groupeDossierName, dossierName } = req.params;

        // Find the GroupeDossier by name
        const group = await GroupeDossier.findOne({ name: groupeDossierName }).populate("dossiers");
        if (!group) {
            return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
        }

        // Find the DossierClient by name within the group
        const dossier = await DossierClient.findOne({ name: dossierName, groupeDossier: group._id });
        if (!dossier) {
            return res.status(404).json({ success: false, message: "Dossier introuvable dans ce groupe" });
        }

        // Find all affectations for this dossier
        const affectations = await Affectation.find({ 
            groupeDossier: group._id,
            "assignedDossiers.dossierId": dossier._id 
        }).populate("collaborateur");

        res.status(200).json({ success: true, collaborateurs: affectations });
    } catch (error) {
        console.error("Erreur lors de la récupération des collaborateurs :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};