import express from "express";
import verifyToken from "../middleware/verifyToken.js"; // Token verification
import { checkReadPermissions, checkUpdatePermissions, checkDeletePermissions } from "../middleware/checkPermissions.js";
import { getUsers, getUserById, updateUser, deleteUser, getClients,getGuests, getCollaborateurs, updateUserAccess, createClientAccount, createGuestAccount, createCollaborateurAccount, createOwnerAccount, createAdminAccount, getAdminAccounts } from "../controllers/userController.js";
import User from "../models/userModel.js";
import upload from "../middleware/uploadConfig.js";



const router = express.Router();
router.put(
    "/user/avatar",
    verifyToken,
    upload.single("avatar"),
    async (req, res) => {
        try {
            const updatedUser = await User.findByIdAndUpdate(
                req.userId, // Use req.userId instead of req.user.id
                { avatar: `/uploads/avatars/${req.file.filename}` },
                { new: true }
            );

            if (!updatedUser) {
                return res.status(404).json({ error: "User not found" });
            }

            res.json({ success: true, avatar: updatedUser.avatar });
        } catch (err) {
            res.status(500).json({ error: "Erreur lors de l'envoi du fichier" });
        }
    }
);

// Route to get all users
router.get("/users", getUsers);

// Route to get a specific user by ID
router.get("/user/:id", getUserById);


// Route to update a user by ID
router.put("/user/:id", verifyToken, updateUser);


// Route to delete a user by ID
router.delete("/user/:id", deleteUser);

router.put("/users/:userId/access", updateUserAccess);
router.post("/create-client-account", createClientAccount);
router.post("/createClient", createClientAccount);
router.post("/create-guest-account", createGuestAccount);
router.post("/create-collaborateur-account", createCollaborateurAccount);
router.get("/clients", getClients);

router.get("/guests", getGuests);
router.get("/collaborateurs", getCollaborateurs);
router.post("/createOwner", createOwnerAccount);
router.post("/createAdmin", createAdminAccount);
router.get("/admins", getAdminAccounts);


export default router;
