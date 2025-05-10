"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

const UpdateGuest = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    fonction: "",
    login: "",
    password: "••••••", // Masked password by default
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch the existing data for the guest user
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/users/user/${userId}`);
        console.log("API Response:", response);
        const user = response.data.user;
        console.log("Fetched user data:", user);
        setFormData({
          name: user.name || "",
          lastName: user.lastName || "",
          email: user.email || "",
          telephone: user.telephone || "",
          fonction: user.fonction || "",
          login: user.login || "",
          password: "••••••", // Mask the password
        });
      } catch (error) {
        console.error("Error fetching guest data:", error.response || error.message);
        alert("An error occurred while fetching guest data.");
      }
    };

    if (userId) {
      fetchUserData();
    }
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:4000/users/user/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Guest updated successfully!");
      navigate("/guests");
    } catch (error) {
      console.error("Error updating guest:", error);
      alert("An error occurred while updating the guest.");
    } finally {
      setLoading(false);
    }
  };

  console.log("User ID:", userId);

  return (
    <div className="overflow-hidden bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 max-md:flex-col px-3">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>

        <section className="w-full bg-white rounded-3xl p-8 shadow-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Modifier le compte Guest
          </h2>

          {message && (
            <div className="mb-4 text-sm font-medium text-gray-700">{message}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom + Prénom */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block mb-1 text-sm font-medium text-gray-700">
                  Nom *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Nom *"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block mb-1 text-sm font-medium text-gray-700">
                  Prénom *
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Prénom *"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
            </div>

            {/* Fonction */}
            <div>
              <label htmlFor="fonction" className="block mb-1 text-sm font-medium text-gray-700">
                Fonction *
              </label>
              <select
                name="fonction"
                required
                value={formData.fonction}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
              >
                <option value="">Sélectionner une fonction *</option>
                <option value="Apporteur">Apporteur</option>
                <option value="Agent">Agent</option>
                <option value="Propriétaire">Propriétaire</option>
              </select>
            </div>

            {/* Email + Téléphone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
              <div>
                <label htmlFor="telephone" className="block mb-1 text-sm font-medium text-gray-700">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  name="telephone"
                  placeholder="Téléphone *"
                  required
                  value={formData.telephone}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
            </div>

            {/* Login + Password */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="login" className="block mb-1 text-sm font-medium text-gray-700">
                  Login *
                </label>
                <input
                  type="text"
                  name="login"
                  placeholder="Login *"
                  required
                  value={formData.login}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
              <div>
                <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="Mot de passe *"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="p-3 border border-gray-300 rounded-md w-full"
                />
              </div>
            </div>

            <div className="flex justify-between pt-6">
            <button
              type="reset"
              className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
              onClick={navigate.bind(null, "/guests")}
            >
              Annuler
            </button>
       
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-800 transition duration-200"
              >
                {loading ? "Mise à jour..." : "Mettre à jour le compte"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default UpdateGuest;
