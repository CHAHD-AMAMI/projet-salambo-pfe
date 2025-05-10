import Corbeille from '../models/corbeilleModel.js'; 


// Get items in the corbeille by type (e.g., "actualite")
export const getItemsByType = async (req, res) => {
  const { type } = req.params; // Get the type from the URL params

  try {
    const corbeilleItems = await Corbeille.find({ type }).sort({ deletedAt: -1 });

    if (!corbeilleItems || corbeilleItems.length === 0) {
      return res.status(404).json({ message: `No items found in the corbeille for type: ${type}` });
    }

    res.status(200).json(corbeilleItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Permanently delete an item from the corbeille
export const deleteItemPermanently = async (req, res) => {
    const { id } = req.params; // Get the item ID from the URL params
  
    try {
      // Check if the item exists in the corbeille
      const corbeilleItem = await Corbeille.findById(id);
      if (!corbeilleItem) {
        return res.status(404).json({ message: 'Item not found in the corbeille' });
      }
  
      // Delete the item permanently
      await corbeilleItem.deleteOne();
  
      res.status(200).json({ message: 'Item deleted permanently' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };