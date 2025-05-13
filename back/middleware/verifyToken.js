import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Middleware to verify the token
const verifyToken = (req, res, next) => {
	try {
		// Check for token in Authorization header or Cookies
		const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

		if (!token) {
			console.log("No token found in cookies or authorization header");
			return res.status(401).json({ success: false, message: "Unauthorized - No token provided" });
		}

		console.log("Received token:", token); // Debugging log

		// Decode the token using the secret
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		console.log("Decoded token:", decoded); // Debugging log

		// Check if userId and role exist in decoded token
		if (!decoded?.userId || !decoded?.role) {
			console.log("Invalid token structure or missing userId/role");
			return res.status(403).json({ success: false, message: "Unauthorized - Invalid token structure" });
		}

		// Attach userId and role to the request object for future use
		req.userId = decoded.userId;
		req.user = { role: decoded.role };

		console.log("Decoded User ID:", req.userId);
		console.log("Decoded User Role:", req.user.role);

		// Continue to the next middleware or route handler
		next();
	} catch (error) {
		console.error("Error in verifyToken:", error.message);
		return res.status(403).json({ success: false, message: "Invalid or expired token" });
	}
};

export default verifyToken;

