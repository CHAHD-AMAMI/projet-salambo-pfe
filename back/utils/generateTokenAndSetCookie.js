import jwt from "jsonwebtoken";

// Modify the function to accept and include the role
export const generateTokenAndSetCookie = (res, userId, role) => {
  // Include the role in the token payload
  const token = jwt.sign(
    { userId, role }, // Include both userId and role in the payload
    process.env.JWT_SECRET,
    { expiresIn: "1d" } // Expires in 1 day
  );

  // Set the token in the response cookie
  res.cookie("token", token, {
    httpOnly: true, // Prevents access to the cookie via client-side JavaScript
    secure: process.env.NODE_ENV === "production", // Secure flag for production
    sameSite: "strict", // Prevents CSRF attacks
    maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
  });

  console.log("Generated Token:", token); // Debugging log to check the token

  return token; // Return the token (optional, since it's stored in the cookie)
};
