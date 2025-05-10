import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import Modal from "../../components/Modal";

const AjoutGroupeDossier = () => {
  const [nom, setNom] = useState(""); // State to store the group name
  const [error, setError] = useState(null); // State to handle errors
  const [modal, setModal] = useState({ isOpen: false, title: "", message: "", type: "info" });
  const navigate = useNavigate(); // For navigation after successful creation

  // Close modal function
  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
    if (modal.type === "success") {
      navigate("/groupesDossier");
    }
  };

  // Show modal function
  const showModal = (title, message, type = "info") => {
    setModal({ isOpen: true, title, message, type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    try {
      // Send a POST request to the backend to create a new group
      const response = await axios.post("http://localhost:3001/groupeDossiers/create", {
        name: nom, // Send the group name in the request body
      });

      console.log("Groupe créé avec succès :", response.data);
      
      // Show success modal and navigate after closing
      showModal("Succès", "Groupe créé avec succès!", "success");

    } catch (err) {
      console.error("Erreur lors de la création du groupe :", err);
      setError(err.response?.data?.message || "Erreur lors de la création du groupe.");
      showModal("Erreur", err.response?.data?.message || "Erreur lors de la création du groupe.", "error");
    }
  };

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader/>
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
        <section className="mt-3 w-[90%] max-md:w-full flex flex-col items-center">
          <div className="w-full max-w-md bg-white rounded-xl shadow p-8 mt-0">
            <nav className="mb-8">
              <a href="#" className="text-blue-600 font-medium text-lg border-b-2 border-blue-600 pb-1">
                Gérer Groupe Dossier
              </a>
            </nav>
            <form onSubmit={handleSubmit} className="flex flex-col items-center">
              <label htmlFor="nom" className="mb-3 text-gray-700 font-medium text-center">
                Nom groupe dossier
              </label>
              <input
                id="nom"
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)} // Update state on input change
                placeholder="groupe 1"
                className="mb-8 w-full px-5 py-3 rounded-xl border border-gray-200 text-blue-500 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-200 text-center text-lg bg-white"
              />
              {error && <p className="text-red-500 mb-4">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-green-500 text-white font-semibold text-lg hover:bg-green-600 transition-all"
              >
                Ajouter Groupe Dossier
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
    
    {/* Modal for notifications */}
    <Modal
      isOpen={modal.isOpen}
      onClose={closeModal}
      title={modal.title}
      message={modal.message}
      type={modal.type}
    />
  </div>
  );
};

export default AjoutGroupeDossier;