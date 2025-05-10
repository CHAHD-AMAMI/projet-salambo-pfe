import Actualite from '../models/actualiteModel.js'; // Ajout de .js pour ESM
import Corbeille from '../models/corbeilleModel.js'; // Import the Corbeille model


import mongoose from 'mongoose';

// Get all actualites
export const getActualites = async (req, res) => {
  try {
    const actualites = await Actualite.find().sort({ createdAt: -1 });
    res.status(200).json(actualites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single actualite
export const getActualite = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such actualite' });
  }

  const actualite = await Actualite.findById(id);
  if (!actualite) {
    return res.status(404).json({ error: 'No such actualite' });
  }

  res.status(200).json(actualite);
};

// Create a new actualite
export const createActualite = async (req, res) => {
  const { title, publicationDebut, publicationFin, includeCollaborators, description } = req.body;
  const files = req.files?.map(file => file.path) || [];

  try {
    const actualite = await Actualite.create({
      title,
      publicationDebut,
      publicationFin,
      includeCollaborators,
      files,
      description
    });

    res.status(201).json(actualite);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete an actualite
export const deleteActualite = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'No such actualite' });
  }

  // Find the actualite to delete
  const actualite = await Actualite.findById(id);
  if (!actualite) {
    return res.status(400).json({ error: 'No such actualite' });
  }

  // Add to corbeille first
  const corbeilleItem = new Corbeille({
    type: 'actualite',
    deletedData: actualite, // Store the full deleted actualite object
    deletedBy: req.userId // Who deleted it
  });

  await corbeilleItem.save(); // Save it to corbeille

  // Now, delete the actualite from the Actualite collection
  await actualite.deleteOne();

  res.status(200).json({ message: "Actualité supprimée et placée dans la corbeille" });
};

// Update an actualite
export const updateActualite = async (req, res) => {
  const { id } = req.params;
  const files = req.files?.map(file => file.path) || [];

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'No such actualite' });
  }

  const actualite = await Actualite.findByIdAndUpdate(id, { ...req.body, files }, { new: true });
  if (!actualite) {
    return res.status(400).json({ error: 'No such actualite' });
  }

  res.status(200).json(actualite);
};
// Restore an actualite from corbeille
export const restoreActualite = async (req, res) => {
  const { id } = req.params;

  try {
    // Find the actualite in corbeille
    const corbeilleItem = await Corbeille.findById(id);
    if (!corbeilleItem || corbeilleItem.type !== 'actualite') {
      return res.status(404).json({ error: 'Item not found in corbeille or incorrect type' });
    }

    // Restore the actualite to the actualite collection
    const restoredActualite = await Actualite.create(corbeilleItem.deletedData);

    // Once restored, delete it from corbeille
    await corbeilleItem.deleteOne();

    res.status(200).json({ message: 'Actualité restored successfully', actualite: restoredActualite });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};