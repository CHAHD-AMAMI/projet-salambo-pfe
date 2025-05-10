"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

// Button Component (internal)
const Button = ({ children, onClick, className = "", disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-8 py-3.5 text-lg font-bold text-center text-white whitespace-nowrap bg-indigo-600 rounded-2xl ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
};

// Main Component
function CreateModele() {
  const [treeName, setTreeName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddClick = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    // Validate input
    if (!treeName.trim()) {
      setError("Le nom de l’arborescence est requis.");
      setLoading(false);
      return;
    }

    // Retrieve JWT token
    const token = localStorage.getItem("token"); // Adjust key if different
    if (!token) {
      setError("Vous devez être connecté pour créer un modèle.");
      setLoading(false);
      navigate("/login"); // Adjust to your login route
      return;
    }

    try {
      // Make API call to create ModeleDossier
      const response = await axios.post(
        "http://localhost:4000/ModeleDossier",
        { name: treeName, folders: [] },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Handle success
      setSuccess("Modèle créé avec succès !");
      const newModelId = response.data.data._id;
      setTimeout(() => {
        navigate(`/folderView/${newModelId}`);
      }, 1000); // Delay to show success message
    } catch (err) {
      console.error("Error creating ModeleDossier:", err);
      const errorMessage =
        err.response?.data?.message ||
        "Erreur lors de la création du modèle.";
      setError(errorMessage);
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
          <main className="relative mt-3 mr-5 pt-3 pb-32 mt-14 w-full bg-white max-md:pb-24 max-md:mt-10 max-md:max-w-full">
            {/* Folder icon in top-right */}
            <div className="mt-10 mr-10 absolute top-4 right-4">
              <img
                src="https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/f57ba129e564263863709d151a531e5485237c3b?placeholderIfAbsent=true"
                alt="Folder icon"
                className="object-contain rounded-3xl aspect-[1.21] shadow-[1px_2px_3px_rgba(93,95,239,0.4)] w-[41px]"
              />
            </div>

            <section className="flex flex-col pr-20 pl-5 max-md:pr-5 max-md:max-w-full">
              <h1 className="self-start ml-4 text-lg font-bold text-blue-700 max-md:ml-2.5">
                Créer un nouveau modèle d'arborescence
              </h1>
              <div className="flex z-10 shrink-0 mt-1.5 ml-4 bg-blue-700 rounded-xl h-[3px] w-[114px] max-md:ml-2.5" />
              <div className="flex shrink-0 max-w-full h-px bg-gray-100 w-[1050px]" />

              <label className="self-center mt-16 text-base text-neutral-800 max-md:mt-10">
                Nom de l’arborescence
              </label>
              <input
                type="text"
                value={treeName}
                onChange={(e) => setTreeName(e.target.value)}
                className="self-center px-5 py-4 mt-3 max-w-full text-base whitespace-nowrap bg-white rounded-2xl border border-solid border-slate-200 text-slate-400 w-[418px]"
                placeholder="Entrez le nom de l’arborescence"
                required
              />
              {error && (
                <p className="self-center mt-2 text-red-500 text-sm">{error}</p>
              )}
              {success && (
                <p className="self-center mt-2 text-green-500 text-sm">
                  {success}
                </p>
              )}
            </section>

            <section className="flex flex-col mt-11 ml-12 max-w-full w-[957px] max-md:mt-10">
              <div className="flex justify-center mt-14 max-md:mt-10">
                <Button onClick={handleAddClick} disabled={loading}>
                  {loading ? "Création en cours..." : "Ajouter"}
                </Button>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

export default CreateModele;