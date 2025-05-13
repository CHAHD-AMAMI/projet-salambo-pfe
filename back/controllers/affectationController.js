import Affectation from "../models/affectationModel.js";
import GroupeDossier from "../models/groupeDossierModel.js";
import DossierClient from "../models/dossierClientModel.js";
import User from "../models/userModel.js";

/**
 * Assign a Collaborateur to groups and/or specific dossiers
 * Two missions: 
 * 1. Group management (entire groups assigned)
 * 2. Individual dossier management (specific dossiers assigned)
 */
export const assignCollaborateur = async (req, res) => {
    try {
        const { 
            groupeDossierIds, 
            selectedDossierIds, 
            collaborateurId,
            fonction,
            assignAllDossiers
        } = req.body;

        // Validate input
        if (!collaborateurId) {
            return res.status(400).json({
                success: false,
                message: "L'identifiant du collaborateur est requis",
            });
        }

        // Find the Collaborateur
        const collaborateur = await User.findById(collaborateurId);
        if (!collaborateur) {
            return res.status(404).json({ 
                success: false, 
                message: "Collaborateur introuvable" 
            });
        }

        // Check if we have group assignments or individual dossier assignments
        const hasGroupAssignments = Array.isArray(groupeDossierIds) && groupeDossierIds.length > 0;
        const hasDossierAssignments = Array.isArray(selectedDossierIds) && selectedDossierIds.length > 0;

        if (!hasGroupAssignments && !hasDossierAssignments) {
            return res.status(400).json({
                success: false,
                message: "Vous devez sélectionner au moins un groupe ou un dossier individuel",
            });
        }

        // Find existing affectation or create a new one
        let affectation = await Affectation.findOne({
            collaborateur: collaborateurId
        });

        if (!affectation) {
            affectation = new Affectation({
                collaborateur: collaborateurId,
                fonction: fonction || collaborateur.fonction,
                assignedGroups: [],
                assignedDossiers: []
            });
        }

        const result = {
            groupsAssigned: [],
            individualDossiersAssigned: []
        };

        // 1. Handle Group Assignments (First mission)
        if (hasGroupAssignments) {
            // Find the groups
            const groups = await GroupeDossier.find({
                _id: { $in: groupeDossierIds }
            });
            
            if (!groups.length) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Aucun groupe de dossier trouvé" 
                });
            }

            // Add the groups to the assignedGroups array (if not already there)
            for (const group of groups) {
                // Check if this group is already assigned
                const alreadyAssigned = affectation.assignedGroups.some(
                    g => g.groupId && g.groupId.toString() === group._id.toString()
                );
                
                if (!alreadyAssigned) {
                    affectation.assignedGroups.push({
                        groupId: group._id
                    });
                    
                    result.groupsAssigned.push({
                        groupId: group._id,
                        groupName: group.name
                    });
                }
            }

            // If assignAllDossiers is true, we also need to include all dossiers in these groups
            if (assignAllDossiers) {
                for (const group of groups) {
                    // Find all dossiers in this group
                    const dossiers = await DossierClient.find({ 
                        groupeDossier: group._id 
                    });
                    
                    // Add each dossier to the assignedDossiers array (if not already there)
                    for (const dossier of dossiers) {
                        // Check if this dossier is already assigned
                        const alreadyAssigned = affectation.assignedDossiers.some(
                            d => d.dossierId && d.dossierId.toString() === dossier._id.toString()
                        );
                        
                        if (!alreadyAssigned) {
                            affectation.assignedDossiers.push({
                                dossierId: dossier._id,
                                groupeDossier: group._id
                            });
                            
                            result.individualDossiersAssigned.push({
                                dossierId: dossier._id,
                                dossierName: dossier.name,
                                groupId: group._id,
                                groupName: group.name
                            });
                        }
                    }
                }
            }
        }
        
        // 2. Handle Individual Dossier Assignments (Second mission)
        if (hasDossierAssignments) {
            // Find the dossiers
            const dossiers = await DossierClient.find({
                _id: { $in: selectedDossierIds }
            }).populate('groupeDossier');
            
            if (!dossiers.length) {
                // Only return error if we don't have group assignments already
                if (!hasGroupAssignments || result.groupsAssigned.length === 0) {
                    return res.status(404).json({ 
                        success: false, 
                        message: "Aucun dossier trouvé" 
                    });
                }
            }
            
            // Add each dossier to the assignedDossiers array (if not already there)
            for (const dossier of dossiers) {
                // Check if this dossier is already assigned
                const alreadyAssigned = affectation.assignedDossiers.some(
                    d => d.dossierId && d.dossierId.toString() === dossier._id.toString()
                );
                
                if (!alreadyAssigned) {
                    affectation.assignedDossiers.push({
                        dossierId: dossier._id,
                        groupeDossier: dossier.groupeDossier
                    });
                    
                    result.individualDossiersAssigned.push({
                        dossierId: dossier._id,
                        dossierName: dossier.name,
                        groupId: dossier.groupeDossier ? dossier.groupeDossier._id : null,
                        groupName: dossier.groupeDossier ? dossier.groupeDossier.name : 'N/A'
                    });
                }
            }
        }
        
        // Save the affectation
        await affectation.save();
        
        // Check if we actually assigned anything
        if (result.groupsAssigned.length === 0 && result.individualDossiersAssigned.length === 0) {
            return res.status(200).json({ 
                success: true, 
                message: "Aucune nouvelle affectation n'a été réalisée", 
                result 
            });
        }
        
        // Return the success response
        return res.status(201).json({ 
            success: true, 
            message: `Collaborateur assigné avec succès à ${result.groupsAssigned.length} groupe(s) et ${result.individualDossiersAssigned.length} dossier(s) individuels`, 
            result
        });
    } catch (error) {
        console.error("Erreur lors de l'assignation :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};

/**
 * Get all assignments for a specific collaborateur
 */
export const getCollaborateurAssignments = async (req, res) => {
    try {
        const { collaborateurId } = req.params;

        // Validate input
        if (!collaborateurId) {
            return res.status(400).json({
                success: false,
                message: "L'identifiant du collaborateur est requis"
            });
        }

        // Find the collaborateur to verify it exists
        const collaborateur = await User.findById(collaborateurId);
        if (!collaborateur) {
            return res.status(404).json({
                success: false,
                message: "Collaborateur introuvable"
            });
        }

        // Find all assignments for this collaborateur
        const affectation = await Affectation.findOne({ 
            collaborateur: collaborateurId 
        })
        .populate("assignedGroups.groupId")
        .populate("assignedDossiers.dossierId")
        .populate("assignedDossiers.groupeDossier");

        // Get direct dossier IDs (handle both populated and non-populated)
        const directDossierIds = affectation?.assignedDossiers?.map(d => d.dossierId?._id || d.dossierId) || [];
        // Get group IDs (handle both populated and non-populated)
        const groupIds = affectation?.assignedGroups?.map(g => g.groupId?._id || g.groupId) || [];

        console.log('[DEBUG] groupIds:', groupIds);

        // Fetch all dossiers in these groups (including those of other users)
        const groupDossiers = await DossierClient.find({
            groupeDossier: { $in: groupIds }
        }).populate("groupeDossier", "name").populate("user", "name email");

        console.log('[DEBUG] groupDossiers:', groupDossiers.map(d => ({id: d._id, name: d.name, user: d.user?.name})));

        // Fetch direct dossiers for full info
        const directDossiers = await DossierClient.find({
            _id: { $in: directDossierIds }
        }).populate("groupeDossier", "name").populate("user", "name email");

        // Merge and deduplicate dossiers
        const allDossiers = [...directDossiers, ...groupDossiers].filter(
            (d, i, arr) => arr.findIndex(x => x._id.toString() === d._id.toString()) === i
        );

        return res.status(200).json({
            success: true,
            affectation,
            dossiers: allDossiers
        });
    } catch (error) {
        console.error("Erreur lors de la récupération des affectations :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};

/**
 * Remove an assignment for a collaborateur (either a group or a dossier)
 */
export const removeAssignment = async (req, res) => {
    try {
        const { collaborateurId, itemType, itemId } = req.body;

        // Validate input
        if (!collaborateurId || !itemType || !itemId) {
            return res.status(400).json({
                success: false,
                message: "Les paramètres collaborateurId, itemType et itemId sont requis"
            });
        }

        // Find the affectation
        const affectation = await Affectation.findOne({ collaborateur: collaborateurId });
        
        if (!affectation) {
            return res.status(404).json({
                success: false,
                message: "Aucune affectation trouvée pour ce collaborateur"
            });
        }

        // Remove the item based on its type
        if (itemType === 'group') {
            // Remove the group from assignedGroups
            affectation.assignedGroups = affectation.assignedGroups.filter(
                g => g.groupId.toString() !== itemId
            );
            
            // Also remove any dossiers that are part of this group
            affectation.assignedDossiers = affectation.assignedDossiers.filter(
                d => !d.groupeDossier || d.groupeDossier.toString() !== itemId
            );
        } else if (itemType === 'dossier') {
            // Remove the dossier from assignedDossiers
            affectation.assignedDossiers = affectation.assignedDossiers.filter(
                d => d.dossierId.toString() !== itemId
            );
        } else {
            return res.status(400).json({
                success: false,
                message: "Type d'élément invalide. Utilisez 'group' ou 'dossier'."
            });
        }

        // Save the updated affectation
        await affectation.save();

        // Return success
        return res.status(200).json({
            success: true,
            message: `${itemType === 'group' ? 'Groupe' : 'Dossier'} retiré avec succès`
        });
    } catch (error) {
        console.error("Erreur lors de la suppression de l'affectation :", error);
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
        const affectations = await Affectation.find({ 
            $or: [
                { "assignedGroups.groupId": group._id },
                { "assignedDossiers.groupeDossier": group._id }
            ]
        }).populate("collaborateur");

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
        const group = await GroupeDossier.findOne({ name: groupeDossierName });
        if (!group) {
            return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
        }

        // Find the DossierClient by name within the group
        const dossier = await DossierClient.findOne({ 
            name: dossierName, 
            groupeDossier: group._id 
        });
        
        if (!dossier) {
            return res.status(404).json({ success: false, message: "Dossier introuvable dans ce groupe" });
        }

        // Find all affectations for this dossier
        const affectations = await Affectation.find({ 
            $or: [
                // Direct dossier assignment
                { "assignedDossiers.dossierId": dossier._id },
                // Group-level assignment
                { "assignedGroups.groupId": group._id }
            ]
        }).populate("collaborateur");

        res.status(200).json({ success: true, collaborateurs: affectations });
    } catch (error) {
        console.error("Erreur lors de la récupération des collaborateurs :", error);
        res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
    }
};