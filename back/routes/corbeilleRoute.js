import express from 'express';
import { getItemsByType,
    deleteItemPermanently
 } from '../controllers/corbeilleController.js'; // Updated function name

const corbeilleRouter = express.Router();

// Add the route to get items by type from the corbeille
corbeilleRouter.get('/type/:type', getItemsByType); // This will match routes like /corbeille/type/actualite
corbeilleRouter.delete('/delete/:id', deleteItemPermanently); // Route to delete an item permanently

export default corbeilleRouter;
