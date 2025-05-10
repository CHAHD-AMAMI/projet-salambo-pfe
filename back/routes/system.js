import express from "express";
import os from "os";

const router = express.Router();

// Function to convert bytes to MB or GB
const formatMemory = (bytes) => {
    const gb = 1024 * 1024 * 1024;
    const mb = 1024 * 1024;
    if (bytes >= gb) {
        return (bytes / gb).toFixed(2) + ' GB';
    } else {
        return (bytes / mb).toFixed(2) + ' MB';
    }
};

// Endpoint to get system stats
router.get("/stats", (req, res) => {
    const stats = {
        uptime: os.uptime(),
        platform: os.platform(),
        totalMemory: formatMemory(os.totalmem()),  // Convert total memory to readable format
        freeMemory: formatMemory(os.freemem()),    // Convert free memory to readable format
    };

    res.json(stats);
});

export default router;
