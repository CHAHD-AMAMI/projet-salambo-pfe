"use client";
import React, { useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

function CreateActualite() {
  const [formData, setFormData] = useState({
    title: "",
    publicationDebut: "",
    publicationFin: "",
    includeCollaborators: "Non",
    description: "",
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");

    try {
      const token = localStorage.getItem("token"); // Retrieve the token if authentication is required
      const formDataToSend = new FormData();

      // Convert includeCollaborators to a boolean
      const updatedFormData = {
        ...formData,
        includeCollaborators: formData.includeCollaborators === "Oui", // Convert "Oui" to true and "Non" to false
      };

      // Append form data
      Object.keys(updatedFormData).forEach((key) => {
        formDataToSend.append(key, updatedFormData[key]);
      });

      // Append files
      Array.from(files).forEach((file) => {
        formDataToSend.append("files", file);
      });

      // Make the API request
      const response = await axios.post("http://localhost:3001/actualite/", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // Include token if required
        },
      });

      setSuccessMessage("Actualité créée avec succès !");
      console.log("Actualité créée :", response.data);
    } catch (err) {
      console.error("Erreur lors de la création de l'actualité :", err);
      setError(err.response?.data?.error || "Une erreur est survenue");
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
          <section className="ml-3 w-[90%] max-md:ml-0 max-md:w-full mr-0 mr-3 pt-3">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-start py-9 pr-10 pl-20 w-full bg-white rounded-3xl max-md:px-5 max-md:max-w-full"
            >
              <h2 className="text-blue-700 font-medium text-lg mb-4">Créer Actualité</h2>

              {/* Title */}
              <label className="text-neutral-800">Titre</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Titre de l'actualité"
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
                required
              />

              {/* Publication Start Date */}
              <label className="text-neutral-800">Date Publication</label>
              <input
                type="date"
                name="publicationDebut"
                value={formData.publicationDebut}
                onChange={handleChange}
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
                required
              />

              {/* Publication End Date */}
              <label className="text-neutral-800">Date Fin Publication</label>
              <input
                type="date"
                name="publicationFin"
                value={formData.publicationFin}
                onChange={handleChange}
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
                required
              />

              {/* Include Collaborators */}
              <label className="text-neutral-800">Inclure Collaborateurs</label>
              <select
                name="includeCollaborators"
                value={formData.includeCollaborators}
                onChange={handleChange}
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
              >
                <option value="Non">Non</option>
                <option value="Oui">Oui</option>
              </select>

              {/* Description */}
              <label className="text-neutral-800">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description de l'actualité"
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
                rows="5"
                required
              />

              {/* File Upload */}
              <label className="text-neutral-800">Fichiers</label>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="w-full px-3.5 py-2 mt-2 mb-4 border border-gray-300 rounded-md"
              />

              {/* Error Message */}
              {error && <p className="text-red-500">{error}</p>}

              {/* Success Message */}
              {successMessage && <p className="text-green-500">{successMessage}</p>}

              {/* Submit Button */}
              <button
                type="submit"
                className="px-6 py-2 mt-4 text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Créer
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CreateActualite;
