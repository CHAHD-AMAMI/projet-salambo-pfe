
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import jwt from "jsonwebtoken";
import http from 'http';

import { fileURLToPath } from "url";
import { dirname } from "path";



dotenv.config();

// Import routes
import authRouter from "./routes/authRoute.js";
import actualiteRouter from "./routes/actualiteRoute.js";
import modeleDossierRoutes from "./routes/modeleDossierRoute.js";
import dossierClientRoutes from "./routes/dossierClientRoute.js";
import userRouter from "./routes/userRoute.js";
import factureRoute from "./routes/factureRoute.js";
import platformRoutes from "./routes/platformRoute.js";
import corbeilleRouter from "./routes/corbeilleRoute.js";
import { checkMaintenance } from './middleware/checkMaintenance.js';
import systemRoutes from "./routes/systemRoute.js";
import dataCleanupRoutes from './routes/dataCleanupRoute.js';
import moduleRoutes from './routes/moduleRoute.js';
import backupRoutes from './routes/backupRoute.js';
import groupeDossierRoutes from "./routes/groupeDossierRoute.js";
import affectationRoutes from "./routes/affectationRoute.js";
import fileRoute from './routes/fileRoute.js';
import system from "./routes/system.js";
import contactRoutes from './routes/contact.js';
import statsRoutes from './routes/stats.js';

// Import the corbeille route


console.log(process.env.MONGO_URI); // Check if MONGO_URI is loaded correctly
console.log("JWT Secret:", process.env.JWT_SECRET);
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);



const app = express();
const secret = process.env.JWT_SECRET || "default-secret-key";
const token = jwt.sign(
	{ userId: "someUserId", role: "admin" },
	secret,
	{ expiresIn: "1d" }
);

const server = http.createServer(app);
console.log("Generated Token:", token);
// Middleware
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));//process.env.CLIENT_URL instead of *
app.use(cookieParser());

// Serve uploaded files statically
app.use("/uploads/factures", (req, res, next) => {
	res.setHeader("Access-Control-Allow-Origin", "*"); // Adjust for your domain in production
	res.setHeader("Access-Control-Allow-Methods", "GET, HEAD");
	next();
}, express.static(path.join(__dirname, "uploads/factures")));

// Routes
app.use(checkMaintenance);
app.use("/auth", authRouter);
app.use("/actualite", actualiteRouter);
app.use("/ModeleDossier", modeleDossierRoutes);
app.use("/DossierClient", dossierClientRoutes);
app.use("/corbeille", corbeilleRouter);
app.use("/users", userRouter);
app.use("/factures", factureRoute);
app.use('/platform', platformRoutes);
app.use("/system", systemRoutes);
app.use('/CleanData', dataCleanupRoutes);
app.use('/modules', moduleRoutes);
app.use('/backup', backupRoutes);
app.use("/groupeDossiers", groupeDossierRoutes);
app.use("/affectations", affectationRoutes);
app.use('/files', fileRoute);
app.use("/system1", system);
app.use(contactRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use('/stats', statsRoutes);

app.use('/uploads/factures', express.static(path.join(__dirname, 'uploads/factures')));

// à mettre AVANT les routes publiques
// Use the corbeille route
app.use("/corbeille", corbeilleRouter); // Use the corbeille route


// Fix MaxListenersExceededWarning
process.setMaxListeners(15);
// MongoDB Connection
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
	console.error("❌ Error: MONGO_URI is not defined in the .env file.");
	process.exit(1);
}

const connectDB = async () => {
	try {
		await mongoose.connect(mongoURI, {
			useNewUrlParser: true,
			useUnifiedTopology: true
		});
		console.log("✅ Connexion à MongoDB réussie !");
	} catch (error) {
		console.error("❌ Erreur de connexion à MongoDB :", error.message);
		process.exit(1);
	}
};
connectDB();

// Sample Route
app.get("/", (req, res) => {
	res.send("MERN Authentication & Actualités API is running...");
});




// Start Server
const PORT = process.env.PORT || 3001;
if (process.env.NODE_ENV === "production") {
	const __dirnamePath = path.resolve();
	app.use(express.static(path.join(__dirnamePath, "../front/build")));

	app.get("*", (req, res) => {
		res.sendFile(path.join(__dirnamePath, "../front/build", "index.html"));
	});
}
app.listen(PORT, () => {
	console.log(`🚀 Server is running on port: ${PORT}`);
});
