import fs from 'fs-extra';
import path from 'path';

export const manualBackup = async (req, res) => {
  try {
    const uploadsDir = path.join('uploads');
    const backupDir = path.join('backup');

    await fs.ensureDir(backupDir); // créer le dossier backup s’il n’existe pas
    await fs.copy(uploadsDir, backupDir, { overwrite: true });

    res.status(200).json({ message: 'Sauvegarde effectuée avec succès 📦✅' });
  } catch (err) {
    console.error('Erreur lors de la sauvegarde :', err);
    res.status(500).json({ error: 'Échec de la sauvegarde ❌' });
  }
};
