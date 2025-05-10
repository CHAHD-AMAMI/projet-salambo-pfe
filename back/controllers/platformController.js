import Platform from '../models/plateformModel.js'; 

// CREATE
export const createPlatform = async (req, res) => {
  const { name, phone, email, site, description } = req.body;

  try {
    const existing = await Platform.findOne();
    if (existing) {
      return res.status(400).json({ message: "Une plateforme existe déjà. Utilisez la mise à jour." });
    }

    const newPlatform = new Platform({ name, phone, email, site, description });
    await newPlatform.save();

    res.status(201).json({ message: 'Plateforme créée avec succès', platform: newPlatform });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// READ
export const getPlatform = async (req, res) => {
  try {
    const platform = await Platform.findOne();
    res.json(platform);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// UPDATE
export const updatePlatform = async (req, res) => {
  const { name, phone, email, site, description } = req.body;

  try {
    let platform = await Platform.findOne();
    if (!platform) {
      platform = new Platform({ name, phone, email, site, description });
    } else {
      platform.name = name;
      platform.phone = phone;
      platform.email = email;
      platform.site = site;
      platform.description = description;
    }

    await platform.save();
    res.status(200).json({ message: 'Plateforme mise à jour', platform });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};