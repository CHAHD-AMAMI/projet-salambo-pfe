// utils/logger.js
import Log from '../models/log.js';

export const logError = async (message, additionalData = null) => {
  try {
    const newLog = new Log({
      message,
      type: 'error',
      additionalData,
    });
    await newLog.save();
  } catch (err) {
    console.error('Could not save error log:', err);
  }
};
