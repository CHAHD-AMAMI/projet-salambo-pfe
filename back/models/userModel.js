import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true, // Now always required
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    lastName: { 
      type: String, 
      required: false, // Always required
    },
    businessName: {
      type: String,
      required: function () {
        return this.role === "client"; // Nom de la société only for client
      },
    },
    legalForm: {
      type: String,
      required: function () {
        return this.role === "client"; // Forme juridique only for client
      },
    },
    postalCode: {
      type: String,
      required: function () {
        return this.role === "client"; // Code postal only for client
      },
    },
    city: {
      type: String,
      required: function () {
        return this.role === "client"; // Ville only for client
      },
    },
    telephone: {
      type: String,
      required: false, 
    },
    fonction: {
      type: String,
      enum: [
        "Comptable", 
        "Fiscaliste", 
        "Intégrateur", 
        "Consultant-PAE", 
        "Apporteur", 
        "Agent", 
        "Propriétaire"
      ],
      required: function () {
        return this.role === "collaborateur" || this.role === "guest";
      },
    },
    adress:{
      type: String,
      required: function () {
        return this.role === "client"; // Adresse only for client
      },
    },
    login:{
      type: String,
     
    },
    role: {
      type: String,
      enum: ["owner", "admin", "client", "collaborateur", "guest"],
      required: true,
    },
	avatar: {
		type: String,
		default: "/uploads/avatars/default.png",
	  },

    // Password Reset & Verification
    resetPasswordToken: String,
    resetPasswordExpiresAt: Date,
    verificationToken: String,
    verificationTokenExpiresAt: Date,
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
