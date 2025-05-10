import bcryptjs from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer"; // Utilisation de import au lieu de require
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import User from "../models/userModel.js";

function generateRandomPassword() {
	return Math.random().toString(36).slice(-8); // Génère mot de passe aléatoire de 8 caractères
}

export const signup = async (req, res) => {
	let { email, password, name, role, specialite, telephone, contact } = req.body;

	console.log("Signup request received:", email, password, name, role, specialite, telephone, contact);

	// Si le mot de passe n'est pas fourni, on en génère un automatiquement
	if (!password) {
		password = generateRandomPassword();
	}

	try {
		if (!email || !password || !name || !role || !telephone || !contact) {
			throw new Error("All fields are required");
		}

		// Validate role and specialite
		if (role === "collaborateur" && !specialite) {
			return res.status(400).json({
				success: false,
				message: "Specialite is required for the role 'collaborateur'",
			});
		}

		if (role !== "collaborateur" && specialite) {
			return res.status(400).json({
				success: false,
				message: "Specialite is only allowed for the role 'collaborateur'",
			});
		}

		const userAlreadyExists = await User.findOne({ email });

		if (userAlreadyExists) {
			return res.status(400).json({ success: false, message: "User already exists" });
		}

		const plainPassword = password;

		const hashedPassword = await bcryptjs.hash(password, 10);

		const userData = {
			email,
			password: hashedPassword,
			name,
			role,
			telephone,
			contact,
		};

		// Add specialite only if the role is 'collaborateur'
		if (role === "collaborateur") {
			userData.specialite = specialite;
		}

		const user = new User(userData);
		await user.save();

		// Envoyer un email de création de compte
		const transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: "", //remplacez par votre adresse mail
				pass: "", // Utilise un mot de passe d'application Gmail
			},
		});

		const mailOptions = {
			from: "", //remplacez par votre adresse mail
			to: email,
			subject: "Création de votre compte",
			html: `
        <h2>Bienvenue sur notre plateforme !</h2>
        <p>Votre compte a été créé avec succès 🎉</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Mot de passe :</strong> ${plainPassword}</p>
        <p>Merci de vous connecter et de changer votre mot de passe.</p>
      `,
		};

		await transporter.sendMail(mailOptions);

		// Generate JWT token
		const token = generateTokenAndSetCookie(res, user._id, user.role);

		res.status(201).json({
			success: true,
			message: "User created successfully",
			token,
			user: {
				...user._doc,
				password: undefined, // Exclude password from the response
			},
		});
	} catch (error) {
		console.error("Signup Error:", error);
		res.status(400).json({ success: false, message: error.message });
	}
};

export const login = async (req, res) => {
	const { email, password } = req.body;
	try {
		const user = await User.findOne({ email });
		if (!user) {
			console.log("Email not found:", email); // Debugging log
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}

		console.log("Provided password:", password); // Debugging log
		console.log("Stored hashed password:", user.password); // Debugging log

		const isPasswordValid = await bcryptjs.compare(password, user.password);
		console.log("Password comparison result:", isPasswordValid); // Debugging log

		if (!isPasswordValid) {
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}

		const token = generateTokenAndSetCookie(res, user._id, user.role);
		user.lastLogin = new Date();
		await user.save();

		res.status(200).json({
			success: true,
			message: "Logged in successfully",
			token,
			role: user.role,
		});
	} catch (error) {
		console.log("Error in login:", error); // Debugging log
		res.status(400).json({ success: false, message: error.message });
	}
};

export const logout = async (req, res) => {
	res.clearCookie("token");
	res.status(200).json({ success: true, message: "Logged out successfully" });
};

export const forgotPassword = async (req, res) => {
	const { email } = req.body;
	try {
		const user = await User.findOne({ email });

		if (!user) {
			return res.status(400).json({ success: false, message: "User not found" });
		}

		const resetToken = crypto.randomBytes(20).toString("hex");
		const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000;

		user.resetPasswordToken = resetToken;
		user.resetPasswordExpiresAt = resetTokenExpiresAt;
		await user.save();

		await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`);

		res.status(200).json({ success: true, message: "Password reset link sent to your email" });
	} catch (error) {
		console.log("Error in forgotPassword ", error);
		res.status(400).json({ success: false, message: error.message });
	}
};

export const resetPassword = async (req, res) => {
	try {
		const { token } = req.params;
		const { password } = req.body;

		const user = await User.findOne({
			resetPasswordToken: token,
			resetPasswordExpiresAt: { $gt: Date.now() },
		});

		if (!user) {
			return res.status(400).json({ success: false, message: "Invalid or expired reset token" });
		}

		const hashedPassword = await bcryptjs.hash(password, 10);

		user.password = hashedPassword;
		user.resetPasswordToken = undefined;
		user.resetPasswordExpiresAt = undefined;
		await user.save();

		await sendResetSuccessEmail(user.email);

		res.status(200).json({ success: true, message: "Password reset successful" });
	} catch (error) {
		console.log("Error in resetPassword ", error);
		res.status(400).json({ success: false, message: error.message });
	}
};

export const checkAuth = async (req, res) => {
	try {
		const user = await User.findById(req.userId).select("-password");
		if (!user) {
			return res.status(400).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, user });
	} catch (error) {
		console.log("Error in checkAuth ", error);
		res.status(400).json({ success: false, message: error.message });
	}
};
