import express from 'express';
import { restartModule } from '../controllers/moduleRestartController.js';
import { isAdmin } from '../middleware/auth.js';
import verifyToken from '../middleware/verifyToken.js';


const router = express.Router();

router.post('/restart', verifyToken, isAdmin, restartModule);

export default router;
