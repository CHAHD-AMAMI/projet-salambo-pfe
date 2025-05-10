import express from 'express';
import { manualBackup } from '../controllers/backupController.js';
import { isAdmin } from '../middleware/auth.js';
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.post('/',verifyToken, isAdmin, manualBackup);

export default router;
