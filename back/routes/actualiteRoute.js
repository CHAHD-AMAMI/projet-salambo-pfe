import express from 'express';
import multer from 'multer';
import {
  getActualites,
  getActualite,
  createActualite,
  deleteActualite,
  updateActualite,
  restoreActualite // Import the restore function
} from '../controllers/actualiteController.js'; // Ajoute .js car en ESM, l'extension est nécessaire

const actualiteRouter = express.Router();

// Configuration de Multer pour le stockage des fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Dossier de stockage des fichiers
  },
  filename: (req, file, cb) => {
    
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Définition des routes
actualiteRouter.get('/', getActualites);
actualiteRouter.get('/:id', getActualite);
actualiteRouter.post('/', upload.array('files'), createActualite);
actualiteRouter.patch('/:id', upload.array('files'), updateActualite);
actualiteRouter.delete('/:id', deleteActualite);

// Add the restore route here
actualiteRouter.put('/restore/:id', restoreActualite); // PUT request to restore an item from the corbeille

export default actualiteRouter;