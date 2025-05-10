"use client";
import React, { useState } from "react";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

const CreateCollaborator = () => {
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    fonction: "",
    login: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    console.log("Submitting form data:", formData); // Log formData for debugging

    try {
      const response = await fetch("http://localhost:4000/users/create-collaborateur-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error("Backend error:", data); // Log backend error
        setMessage(`❌ ${data.message || "Une erreur est survenue."}`);
        return;
      }
      if (data.success) {
        setMessage("✅ Compte collaborateur créé avec succès !");
        setFormData({
          name: "",
          lastName: "",
          email: "",
          telephone: "",
          fonction: "",
          login: "",
          password: "",
        });
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error("Error submitting form:", error); // Log frontend error
      setMessage("❌ Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 max-md:flex-col px-3">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>

        <section className="w-full bg-white rounded-3xl p-8 shadow-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Créer un compte Collaborateur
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
    <option value="Comptable">Comptable</option>
    <option value="Fiscaliste">Fiscaliste</option>
    <option value="Intégrateur">Intégrateur</option>
    <option value="Consultant-PAE">Consultant Paie</option>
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

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-800 transition duration-200"
              >
                {loading ? "Création..." : "Créer le compte"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default CreateCollaborator;
