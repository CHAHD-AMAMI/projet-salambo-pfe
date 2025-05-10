import express from 'express';
import User from '../models/userModel.js';  // Assuming you have a User model
const router = express.Router();

// Route to get the number of clients
router.get('/clients', async (req, res) => {
  try {
    const count = await User.countDocuments({ role: 'client' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching client count' });
  }
});

// Route to get the number of collaborateurs
router.get('/collaborators', async (req, res) => {
  try {
    const count = await User.countDocuments({ role: 'collaborateur' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching collaborator count' });
  }
});

export default router;
