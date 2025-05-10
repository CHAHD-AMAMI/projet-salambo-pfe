// routes/fileRoutes.js
import express from 'express';
import { upload, uploadFile, getAllFiles } from '../controllers/fileController.js';

const router = express.Router();

router.post('/upload', upload.single('file'), uploadFile);
router.get('/files', getAllFiles);

export default router;
