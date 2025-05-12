import express from "express";
import {
  assignCollaborateur,
  getCollaborateursByDossier,
  getCollaborateursByGroupeDossier,
  getCollaborateurAssignments,
  removeAssignment
} from "../controllers/affectationController.js";

const router = express.Router();

// Route to assign a collaborateur to groups and/or dossiers
router.post("/assign", assignCollaborateur);

// Route to remove an assignment (group or dossier) from a collaborateur
router.post("/remove", removeAssignment);

// Route to get all assignments for a specific collaborateur
router.get("/collaborateur/:collaborateurId", getCollaborateurAssignments);

// Route to get all collaborateurs assigned to a specific groupeDossier by name
router.get("/:groupeDossierName/collaborateurs", getCollaborateursByGroupeDossier);

// Route to get all collaborateurs assigned to a specific dossier in a groupeDossier
router.get("/:groupeDossierName/:dossierName/collaborateurs", getCollaborateursByDossier);

export default router;