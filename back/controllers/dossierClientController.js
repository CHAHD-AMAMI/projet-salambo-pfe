import DossierClient from "../models/dossierClientModel.js";
import ModeleDossier from "../models/modeleDossierModel.js";
import Corbeille from "../models/corbeilleModel.js";
import mongoose from "mongoose";
import GroupeDossier from "../models/groupeDossierModel.js";
import { getClientByName } from './userController.js';
import User from "../models/userModel.js";
import File from '../models/file.js';
import upload from '../middleware/uploadConfig.js';
import path from 'path';

// Helper function to create folder copies with new IDs
function createFolderCopy(folder) {
  if (!folder) return null;
  
  // Convert to plain object if it's a mongoose document
  const folderObj = folder.toObject ? folder.toObject() : { ...folder };
  
  // Remove _id field to let MongoDB generate a new one
  delete folderObj._id;
  
  // Recursively process subfolders if they exist
  if (folderObj.subFolders && folderObj.subFolders.length > 0) {
    folderObj.subFolders = folderObj.subFolders.map(subfolder => createFolderCopy(subfolder));
  }
  
  return folderObj;
}

// Create a dossier client
export const createDossierClient = async (req, res) => {
  try {
    const { userId, userName, name, modeleDossier, groupeDossier, stat, email, useTemplateMethod } = req.body;

    // Find client by userId or name
    let client;
    if (userId) {
      client = await User.findById(userId);
    } else if (userName) {
      client = await getClientByName(userName);
    }

    if (!client) {
      return res.status(404).json({ success: false, message: "Client introuvable" });
    }

    // Check if modeleDossier exists
    const existingModele = await ModeleDossier.findById(modeleDossier);
    if (!existingModele) {
      return res.status(404).json({ success: false, message: "Modèle de dossier introuvable" });
    }

    // Validate that groupeDossier is provided
    if (!groupeDossier) {
      return res.status(400).json({ success: false, message: "Groupe de dossier est obligatoire" });
    }

    // Check if groupeDossier exists
    const group = await GroupeDossier.findById(groupeDossier);
    if (!group) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }

    // Generate a unique email if not provided
    const uniqueEmail = email || 
                        (client.email ? 
                          `${client.email.split('@')[0]}-dossier-${Date.now()}@${client.email.split('@')[1]}` :
                          `dossier-${Date.now()}-${Math.random().toString(36).substring(2, 15)}@temp.com`);

    let dossierClient;
    
    // Use the new createFromTemplate method if requested
    if (useTemplateMethod) {
      dossierClient = await DossierClient.createFromTemplate(
        existingModele, 
        client._id, 
        name || client.businessName || client.userName,
        uniqueEmail,
        groupeDossier
      );
      
      // Group is now handled in the createFromTemplate method
      
    } else {
      // Create folder copies with new IDs
      const foldersCopy = existingModele.folders.map(folder => createFolderCopy(folder));

      // Create the dossier client with a COPY of the template's folder structure
      dossierClient = new DossierClient({
        user: client._id,
        name: name || client.businessName || client.userName, // Use provided name, companyName, or userName
        email: uniqueEmail,
        modeleDossier,
        folders: foldersCopy,
        groupeDossier: groupeDossier || null,
        stat: stat || 'en attente',
      });

      await dossierClient.save(); // Middleware will handle any missing fields
    }

    res.status(201).json({ success: true, message: "Dossier client créé avec succès", dossierClient });
  } catch (error) {
    console.error("Erreur lors de la création du dossier client :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a dossier client directly from a template
export const createDossierClientFromTemplate = async (req, res) => {
  try {
    const { userId, name, templateId, groupeDossier, email } = req.body;

    // Validate required fields
    if (!userId || !templateId) {
      return res.status(400).json({ 
        success: false, 
        message: "L'identifiant du client et du modèle de dossier sont requis" 
      });
    }

    // Validate that groupeDossier is provided
    if (!groupeDossier) {
      return res.status(400).json({ success: false, message: "Groupe de dossier est obligatoire" });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "Client introuvable" });
    }

    // Check if template exists
    const template = await ModeleDossier.findById(templateId);
    if (!template) {
      return res.status(404).json({ success: false, message: "Modèle de dossier introuvable" });
    }

    // Check if groupeDossier exists
    const group = await GroupeDossier.findById(groupeDossier);
    if (!group) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }

    // Generate or use provided client name
    const clientName = name || user.businessName || user.userName || `Dossier-${Date.now()}`;
    
    // Generate or use provided email
    const clientEmail = email || 
      (user.email ? 
        `${user.email.split('@')[0]}-dossier-${Date.now()}@${user.email.split('@')[1]}` :
        `dossier-${Date.now()}-${Math.random().toString(36).substring(2, 15)}@temp.com`);

    // Create the dossier client from the template
    const dossierClient = await DossierClient.createFromTemplate(
      template,
      userId,
      clientName,
      clientEmail,
      groupeDossier
    );

    // Group is now handled in the createFromTemplate method

    res.status(201).json({ 
      success: true, 
      message: "Dossier client créé avec succès à partir du modèle", 
      dossierClient 
    });
  } catch (error) {
    console.error("Erreur lors de la création du dossier client :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all dossier clients
export const getDossiersClients = async (req, res) => {
  try {
    // Fetch all dossiers with populated relationship fields
    const dossiers = await DossierClient.find()
      .populate("groupeDossier", "name") // Populate the groupeDossier field
      .populate("modeleDossier", "name") // Populate the template name
      .populate("user", "businessName name lastName email") // Populate user information
      .exec();
    
    res.status(200).json({ success: true, dossiers });
  } catch (error) {
    console.error("Erreur lors de la récupération des dossiers :", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// Update a dossier client
export const updateDossierClient = async (req, res) => {
  try {
    const { id } = req.params;
    const { stat, modeleDossier, groupeDossier, name, folders } = req.body;

    // Validate stat if provided
    if (stat && !['terminé', 'en cours', 'en attente', 'ready'].includes(stat)) {
      return res.status(400).json({ success: false, message: "Statut invalide" });
    }

    // Get current dossier to check if modeleDossier is changing
    const currentDossier = await DossierClient.findById(id);
    if (!currentDossier) {
      return res.status(404).json({ success: false, message: "Dossier introuvable" });
    }

    // Create update object
    const updateData = {};
    if (stat) updateData.stat = stat;
    if (name) updateData.name = name;
    if (groupeDossier) updateData.groupeDossier = groupeDossier;
    
    // Update folders if provided
    if (folders) {
      console.log("Updating folders structure:", JSON.stringify(folders).substring(0, 200) + "...");
      updateData.folders = folders;
    }
    
    // Handle template change
    if (modeleDossier && modeleDossier !== currentDossier.modeleDossier.toString()) {
      // Validate modeleDossier exists
      const newTemplate = await ModeleDossier.findById(modeleDossier);
      if (!newTemplate) {
        return res.status(404).json({ success: false, message: "Modèle de dossier introuvable" });
      }
      
      // Update the modeleDossier reference
      updateData.modeleDossier = modeleDossier;
      
      // Create folder copies with new IDs
      updateData.folders = newTemplate.folders.map(folder => createFolderCopy(folder));
    }

    // Validate groupeDossier if provided
    if (groupeDossier && !(await GroupeDossier.findById(groupeDossier))) {
      return res.status(404).json({ success: false, message: "Groupe de dossier introuvable" });
    }

    const updatedDossier = await DossierClient.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedDossier) {
      return res.status(404).json({ success: false, message: "Dossier introuvable" });
    }

    res.status(200).json({ success: true, message: "Dossier mis à jour", updatedDossier });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du dossier :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a dossier client (move to corbeille)
export const deleteDossierClient = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "ID invalide" });
  }

  try {
    const dossier = await DossierClient.findOne({ _id: id, user: req.userId });

    if (!dossier) {
      return res.status(404).json({ success: false, message: "Dossier introuvable" });
    }

    // Add to corbeille
    const corbeilleItem = new Corbeille({
      type: 'dossierClient',
      deletedData: dossier,
      deletedBy: req.userId,
    });

    await corbeilleItem.save();

    // Delete from main collection
    await dossier.deleteOne();

    res.status(200).json({ success: true, message: "Dossier supprimé et déplacé dans la corbeille" });
  } catch (error) {
    console.error("Erreur lors de la suppression du dossier :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Restore a dossier client from corbeille
export const restoreDossierClient = async (req, res) => {
  const { id } = req.params;

  try {
    const corbeilleItem = await Corbeille.findById(id);

    if (!corbeilleItem || corbeilleItem.type !== 'dossierClient') {
      return res.status(404).json({ success: false, message: "Élément non trouvé ou type incorrect" });
    }

    // Restore to DossierClient collection
    const restoredDossier = await DossierClient.create(corbeilleItem.deletedData);

    // Delete from corbeille
    await corbeilleItem.deleteOne();

    res.status(200).json({ success: true, message: "Dossier restauré avec succès", restoredDossier });
  } catch (error) {
    console.error("Erreur lors de la restauration du dossier :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get a single dossier client by ID
export const getDossierClientById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "ID de dossier invalide" });
    }

    const dossier = await DossierClient.findById(id)
      .populate("groupeDossier", "name")
      .populate("modeleDossier", "name")
      .exec();
      
    if (!dossier) {
      return res.status(404).json({ success: false, message: "Dossier client introuvable" });
    }
    
    res.status(200).json({ success: true, dossier });
  } catch (error) {
    console.error("Erreur lors de la récupération du dossier client:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all dossier clients for a specific GroupeDossier
export const getDossiersByGroupeDossier = async (req, res) => {
  try {
    const { groupeId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(groupeId)) {
      return res.status(400).json({ success: false, message: "ID de groupe invalide" });
    }
    
    // First fetch the group to ensure it exists and to use the one-to-many perspective
    const groupe = await GroupeDossier.findById(groupeId);
    
    if (!groupe) {
      return res.status(404).json({ success: false, message: "Groupe introuvable" });
    }

    // Find all dossier clients where groupeDossier matches the provided ID
    const dossiers = await DossierClient.find({ groupeDossier: groupeId })
      .populate("user", "businessName name lastName email") // Populate user details
      .populate("modeleDossier", "name") // Populate template name
      .exec();
    
    // Return both the group and its dossiers for a complete one-to-many view
    res.status(200).json({ 
      success: true,
      groupe: {
        _id: groupe._id,
        name: groupe.name
      },
      dossiers
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des dossiers par groupe:", error.message);
    res.status(500).json({ success: false, message: "Erreur serveur: " + error.message });
  }
};

// Upload a PDF to a specific folder in a dossier
export const uploadPdfToFolder = [
  upload.single('file'),
  async (req, res) => {
    try {
      const { dossierId, folderId } = req.params;
      const { folderType, clientId } = req.body; // folderType/name should be sent from frontend
      const file = req.file;

      if (!file) {
        return res.status(400).json({ success: false, message: 'Aucun fichier envoyé.' });
      }

      // Find the dossier to get the clientId if not provided
      let dossier = await DossierClient.findById(dossierId);
      if (!dossier) {
        return res.status(404).json({ success: false, message: 'Dossier non trouvé.' });
      }

      // If clientId not provided, get from dossier
      const resolvedClientId = clientId || dossier.user;

      // Save file info in DB
      const newFile = new File({
        clientId: resolvedClientId,
        dossierClientId: dossierId,
        folderType: folderType || 'Comptabilité', // fallback if not sent
        fileName: file.originalname,
        filePath: file.path
      });
      await newFile.save();

      res.json({ success: true, message: 'Fichier PDF uploadé et enregistré.', file: newFile });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
    }
  }
];

// Get files for a given folder in a dossier
export const getFilesForFolder = async (req, res) => {
  try {
    const { dossierId, folderId } = req.params;
    const folderType = req.query.folderType;
    const query = { dossierClientId: dossierId };
    if (folderType) query.folderType = folderType;
    const files = await File.find(query);
    res.json({ success: true, files });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: err.message });
  }
};