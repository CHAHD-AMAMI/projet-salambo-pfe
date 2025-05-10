export const isAdmin = (req, res, next) => {
    // Assuming you have a user session or JWT token with user data
    if (req.user?.role === 'admin') {
      return next(); // User is admin, proceed to the next middleware
    }
  
    return res.status(403).json({ message: 'Accès interdit. Vous devez être administrateur.' });
  };
  