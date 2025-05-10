"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

const EditCollaborateur = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    login: "",
    password: "••••••", // Masqué par défaut
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCollaborateur = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/users/user/${userId}`);
        const user = res.data.user;
        console.log("Données récupérées :", user);
        setFormData({
          name: user.name || "",
          lastName: user.lastName || "",
          email: user.email || "",
          telephone: user.telephone || "",
          login: user.login || "",
          password: "••••••",
        });
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
        alert("Impossible de récupérer les informations du collaborateur.");
      }
    };

    if (userId) fetchCollaborateur();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = { ...formData };
    if (formData.password === "••••••") {
      delete payload.password; // N'envoie pas le password si inchangé
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3001/users/user/${userId}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Collaborateur mis à jour avec succès !");
      navigate("/collaborateurs");
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
      alert("Échec de la mise à jour du collaborateur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-100 min-h-screen overflow-hidden">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>

        <section className="w-full bg-white p-8 rounded-3xl shadow-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Modifier un collaborateur
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom + Prénom */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Nom *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Prénom *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>

            {/* Email + Téléphone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Téléphone *</label>
                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>

            {/* Login + Password */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Login *</label>
                <input
                  type="text"
                  name="login"
                  value={formData.login}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Mot de passe *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>

            {/* Boutons */}
            <div className="flex justify-between pt-6">
              <button
                type="button"
                className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
                onClick={() => navigate("/collaborateurs")}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 text-white font-semibold py-3 px-6 rounded hover:bg-blue-800"
              >
                {loading ? "Mise à jour..." : "Mettre à jour"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default EditCollaborateur;
