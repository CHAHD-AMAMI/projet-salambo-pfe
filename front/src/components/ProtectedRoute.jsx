import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // Check if the token exists

  if (!token) {
    // If no token, redirect to the login page
    return <Navigate to="/seconnecter" replace />;
  }

  return children; // Render the protected component if authenticated
};

export default ProtectedRoute;