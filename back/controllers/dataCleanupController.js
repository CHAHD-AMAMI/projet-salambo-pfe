import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url'; // Import to handle ES module paths
import User from '../models/userModel.js';
import DossierClient from '../models/dossierClientModel.js';
import Corbeille from '../models/corbeilleModel.js';
import Log from '../models/log.js';


// Replicate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsPath = path.join(__dirname, '..', 'uploads'); // Folder where you store uploaded files

export const cleanupOldFiles = async (req, res) => {
    try {
        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - 6); // Files older than 6 months

        // Read the files in the uploads directory
        const files = await fs.readdir(uploadsPath);

        let deletedFiles = 0;

        // Loop through each file and check if it's older than the cutoff date
        for (const file of files) {
            const filePath = path.join(uploadsPath, file);
            const stats = await fs.stat(filePath); // Get file stats (created/modified time)

            if (stats.mtime < cutoffDate) {
                // If the file is older than the cutoff date, delete it
                await fs.remove(filePath);
                deletedFiles++;
            }
        }

        res.status(200).json({
            message: `${deletedFiles} old files were deleted successfully.`,
            deletedFiles
        });
    } catch (error) {
        res.status(500).json({ error: 'Error cleaning up old files.' });
    }
};
export const cleanupInactiveUsers = async (req, res) => {
    try {
        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - 12); // Users inactive for 1 year

        // Find inactive users first
        const inactiveUsers = await User.find({ lastLogin: { $lt: cutoffDate } });
        
        // Process each user's dossiers before deleting the users
        for (const user of inactiveUsers) {
            // Find associated dossiers
            const userDossiers = await DossierClient.find({ user: user._id });
            
            // Move dossiers to corbeille and delete them
            for (const dossier of userDossiers) {
                // Add to corbeille
                const corbeilleItem = new Corbeille({
                    type: 'dossierClient',
                    deletedData: dossier,
                    deletedBy: req.userId || 'system',
                });
                
                await corbeilleItem.save();
                
                // Delete the dossier
                await dossier.deleteOne();
            }
            
            // Now delete the user
            await user.deleteOne();
        }

        res.status(200).json({
            message: `${inactiveUsers.length} inactive users and their associated dossiers were deleted successfully.`,
            deletedUsers: inactiveUsers.length
        });
    } catch (error) {
        res.status(500).json({ error: 'Error cleaning up inactive users: ' + error.message });
    }
};
export const cleanupOldLogs = async (req, res) => {
    try {
        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - 3); // Logs older than 3 months

        // Delete logs older than the cutoff date
        const logsDeleted = await Log.deleteMany({ timestamp: { $lt: cutoffDate } });

        res.status(200).json({
            message: `${logsDeleted.deletedCount} old logs were deleted successfully.`,
            deletedLogs: logsDeleted.deletedCount
        });
    } catch (error) {
        res.status(500).json({ error: 'Error cleaning up old logs.' });
    }
};
const logError = async (errorMessage, additionalData = null) => {
    try {
        const log = new Log({
            message: errorMessage,
            type: 'error',
            additionalData: additionalData,  // You can add more data if needed
        });

        await log.save();  // Save the log to the database
    } catch (error) {
        console.error('Error saving log:', error);
    }
};
export const cleanupAllData = async (req, res) => {
    try {
        await cleanupOldFiles(req, res);  // Cleanup old files
        await cleanupInactiveUsers(req, res);  // Cleanup inactive users
        await cleanupOldLogs(req, res);  // Cleanup old logs

        res.status(200).json({ message: 'Data cleanup complete!' });
    } catch (error) {
        res.status(500).json({ error: 'Error during data cleanup.' });
    }
};
