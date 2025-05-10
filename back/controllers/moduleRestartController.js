export const restartModule = async (req, res) => {
    const { moduleName } = req.body;
  
    const allowedModules = ['chatbot', 'mail', 'uploads']; // customise as needed
  
    if (!allowedModules.includes(moduleName)) {
      return res.status(400).json({ error: 'Module inconnu' });
    }
  
    try {
      // fake restart logic
      console.log(`Module ${moduleName} redémarré`);
  
      // Tu peux ajouter des actions spécifiques ici (ex: recharger config, vider cache...)
      res.status(200).json({ message: `Module ${moduleName} redémarré avec succès 🚀` });
    } catch (err) {
      res.status(500).json({ error: 'Échec du redémarrage du module' });
    }
  };
  