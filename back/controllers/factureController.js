import multer from "multer";
import path from "path";
import mongoose from "mongoose";
import Facture from "../models/factureModel.js";
import { fileURLToPath } from 'url';
import fs from "fs";

// Configure Multer
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurer multer pour uploader dans /uploads/factures
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads/factures'));
    },
    filename: (req, file, cb) => {
        // Remplace les espaces et mets en minuscules
        const normalizedName = file.originalname.replace(/\s+/g, '-').toLowerCase();
        cb(null, normalizedName);
    }
});

export const upload = multer({ storage }).single('file');

export const uploadFacture = async (req, res) => {
    try {
        const { userId } = req.body;
        const { filename, originalname, path: filePath } = req.file;

        const facture = new Facture({
            userId,
            originalName: originalname,
            storedName: filename,
            filePath: `/uploads/factures/${filename}`,
        });

        await facture.save();

        res.status(201).json({ success: true, message: 'Facture uploadée', facture });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// View Invoice (Owner, Admin, Client) - Stream the file directly
export const viewFacture = async (req, res) => {
    try {
        const factureId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(factureId)) {
            return res.status(400).json({ success: false, message: "ID de facture invalide" });
        }

        const facture = await Facture.findById(factureId);
        if (!facture) {
            return res.status(404).json({ success: false, message: "Facture introuvable" });
        }

        const fileName = path.basename(facture.filePath);
        const filePath = path.join(__dirname, '../uploads/factures', fileName);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ success: false, message: "Fichier introuvable sur le serveur" });
        }

        res.setHeader("Content-Type", "application/pdf"); // Adjust based on file type
        res.setHeader("Content-Disposition", `inline; filename="${facture.originalName}"`);
        fs.createReadStream(filePath).pipe(res);
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Download Invoice (Owner, Admin, Client)
export const downloadFacture = async (req, res) => {
    try {
        const facture = await Facture.findById(req.params.id);
        if (!facture) {
            return res.status(404).json({ success: false, message: "Facture not found" });
        }

        if (
            req.user.role !== "owner" &&
            req.user.role !== "admin" &&
            req.user.role !== "client" &&
            req.user._id.toString() !== facture.userId.toString()
        ) {
            return res.status(403).json({ success: false, message: "Not authorized to download this invoice" });
        }

        const fileName = path.basename(facture.filePath);
        const filePath = path.join(__dirname, '../uploads/factures', fileName);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ success: false, message: "Fichier introuvable sur le serveur" });
        }

        res.setHeader("Content-Disposition", `attachment; filename="${facture.originalName}"`);
        res.download(filePath, facture.originalName, (err) => {
            if (err) {
                console.error("Erreur lors du téléchargement:", err);
                return res.status(500).json({ success: false, message: "Erreur lors du téléchargement du fichier" });
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all invoices (filtered by role)
export const getAllFactures = async (req, res) => {
    try {
        let factures;

        if (req.user.role === "owner" || req.user.role === "admin") {
            factures = await Facture.find().populate("userId", "name email");
        } else if (req.user.role === "client") {
            factures = await Facture.find({ userId: req.user._id });
        } else {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        res.status(200).json({ success: true, factures });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteFacture = async (req, res) => {
    try {
        const facture = await Facture.findById(req.params.id);
        if (!facture) return res.status(404).json({ success: false, message: "Not found" });

        if (
            req.user.role !== "owner" &&
            req.user.role !== "admin" &&
            req.user._id.toString() !== facture.userId.toString()
        ) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const fileName = path.basename(facture.filePath);
        const filePath = path.join(__dirname, '../uploads/factures', fileName);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await facture.deleteOne();
        res.status(200).json({ success: true, message: "Facture supprimée" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};