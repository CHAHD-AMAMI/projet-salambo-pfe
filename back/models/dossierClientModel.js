import mongoose from "mongoose";
import GroupeDossier from "./groupeDossierModel.js";

// Import the folder schema from modeleDossierModel.js or redefine it here
// Define the folder schema
const folderSchema = new mongoose.Schema({
	name: { type: String, required: true },
	subFolders: [] // This will be populated after schema definition
});

// Set up the recursive structure after initial definition
folderSchema.add({
	subFolders: [folderSchema]
});

const DossierClientSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		name: {
			type: String,
			required: false,
		},
		email: {
			type: String,
			unique: true,  // This ensures emails are unique
			sparse: true,  // This allows null values without triggering uniqueness errors
		},
		modeleDossier: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "ModeleDossier",
			required: true,
		},
		// Add folders structure copied from the template
		folders: [folderSchema],
		groupeDossier: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "GroupeDossier",
			required: true,
		},
		stat: {
			type: String,
			enum: ['terminé', 'en cours', 'en attente', 'ready'],
			default: 'en attente',
		}
	},
	{ timestamps: true }
);

// Simple function to replace IDs in folder structure
function createFolderCopy(folder) {
	if (!folder) return null;
	
	// Convert to plain object if it's a mongoose document
	const folderObj = folder.toObject ? folder.toObject() : { ...folder };
	
	// Remove _id field to let MongoDB generate a new one
	delete folderObj._id;
	
	// Recursively process subfolders if they exist
	if (folderObj.subFolders && folderObj.subFolders.length > 0) {
		folderObj.subFolders = folderObj.subFolders.map(subfolder => createFolderCopy(subfolder));
	}
	
	return folderObj;
}

// Static method to create a DossierClient from a template
DossierClientSchema.statics.createFromTemplate = async function(template, userId, name, email, groupeDossier = null) {
	try {
		// Create a new object for the folder structure with new IDs
		const foldersCopy = template.folders.map(folder => createFolderCopy(folder));
		
		// Create the new DossierClient with the copied folder structure
		const dossierClient = new this({
			user: userId,
			name: name,
			email: email,
			modeleDossier: template._id,
			folders: foldersCopy,
			groupeDossier: groupeDossier,
			stat: 'ready'
		});
		
		// Save the new DossierClient
		return await dossierClient.save();
	} catch (error) {
		console.error('Error creating DossierClient from template:', error);
		throw error;
	}
};

// Pre-save: Assign default group, set name to user's companyName, and copy user's email
DossierClientSchema.pre('save', async function (next) {
	try {
		// Try to fetch the User 
		console.log('Fetching user with ID:', this.user);
		const user = await mongoose.model('User').findById(this.user);
		
		if (user) {
			console.log('Found user:', user.userName || user._id);
			
			// Set name if not provided
			if (!this.name && user.businessName) {
				console.log('Setting name from user buisinessName:', user.businessName);
				this.name = user.businessName;
			} else if (!this.name) {
				console.log('No name or businessName, setting default name');
				this.name = `Dossier-${Date.now()}`;
			}
			
			// Set email from user if available (critical for avoiding duplicate key error)
			if (user.email && !this.email) {
				console.log('Setting email from user:', user.email);
				// Generate a unique dossier-specific email to avoid conflicts
				this.email = `${user.email}-dossier-${Date.now()}@temp.com`;
			} else if (!this.email) {
				// Generate a unique placeholder email to avoid null conflicts
				console.log('Setting generated email');
				this.email = `dossier-${Date.now()}-${Math.random().toString(36).substring(2, 15)}@temp.com`;
			}
		} else {
			console.log('User not found, setting default values');
			if (!this.name) {
				this.name = `Dossier-${Date.now()}`;
			}
			if (!this.email) {
				// Generate a unique email to avoid null conflicts
				this.email = `dossier-${Date.now()}-${Math.random().toString(36).substring(2, 15)}@temp.com`;
			}
		}

		// Assign default group if none provided
		if (!this.groupeDossier) {
			console.log('No groupeDossier provided, looking for default group');
			let defaultGroup = await GroupeDossier.findOne({ name: 'Default Group' });
			if (!defaultGroup) {
				console.log('Creating default group');
				defaultGroup = await GroupeDossier.create({ name: 'Default Group' });
			}
			this.groupeDossier = defaultGroup._id;
			console.log('Assigned default group:', defaultGroup._id);
		}
		
		next();
	} catch (error) {
		console.error('Error in pre-save middleware:', error);
		next(error);
	}
});

// Export the model
const DossierClient = mongoose.model('DossierClient', DossierClientSchema);
export default DossierClient;