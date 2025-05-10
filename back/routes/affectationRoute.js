import express from "express";
import {
  assignCollaborateur,
  getCollaborateursByDossier,
} from "../controllers/affectationController.js";

const router = express.Router();

// Route to assign a collaborateur to specific dossiers in a groupeDossier
router.post("/assign", assignCollaborateur);

// Route to get all collaborateurs assigned to a specific dossier in a groupeDossier
router.get("/:groupeDossierName/:dossierName/collaborateurs", getCollaborateursByDossier);

export default router;