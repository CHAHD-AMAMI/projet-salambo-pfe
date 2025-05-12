import mongoose from 'mongoose';
import GroupeDossier from '../models/groupeDossierModel.js';
import DossierClient from '../models/dossierClientModel.js';


export const createGroupeDossier = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Le nom du groupe est requis." });
    }
    
    // Check if the name already exists
    const existing = await GroupeDossier.findOne({ name });
    if (existing) {
      return res.status(400).json({ success: false, message: "Ce nom de groupe existe déjà." });
    }
    
    // Create the group
    const newGroup = await GroupeDossier.create({ name });
    res.status(201).json({ success: true, message: "Groupe de dossier créé avec succès", groupe: newGroup });
  } catch (error) {
    console.error('Erreur lors de la création du groupe :', error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Update a GroupeDossier by adding a dossier to its array
 */
export const updateGroupeDossier = async (req, res) => {
  const { id } = req.params; // Extract the group ID from the route
  const { name } = req.body; // Extract the updated name from the request body

  try {
    // Validate ObjectIDs
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "ID de groupe invalide" });
    }

    // Update the group name if provided
    if (name) {
      const group = await GroupeDossier.findById(id);
      if (!group) {
        return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
      }
      group.name = name; // Update the group name
      await group.save();
    }

    res.status(200).json({ success: true, message: "Nom du groupe mis à jour avec succès" });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du groupe :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Fetch all GroupeDossier entries
 */
export const getAllGroupesDossier = async (req, res) => {
  try {
    // Fetch all groups from the database
    const groupes = await GroupeDossier.find();
    
    // For each group, fetch the number of dossiers
    const groupesWithCounts = await Promise.all(
      groupes.map(async (groupe) => {
        // Get the count of dossiers for this group
        const dossierCount = await DossierClient.countDocuments({ groupeDossier: groupe._id });
        
        // Return the group with the count
        return {
          ...groupe.toObject(),
          dossierCount
        };
      })
    );
    
    // Return the groups with counts in the response
    res.status(200).json({ success: true, groupes: groupesWithCounts });
  } catch (error) {
    console.error("Erreur lors de la récupération des groupes :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Get the number of dossiers in a specific group
 */
export const getGroupeDossierCount = async (req, res) => {
  try {
    const { groupeId } = req.params;
    
    // Validate ObjectID
    if (!mongoose.Types.ObjectId.isValid(groupeId)) {
      return res.status(400).json({ success: false, message: "ID de groupe invalide" });
    }
    
    // Find the group by ID
    const groupe = await GroupeDossier.findById(groupeId);
    if (!groupe) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }
    
    // Get the count of dossiers using a separate query
    const dossierCount = await DossierClient.countDocuments({ groupeDossier: groupeId });
    
    res.status(200).json({ 
      success: true, 
      groupeId: groupeId,
      nomGroupe: groupe.name,
      nombreDossiers: dossierCount 
    });
  } catch (error) {
    console.error("Erreur lors du calcul du nombre de dossiers :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Get the number of collaborateurs in a specific group
 */
export const getGroupeCollaborateurCount = async (req, res) => {
  try {
    const { groupeId } = req.params;
    
    // Validate ObjectID
    if (!mongoose.Types.ObjectId.isValid(groupeId)) {
      return res.status(400).json({ success: false, message: "ID de groupe invalide" });
    }
    
    // Find the group by ID
    const groupe = await GroupeDossier.findById(groupeId);
    if (!groupe) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }
    
    // Use the affectations collection to count collaborateurs for this group
    // This is just a placeholder - you'll need to implement the actual query
    const collaborateurCount = 0;
    
    res.status(200).json({ 
      success: true, 
      groupeId: groupeId,
      nomGroupe: groupe.name,
      nombreCollaborateurs: collaborateurCount 
    });
  } catch (error) {
    console.error("Erreur lors du calcul du nombre de collaborateurs :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Get counts for both dossiers and collaborateurs in a specific group
 */
export const getGroupeStats = async (req, res) => {
  try {
    const { groupeId } = req.params;
    
    // Validate ObjectID
    if (!mongoose.Types.ObjectId.isValid(groupeId)) {
      return res.status(400).json({ success: false, message: "ID de groupe invalide" });
    }
    
    // Find the group by ID
    const groupe = await GroupeDossier.findById(groupeId);
    if (!groupe) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }
    
    // Get dossier count
    const dossierCount = await DossierClient.countDocuments({ groupeDossier: groupeId });
    
    // Use the affectations collection to count collaborateurs for this group
    // This is just a placeholder - you'll need to implement the actual query
    const collaborateurCount = 0;
    
    res.status(200).json({ 
      success: true, 
      groupeId: groupeId,
      nomGroupe: groupe.name,
      stats: {
        nombreDossiers: dossierCount,
        nombreCollaborateurs: collaborateurCount
      }
    });
  } catch (error) {
    console.error("Erreur lors du calcul des statistiques du groupe :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Get a GroupeDossier by ID
 */
export const getGroupeDossierById = async (req, res) => {
  const { id } = req.params; // Extract the group ID from the request parameters

  try {
    // Get the group information
    const groupe = await GroupeDossier.findById(id);

    if (!groupe) {
      return res.status(404).json({ message: "Groupe not found" });
    }

    // Get associated dossiers using a separate query but with full details
    const dossiers = await DossierClient.find({ groupeDossier: id })
      .populate('user', 'name email businessName')
      .populate('modeleDossier', 'name')
      .lean();
      
    // Get collaborateurs associated with this group through Affectation
    const affectations = await mongoose.model('Affectation').find({
      $or: [
        { "assignedGroups.groupId": id },
        { "assignedDossiers.groupeDossier": id }
      ]
    }).populate('collaborateur', 'name email fonction').lean();
    
    // Extract unique collaborateurs from affectations
    const collaborateurs = affectations
      .map(a => a.collaborateur)
      .filter((c, index, self) => 
        c && index === self.findIndex(t => t && t._id && c._id && t._id.toString() === c._id.toString())
      );

    // Return the group and its dossiers
    res.status(200).json({ 
      ...groupe.toObject(), 
      dossiers,
      collaborateurs
    });
  } catch (error) {
    console.error("Error fetching group by ID:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Delete a GroupeDossier
 */
export const deleteGroupeDossier = async (req, res) => {
  const { id } = req.params;

  try {
    // Check if the group exists
    const groupe = await GroupeDossier.findById(id);
    if (!groupe) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }

    // Check if there are any dossiers associated with this group
    const dossierCount = await DossierClient.countDocuments({ groupeDossier: id });
    
    if (dossierCount > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Ce groupe contient ${dossierCount} dossiers. Veuillez les déplacer ou les supprimer avant de supprimer le groupe.` 
      });
    }

    // If no dossiers are associated, delete the group
    const deletedGroupe = await GroupeDossier.findByIdAndDelete(id);
    
    res.status(200).json({ success: true, message: "Groupe de dossier supprimé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression du groupe :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};

/**
 * Migrate a client from one group to another
 */
export const migrateClient = async (req, res) => {
  try {
    const { dossierId, targetGroupId } = req.body;
    
    // Validate ObjectIDs
    if (!mongoose.Types.ObjectId.isValid(dossierId) || !mongoose.Types.ObjectId.isValid(targetGroupId)) {
      return res.status(400).json({ success: false, message: "ID de dossier ou ID de groupe cible invalide" });
    }
    
    // Check if the source and target groups exist
    const targetGroup = await GroupeDossier.findById(targetGroupId);
    if (!targetGroup) {
      return res.status(404).json({ success: false, message: "Groupe cible introuvable" });
    }
    
    // Find the dossier and update its groupeDossier field
    const dossier = await DossierClient.findById(dossierId);
    if (!dossier) {
      return res.status(404).json({ success: false, message: "Dossier client introuvable" });
    }
    
    // Store the original group ID for response
    const originalGroupId = dossier.groupeDossier;
    
    // Update the dossier with the new group
    dossier.groupeDossier = targetGroupId;
    await dossier.save();
    
    res.status(200).json({ 
      success: true, 
      message: "Dossier migré avec succès",
      dossier,
      originalGroupId,
      newGroupId: targetGroupId
    });
  } catch (error) {
    console.error("Erreur lors de la migration du dossier :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur : " + error.message });
  }
};