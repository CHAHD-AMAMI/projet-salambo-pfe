import SystemSettings from '../models/systemSettings.js';

export const checkMaintenance = async (req, res, next) => {
    try {
        const settings = await SystemSettings.findOne();
        if (settings?.isMaintenanceMode) {
            // Allow access to the toggle maintenance route even in maintenance mode
            if (req.path === '/system/maintenance/toggle') {
                return next();
            }

            return res.status(503).json({ message: "Site en maintenance. Veuillez réessayer plus tard." });
        }
        next();
    } catch (error) {
        console.error("Error in checkMaintenance middleware:", error.message);
        next(); // Allow requests to proceed if there's an error
    }
};
