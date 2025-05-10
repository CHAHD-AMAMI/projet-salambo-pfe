// Update your router.js file to ensure consistent handling:

import express from 'express';
import {
    createModele,
    getModeles,
    updateModele,
    deleteModele,
    restoreModele,
    getModeleById,
    getFolderById,
    addFolderToModele
} from '../controllers/modeleDossierController.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

// Basic model operations
router.post('/', verifyToken, createModele); // Create model
router.get('/', getModeles); // Get all models 
router.get('/:id', getModeleById); // Get model by ID
router.put('/:id', updateModele); // Update entire model (for folder edit/delete)
router.delete('/:id', deleteModele); // Delete model
router.post('/restore/:id', restoreModele); // Restore model from trash

// Special folder operations
router.put('/:id/addFolder', addFolderToModele); // Add folder to model
router.get('/:modelId/folder/:folderId', getFolderById); // Get specific folder

export default router;