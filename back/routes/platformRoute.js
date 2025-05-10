import express from 'express';
import { createPlatform, getPlatform, updatePlatform } from '../controllers/platformController.js';

import verifyToken from '../middleware/verifyToken.js';
const router = express.Router();

// GET /platform
router.get('/',  getPlatform);

router.post('/', createPlatform);

// PUT /platform
router.put('/', updatePlatform);
export default router;
