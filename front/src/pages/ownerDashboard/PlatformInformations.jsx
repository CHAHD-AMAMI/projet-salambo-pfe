"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

function PlatformInformations() {
  const [platformData, setPlatformData] = useState({
    name: "",
    phone: "",
    email: "",
    site: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch platform data when the component is mounted
  useEffect(() => {
    const fetchPlatformData = async () => {
      try {
        const response = await axios.get("http://localhost:3001/platform");
        setPlatformData(response.data || {}); // Populate the form with the fetched data
        setLoading(false);
      } catch (error) {
        console.error("Error fetching platform data:", error);
        setLoading(false);
      }
    };

    fetchPlatformData();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlatformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put("http://localhost:3001/platform", platformData);
      alert("Informations mises à jour avec succès !");
    } catch (error) {
      console.error("Error updating platform data:", error);
      alert("Une erreur s'est produite lors de la mise à jour des informations.");
    }
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="ml-3 pt-5 w-[90%] max-md:ml-0 max-md:w-full mr-0 mr-3 pt-0">
            <form
              className="bg-white rounded-3xl p-6 shadow-md"
              onSubmit={handleSave}
            >
              <h1 className="text-base font-medium text-blue-700 mb-6">
                Gérer les informations de la plateforme
              </h1>
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                {/* Nom */}
                <label className="text-base text-neutral-800 self-center">
                  Nom *
                </label>
                <input
                  type="text"
                  name="name"
                  value={platformData.name}
                  onChange={handleChange}
                  placeholder="Nom de la plateforme"
                  className="w-full px-4 py-2 text-base border border-solid rounded-xl border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* E-mail */}
                <label className="text-base text-neutral-800 self-center">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={platformData.email}
                  onChange={handleChange}
                  placeholder="Adresse e-mail"
                  className="w-full px-4 py-2 text-base border border-solid rounded-xl border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Site Web */}
                <label className="text-base text-neutral-800 self-center">
                  Site Web
                </label>
                <input
                  type="text"
                  name="site"
                  value={platformData.site}
                  onChange={handleChange}
                  placeholder="URL du site web"
                  className="w-full px-4 py-2 text-base border border-solid rounded-xl border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Numéro de téléphone */}
                <label className="text-base text-neutral-800 self-center">
                  Numéro de téléphone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={platformData.phone}
                  onChange={handleChange}
                  placeholder="Numéro de téléphone"
                  className="w-full px-4 py-2 text-base border border-solid rounded-xl border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Description */}
                <label className="text-base text-neutral-800 self-start">
                  Description
                </label>
                <textarea
                  name="description"
                  value={platformData.description}
                  onChange={handleChange}
                  placeholder="Description de la plateforme"
                  className="w-full h-24 px-4 py-2 text-base border border-solid rounded-xl border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                />
              </div>

              {/* Save Button */}
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  className="px-6 py-2 text-white bg-blue-700 rounded-xl hover:bg-blue-800"
                >
                  Mettre à jour
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PlatformInformations;
