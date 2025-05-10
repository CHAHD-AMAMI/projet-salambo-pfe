import express from 'express';
import {
    createGroupeDossier,
    updateGroupeDossier,
    getAllGroupesDossier,
    getGroupeDossierCount,
    getGroupeCollaborateurCount,
    getGroupeStats,
    getGroupeDossierById,
    deleteGroupeDossier,
    migrateClient
} from '../controllers/groupeDossierController.js';

const router = express.Router();

// Route to fetch all groups
router.get('/', getAllGroupesDossier);

// Route to create a new group
router.post('/create', createGroupeDossier);

// Route to update a group by adding a dossier
router.put('/:id', updateGroupeDossier);

// Route to get the number of dossiers in a specific group
router.get('/:groupeId/dossierCount', getGroupeDossierCount);

// Route to get the number of collaborators in a specific group
router.get('/:groupeId/collaborateurCount', getGroupeCollaborateurCount);
router.delete('/:id', deleteGroupeDossier);
// Route to get both dossier and collaborator counts for a specific group
router.get('/:groupeId/stats', getGroupeStats);
router.get('/:id', getGroupeDossierById);

// Route to migrate a client from one group to another
router.post('/migrate', migrateClient);

export default router;
