import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import { uploadFacture, viewFacture, downloadFacture, getAllFactures, deleteFacture, upload} from "../controllers/factureController.js";
import uploadConfig from "../middleware/uploadConfig.js";

const router = express.Router();

// Route for uploading invoices (only for owner/admin)
router.post("/upload", verifyToken, upload, uploadFacture);

// Route for viewing invoices (for owner, admin, client)
router.get("/:id", verifyToken, viewFacture);

// Route for downloading invoices (for owner, admin, client)
router.get("/:id/download", verifyToken, downloadFacture);
router.get("/", verifyToken, getAllFactures);
router.delete("/:id", verifyToken, deleteFacture);


export default router;
