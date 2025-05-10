"use client";
import React, { useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function CreateAdmin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    lastName: "",
    telephone: "",
    login: "",
    avatar: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:3001/users/createAdmin", formData);
      if (response.data.success) {
        Swal.fire({
          title: "Succès !",
          text: "Compte administrateur créé avec succès.",
          icon: "success",
        });
        navigate("/gererAdmin");
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error("Error creating admin:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.message || "La création du compte administrateur a échoué. Veuillez réessayer.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="mr-3 flex flex-col px-10 pt-8 pb-10 mt-10 w-full bg-white rounded-3xl max-md:px-5 max-md:pb-24 max-md:mt-10 max-md:max-w-full">
            <header className="mt-1.5 text-base text-blue-700">
              <h1>Créer un compte administrateur</h1>
              <div className="flex shrink-0 mt-2 bg-blue-700 rounded-xl h-[3px] w-[114px] max-md:mr-1.5" />
            </header>
            <form onSubmit={handleSubmit} className="mt-8 w-full max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nom</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Prénom</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Login</label>
                  <input
                    type="text"
                    name="login"
                    value={formData.login}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">URL de l'avatar (optionnel)</label>
                  <input
                    type="url"
                    name="avatar"
                    value={formData.avatar}
                    onChange={handleChange}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
              </div>
              <div className="mt-8 flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/gererAdmin")}
                  className="px-5 py-2.5 text-lg text-center text-gray-700 bg-gray-200 rounded-2xl cursor-pointer hover:bg-gray-300"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-5 py-2.5 text-lg text-center text-white bg-blue-700 rounded-2xl cursor-pointer duration-[0.2s] transition-[background-color] hover:bg-blue-800 ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {loading ? "Création..." : "Créer le compte"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CreateAdmin;