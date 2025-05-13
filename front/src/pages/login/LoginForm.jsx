"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // If you're using React Router
import axios from "axios"; // Import Axios

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // React Router hook for navigation

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Reset any previous errors

    console.log("Email:", email); // Debugging log
    console.log("Password:", password); // Debugging log

    try {
      const response = await axios.post("http://localhost:4000/auth/login", {
        email,
        password,
      });

      const data = response.data;
      console.log("Login response data:", data);

      // Save the token in localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("ownerId", data.userId); // Store the token
        console.log("Token saved:", data.token);
      } else {
        console.error("No token received from the server");
        setError("Login failed: No token received");
        return;
      }

      // Redirect based on the user's role
      if (data.role === "owner") {
        navigate("/owner");
      } else {
        console.log("User role not recognized:", data.role);
        setError("Role not recognized");
      }
      if (data.role === "collaborateur") {
        navigate("/collaborateur");
      } else {
        console.log("User role not recognized:", data.role);
        setError("Role not recognized");
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || "An error occurred";
      console.error("Login failed:", errorMessage);
      setError(errorMessage); // Show the error in the UI
    }
  };

  return (
    <form
      className="flex flex-col items-center w-full max-w-md mx-auto"
      onSubmit={handleSubmit}
    >
      <h1 className="mb-9 mt-7 text-3xl font-bold text-center text-zinc-800">
        se connecter
      </h1>

      {/* Email Input */}
      <div className="w-full mb-6">
        <label
          htmlFor="email"
          className="block mb-2 text-base font-medium text-stone-500"
        >
          adresse e-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 text-base border border-solid rounded-xl border-stone-500 border-opacity-30 focus:outline-none focus:ring-2 "
          required
        />
      </div>

      {/* Password Input */}
      <div className="w-full mb-11 relative">
        <label
          htmlFor="password"
          className="block mb-2 text-base font-medium text-stone-500"
        >
          mot de passe
        </label>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 text-base border border-solid rounded-xl border-stone-500 border-opacity-30 focus:outline-none focus:ring-2 "
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute top-9 right-4 text-sm text-stone-500 hover:underline"
        >
          {showPassword ? "cacher" : "afficher"}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <p className="mb-4 text-sm text-red-500">
          {error}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-4 py-3 text-lg font-semibold text-white bg-neutral-900 rounded-3xl hover:bg-neutral-800"
      >
        se connecter
      </button>
    </form>
  );
};
