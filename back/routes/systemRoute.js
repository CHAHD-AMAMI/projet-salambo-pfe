import express from 'express';
import { toggleMaintenanceMode, getMaintenanceStatus } from '../controllers/systemController.js';
import { isAdmin } from '../middleware/auth.js';
import verifyToken from '../middleware/verifyToken.js';


const router = express.Router();

router.post('/maintenance/toggle', toggleMaintenanceMode);//isAdmin and verifytoken
router.get('/maintenance/status', getMaintenanceStatus);

export default router;
