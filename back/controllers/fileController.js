// controllers/fileController.js

import multer from 'multer';
import path from 'path';
import File from '../models/file.js'; // Assure-toi que File.js exporte bien via export default

// 📦 Configuration du stockage avec multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Dossier où seront stockés les fichiers
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// 📥 Contrôleur pour l'upload d'un fichier
const uploadFile = async (req, res) => {
  try {
    const { clientId, dossierClientId, folderType } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Fichier requis.' });
    }

    const newFile = new File({
      clientId,
      dossierClientId,
      folderType,
      fileName: req.file.originalname,
      uploadedAt: new Date(),
      filePath: req.file.path
    });

    await newFile.save();

    res.status(201).json({ message: 'Fichier uploadé avec succès.', file: newFile });
  } catch (error) {
    console.error('Erreur lors de l’upload :', error);
    res.status(500).json({ error: 'Erreur serveur lors de l’upload.' });
  }
};

// 📤 Liste des fichiers (optionnel)
const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().populate('clientId dossierClientId');
    res.status(200).json(files);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des fichiers.' });
  }
};

export {
  upload,
  uploadFile,
  getAllFiles
};
