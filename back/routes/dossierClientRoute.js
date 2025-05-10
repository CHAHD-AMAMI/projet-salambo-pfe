import express from "express";
import {
  createDossierClient,
  getDossiersClients,
  getDossierClientById,
  updateDossierClient,
  deleteDossierClient,
  restoreDossierClient,
  createDossierClientFromTemplate,
  getDossiersByGroupeDossier,
} from "../controllers/dossierClientController.js";

const router = express.Router();

// Route to create a new dossier client
router.post("/", createDossierClient);

// Route to create a dossier client directly from a template
router.post("/createFromTemplate", createDossierClientFromTemplate);

// Route to get all dossier clients for a user
router.get("/", getDossiersClients);

// Route to get a single dossier client by ID
router.get("/:id", getDossierClientById);

// Route to update a dossier client
router.put("/:id", updateDossierClient);

// Route to delete a dossier client (move to corbeille)
router.delete("/:id", deleteDossierClient);

// Route to restore a dossier client from corbeille
router.post("/restore/:id", restoreDossierClient);

// Route to get all dossier clients for a specific groupe dossier
router.get("/byGroupe/:groupeId", getDossiersByGroupeDossier);

export default router;