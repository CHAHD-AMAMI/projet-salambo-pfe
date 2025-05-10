import ModeleDossier from '../models/modeleDossierModel.js';
import Corbeille from '../models/corbeilleModel.js';
// Create ModeleDossier
export const createModele = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ success: false, message: "Utilisateur non authentifié" });
    }

    console.log("User:", req.user);

    const { name, folders } = req.body; // Expecting 'folders' in the body
    const newModele = new ModeleDossier({
      ownerId: req.user.userId,
      name,
      folders: folders || [] // Folders can be an empty array if not provided
    });

    await newModele.save();
    res.status(201).json({ success: true, data: newModele });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all modeles by ownerId
export const getModeles = async (req, res) => {
  try {
    console.log("Fetching models for ownerId:", req.userId); // Log the userId
    const modeles = await ModeleDossier.find({ ownerId: req.userId });
    res.status(200).json(modeles);
  } catch (error) {
    console.error("Error fetching models:", error); // Log the error
    res.status(500).json({ error: error.message });
  }
};

// Update a ModeleDossier (name or folders)
export const updateModele = async (req, res) => {
  try {
    const { name, folders } = req.body; // Expecting updated fields in the body

    // Find and update ModeleDossier
    const modele = await ModeleDossier.findByIdAndUpdate(
      req.params.id,
      { name, folders }, // Update fields passed in the request body
      { new: true }
    );

    if (!modele) {
      return res.status(404).json({ error: "Modèle introuvable" });
    }

    res.status(200).json(modele);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a ModeleDossier
export const deleteModele = async (req, res) => {
  const { id } = req.params;

  try {
    const modele = await ModeleDossier.findById(id);

    if (!modele) {
      return res.status(404).json({ error: "Modèle introuvable" });
    }

    // Add the modele to the corbeille before deleting
    const corbeilleItem = new Corbeille({
      type: 'modele',
      deletedData: modele,
      deletedBy: req.userId // Assumes you're passing authenticated user ID
    });

    await corbeilleItem.save();

    // Now delete the modele
    await modele.deleteOne();

    res.status(200).json({ message: "Modèle supprimé et placé dans la corbeille" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const restoreModele = async (req, res) => {
  const { id } = req.params;

  try {
    // Find the modele in corbeille
    const corbeilleItem = await Corbeille.findById(id);
    if (!corbeilleItem || corbeilleItem.type !== 'modele') {
      return res.status(404).json({ error: 'Élément introuvable dans la corbeille ou type incorrect' });
    }

    // Restore the modele to the ModeleDossier collection
    const restoredModele = await ModeleDossier.create(corbeilleItem.deletedData);

    // Remove the item from the corbeille
    await corbeilleItem.deleteOne();

    res.status(200).json({ message: 'Modèle restauré avec succès', modele: restoredModele });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Get a single ModeleDossier by ID
export const getModeleById = async (req, res) => {
  const { id } = req.params;

  try {
    const modele = await ModeleDossier.findById(id);

    if (!modele) {
      return res.status(404).json({ error: "Modèle introuvable" });
    }

    res.status(200).json(modele);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addFolderToModele = async (req, res) => {
  const { id } = req.params; // Model ID
  const { folderName } = req.body; // Folder name from the request body

  try {
    // Find the model by its ID
    const modele = await ModeleDossier.findById(id);

    if (!modele) {
      return res.status(404).json({ error: "Modèle introuvable" });
    }

    // Add the new folder to the folders array
    modele.folders.push({ name: folderName });

    // Save the updated model
    await modele.save();

    res.status(200).json(modele);
  } catch (error) {
    console.error("Error adding folder:", error);
    res.status(500).json({ error: "Erreur serveur." });
  }
};

export const getFolderById = async (req, res) => {
  const { modelId, folderId } = req.params;

  try {
    // Find the model by its ID
    const modele = await ModeleDossier.findById(modelId);

    if (!modele) {
      return res.status(404).json({ error: "Modèle introuvable" });
    }

    // Find the folder by its ID within the model's folders array
    const folder = modele.folders.id(folderId);

    if (!folder) {
      return res.status(404).json({ error: "Dossier introuvable" });
    }

    res.status(200).json(folder);
  } catch (error) {
    console.error("Error fetching folder:", error);
    res.status(500).json({ error: "Erreur serveur." });
  }
};
