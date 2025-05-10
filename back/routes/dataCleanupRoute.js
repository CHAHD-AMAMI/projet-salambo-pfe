import express from 'express';
import {
    cleanupOldFiles,
    cleanupInactiveUsers,
    cleanupOldLogs,
    cleanupAllData
} from '../controllers/dataCleanupController.js';
import verifyToken from '../middleware/verifyToken.js'; // Ensure this middleware is imported

const router = express.Router();

// Define routes for data cleanup
router.post('/cleanup-old-files', cleanupOldFiles);
router.post('/cleanup-inactive-users', cleanupInactiveUsers);
router.post('/cleanup-old-logs', cleanupOldLogs);
router.post('/cleanup-all', cleanupAllData);//dpn' foret to add verify token when u have a login page 

export default router;
