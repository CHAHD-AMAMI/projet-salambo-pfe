import SystemSettings from '../models/systemSettings.js';

// Toggle maintenance mode
export const toggleMaintenanceMode = async (req, res) => {
  try {
    console.log("Requête reçue pour changer le mode maintenance");
    let settings = await SystemSettings.findOne();
    if (!settings) {
      settings = new SystemSettings();
    }

    settings.isMaintenanceMode = !settings.isMaintenanceMode;
    await settings.save();

    res.status(200).json({
      message: `Mode maintenance ${settings.isMaintenanceMode ? 'activé' : 'désactivé'}`,
      isMaintenanceMode: settings.isMaintenanceMode
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du mode maintenance :", error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du mode maintenance' });
  }
};

// Get current maintenance mode status
export const getMaintenanceStatus = async (req, res) => {
  try {
    console.log("Requête reçue pour récupérer le statut");
    const settings = await SystemSettings.findOne();
    res.status(200).json({
      isMaintenanceMode: settings?.isMaintenanceMode || false
    });
  } catch (error) {
    console.error("Erreur lors de la récupération du statut :", error);
    res.status(500).json({ error: 'Erreur lors de la récupération du statut' });
  }
};
