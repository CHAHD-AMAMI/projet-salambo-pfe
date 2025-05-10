import User from "../models/userModel.js";
import DossierClient from "../models/dossierClientModel.js";
import Corbeille from "../models/corbeilleModel.js";

import bcryptjs from "bcryptjs";
import mongoose from "mongoose";
import crypto from "crypto";

import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";


export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Exclude password from response
    return res.status(200).json({ success: true, users });
  } catch (error) {
    console.error("Error getting users:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid user ID" });
  }
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error getting user by ID:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateUser = async (req, res) => {
  console.log("req.params.id:", req.params.id);
  const { id } = req.params;
  const { email, name, role,  lastName, businessName, legalForm, postalCode, city, telephone, adress, login, function: userFunction, avatar, password } = req.body;

  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Update fields based on the role of the user being updated
    switch (user.role) {
      case "client":
        if (email) user.email = email;
        if (name) user.name = name;
        if (lastName) user.lastName = lastName;
        if (businessName) user.businessName = businessName;
        if (legalForm) user.legalForm = legalForm;
        if (postalCode) user.postalCode = postalCode;
        if (city) user.city = city;
        if (telephone) user.telephone = telephone;
        if (adress) user.adress = adress;
        if (login) user.login = login;
        if (password) {
          const hashedPassword = await bcryptjs.hash(password, 10); // Hash the new password before saving
          user.password = hashedPassword; // Update password if provided
        } // Note: You might want to handle password separately for security reasons  
        break;

      case "collaborateur":
        if (email) user.email = email;
        if (name) user.name = name;
        if (lastName) user.lastName = lastName;
        if (telephone) user.telephone = telephone;
        if (fonction) user.fonction = fonction;
        if (login) user.login = login;
        if (password) {
          const hashedPassword = await bcryptjs.hash(password, 10);
          user.password = hashedPassword; // Hash the new password before saving
        }
        break;


      case "guest":
        if (email) user.email = email;
        if (name) user.name = name;
        if (lastName) user.lastName = lastName;
        if (telephone) user.telephone = telephone;
        if (fonction) user.fonction = fonction;
        if (login) user.login = login;
        if (password) {
          const hashedPassword = await bcryptjs.hash(password, 10);
          user.password = hashedPassword; // Hash the new password before saving
        }
        break;

      case "owner":
        if (email) user.email = email;
        if (name) user.name = name;
        if (lastName) user.lastName = lastName;
        if (telephone) user.telephone = telephone;
        if (login) user.login = login;
        if (avatar) user.avatar = avatar;
        break;

        
      case "admin":
        if (email) user.email = email;
        if (name) user.name = name;
       // Optional: allow role change between admin/owner
        break;

      default:
        return res.status(400).json({ success: false, message: "Unknown user role" });
    }

    // Hash the password if it is being updated
    if (password) {
      const hashedPassword = await bcryptjs.hash(password, 10);
      user.password = hashedPassword;
    }

    await user.save();

    return res.status(200).json({ success: true, message: "User updated successfully", user });

  } catch (error) {
    console.error("Error in updateUser:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
export const deleteUser = async (req, res) => {
  try {
    console.log("Delete request received for user ID:", req.params.id);

    const userId = req.params.id;

    // Check if the user exists
    const user = await User.findById(userId);
    if (!user) {
      console.log("User not found for ID:", userId);
      return res.status(404).json({ success: false, message: "User not found" });
    }

    console.log("User found:", user);

    // Find and delete associated dossier clients
    const userDossiers = await DossierClient.find({ user: userId });
    
    console.log(`Found ${userDossiers.length} dossiers associated with user ${userId}`);
    
    // Move dossiers to corbeille before deleting
    for (const dossier of userDossiers) {
      // Add to corbeille
      const corbeilleItem = new Corbeille({
        type: 'dossierClient',
        deletedData: dossier,
        deletedBy: req.userId || userId, // Use the requester ID or the user's own ID
      });
      
      await corbeilleItem.save();
      
      // Delete the dossier
      await dossier.deleteOne();
    }

    // Delete the user
    await user.deleteOne();
    console.log("User and associated dossiers deleted successfully");

    res.status(200).json({ 
      success: true, 
      message: "User deleted successfully", 
      deletedDossiers: userDossiers.length 
    });
  } catch (error) {
    console.error("Error in deleteUser:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// Le Owner met à jour l'accès d'un user
export const updateUserAccess = async (req, res) => {
  const { userId } = req.params; // ID du user à modifier
  const { acces } = req.body;    // true ou false

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { acces },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.status(200).json({ message: "Accès mis à jour", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search client by name
export const getClientByName = async (name) => {
  try {
    const client = await User.findOne({ name: name, role: "client" });
    return client; // Return the client object
  } catch (error) {
    throw new Error(error.message); // Throw an error to handle it in the calling function
  }
    
};

export const createClientAccount = async (req, res) => {
    const { email, password, name, lastName, businessName, legalForm, postalCode, city, telephone, adress, login} = req.body;
    console.log("Client signup request received:", email, name, lastName);
    console.log("Request body:", req.body); // Log the incoming request body
    try {
      if (!email || !password || !login || !name || !lastName || !businessName || !legalForm || !adress || !postalCode || !city || !telephone) {
        throw new Error("All fields are required");
      }
  
      const userAlreadyExists = await User.findOne({ email });
      if (userAlreadyExists) {
        return res.status(400).json({ success: false, message: "User already exists" });
      }
  
      const hashedPassword = await bcryptjs.hash(password, 10);
  
      const userData = {
        email,
        password: hashedPassword,
        name,
        lastName,
        businessName,
        legalForm,
        postalCode,
        city,
        telephone,
        adress,
        login,
        role: "client",
      };
  
      const user = new User(userData);
      await user.save();
  
      const token = generateTokenAndSetCookie(res, user._id, user.role);
  
      res.status(201).json({
        success: true,
        message: "Client account created successfully",
        token,
        user: {
          ...user._doc,
          password: undefined,
        },
      });
    } catch (error) {
      console.error("Client Signup Error:", error);
      res.status(400).json({ success: false, message: error.message });
    }
  };
  export const createGuestAccount = async (req, res) => {
  const { email, name, lastName, telephone, fonction, login ,password} = req.body;
  console.log("Guest signup request received:", email, name, lastName, login, fonction);

  try {
    // Validate required fields
    if (!email || !name || !lastName || !telephone || !fonction || !password || !login) {
      throw new Error("All fields are required");
    }

    // Check if a user with the same email or login already exists
    const userAlreadyExists = await User.findOne({ $or: [{ email }, { login }] });
    if (userAlreadyExists) {
      return res.status(400).json({ success: false, message: "User with this email or login already exists" });
    }

    // Generate a random password
    const generatedPassword = Math.random().toString(36).slice(-8); // Auto-generate a random password
    const hashedPassword = await bcryptjs.hash(generatedPassword, 10);

    // Create user data
    const userData = {
      email,
      password: hashedPassword,
      name,
      lastName,
      telephone,
      fonction,
      login,
      role: "guest",
    };

    // Save the user to the database
    const user = new User(userData);
    await user.save();

    // Generate a token and set it in the response
    const token = generateTokenAndSetCookie(res, user._id, user.role);

    // Respond with success
    res.status(201).json({
      success: true,
      message: "Guest account created successfully",
      password: generatedPassword, // Send the generated password if needed
      token,
      user: {
        ...user._doc,
        password: undefined, // Exclude the password from the response
      },
    });
  } catch (error) {
    console.error("Guest Signup Error:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};
 export const createCollaborateurAccount = async (req, res) => {
    const { email, password, name, lastName, telephone, fonction,login } = req.body;
    console.log("Collaborateur signup request received:", email, name, lastName,fonction);
  
    try {
      if (!email || !password || !name || !lastName || !telephone || !fonction || !login) {
        throw new Error("All fields are required");
      }
  
      const userAlreadyExists = await User.findOne({ email });
      if (userAlreadyExists) {
        return res.status(400).json({ success: false, message: "User already exists" });
      }
  
      const hashedPassword = await bcryptjs.hash(password, 10);
  
      const userData = {
        email,
        password: hashedPassword,
        name,
        lastName,
        telephone,
        fonction,
        login,
        role: "collaborateur",
      };
  
      const user = new User(userData);
      await user.save();
  
      const token = generateTokenAndSetCookie(res, user._id, user.role);
  
      res.status(201).json({
        success: true,
        message: "Collaborateur account created successfully",
        token,
        user: {
          ...user._doc,
          password: undefined,
        },
      });
    } catch (error) {
      console.error("Collaborateur Signup Error:", error);
      res.status(400).json({ success: false, message: error.message });
    }
  };
export const getClients = async (req, res) => {
  try {
    // Fetch clients with role 'client'
    const clients = await User.find({ role: "client" });

    // Check if clients are found
    if (clients.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No clients found",
      });
    }

    // Send the response with clients
    res.status(200).json({
      success: true,
      clients,
    });
  } catch (error) {
    console.error("Get Clients Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
  
export const getGuests = async (req, res) => {
    try {
      // Fetch users with role 'guest'
      const guests = await User.find({ role: "guest" });
  
      if (guests.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No guest users found",
        });
      }
  
      res.status(200).json({
        success: true,
        guests,
      });
    } catch (error) {
      console.error("Get Guests Error:", error);
      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };
export const getCollaborateurs = async (req, res) => {
    try {
      const collaborateurs = await User.find({ role: "collaborateur" });
  
      if (collaborateurs.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No collaborateurs users found",
        });
      }
  
      res.status(200).json({
        success: true,
        collaborateurs,
      });
    } catch (error) {
      console.error("Get Collaborateurs Error:", error);
      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };
export const createOwnerAccount = async (req, res) => {
    const { email, password, name, lastName, telephone, login, avatar } = req.body;
    console.log("owner signup request received:", email, name, lastName);
  
    try {
      if (!email || !password || !name || !lastName || !telephone || !login) {
        throw new Error("All fields are required");
      }
  
      const userAlreadyExists = await User.findOne({ email });
      if (userAlreadyExists) {
        return res.status(400).json({ success: false, message: "User already exists" });
      }
  
      const hashedPassword = await bcryptjs.hash(password, 10);
  
      const userData = {
        email,
        password: hashedPassword,
        name,
        lastName,
        telephone,
        login,
        avatar,
        role: "owner",
      };
  
      const user = new User(userData);
      await user.save();
  
      const token = generateTokenAndSetCookie(res, user._id, user.role);
  
      res.status(201).json({
        success: true,
        message: "owner account created successfully",
        token,
        user: {
          ...user._doc,
          password: undefined,
        },
      });
    } catch (error) {
      console.error("owner Signup Error:", error);
      res.status(400).json({ success: false, message: error.message });
    }
  };
export const createAdminAccount = async (req, res) => {
    const { email, password, name, lastName, telephone, login, avatar } = req.body;
    console.log("admin signup request received:", email, name, lastName);

    try {
        if (!email || !password || !name || !lastName || !telephone || !login) {
            throw new Error("All fields are required");
        }

        const userAlreadyExists = await User.findOne({ email });
        if (userAlreadyExists) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);

        const userData = {
            email,
            password: hashedPassword,
            name,
            lastName,
            telephone,
            login,
            avatar,
            role: "admin",
       }

        const user = new User(userData);
        await user.save();

        const token = generateTokenAndSetCookie(res, user._id, user.role);

        res.status(201).json({
            success: true,
            message: "Admin account created successfully",
            token,
            user: {
                ...user._doc,
                password: undefined,
            },
        });
    } catch (error) {
        console.error("Admin Signup Error:", error);
        res.status(400).json({ success: false, message: error.message });
    }
};
export const getAdminAccounts = async (req, res) => {
    try {
        const admins = await User.find({ role: "admin" }).select("-password");
        
        if (!admins || admins.length === 0) {
            return res.status(404).json({ success: false, message: "No admin accounts found" });
        }

        res.status(200).json({
            success: true,
            message: "Admin accounts retrieved successfully",
            admins,
        });
    } catch (error) {
        console.error("Get Admin Accounts Error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};