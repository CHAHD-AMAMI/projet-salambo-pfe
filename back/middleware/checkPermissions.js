// middleware/checkCreatePermissions.js
const rolePermissions = {
    owner: ['client', 'admin', 'guest', 'collaborateur'], // Owner can create these roles
    admin: ['client', 'guest', 'collaborateur'], // Admin cannot create an owner
    client: [], // Client cannot create any roles
};

export const checkCreatePermissions = (req, res, next) => {
    const creatorRole = req.user?.role; // Safely access role
    const targetRole = req.body.role; // Role being created

    console.log("Creator Role:", creatorRole); // Debugging
    console.log("Target Role:", targetRole); // Debugging

    if (!creatorRole) {
        return res.status(403).json({
            success: false,
            message: "Unauthorized - Role not found",
        });
    }

    const allowedRoles = rolePermissions[creatorRole];

    if (!allowedRoles || !allowedRoles.includes(targetRole)) {
        console.log(`Permission denied: ${creatorRole} cannot create ${targetRole}`);
        return res.status(403).json({
            success: false,
            message: `You are not allowed to create a ${targetRole} account.`,
        });
    }

    console.log(`Permission granted: ${creatorRole} can create ${targetRole}`);
    next(); // Permission granted
};
export const checkReadPermissions = (req, res, next) => {
    if (req.user?.role !== 'owner' && req.user?.role !== 'admin') {
        return res.status(403).json({ success: false, message: "Not authorized to read user data" });
    }
    next();
};

export const checkUpdatePermissions = (req, res, next) => {
    if (req.user?.role !== 'owner' && req.user?.role !== 'admin') {
        return res.status(403).json({ success: false, message: "Not authorized to update user data" });
    }
    next();
};

export const checkDeletePermissions = (req, res, next) => {
    if (req.user?.role !== 'owner' && req.user?.role !== 'admin') {
        return res.status(403).json({ success: false, message: "Not authorized to delete user data" });
    }
    next();
};



