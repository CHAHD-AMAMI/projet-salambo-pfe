import verifyToken from "../middleware/verifyToken.js";
import express from "express";
import {
	login,
	logout,
	signup,
	forgotPassword,
	resetPassword,
	checkAuth,
} from "../controllers/authController.js";


const router = express.Router();

router.get("/check-auth",  checkAuth);

router.post("/login", login);
router.post("/logout", logout);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.post("/signup", signup);

export default router;
