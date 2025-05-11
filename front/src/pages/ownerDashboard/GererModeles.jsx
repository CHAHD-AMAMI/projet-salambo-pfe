"use client";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { FaEdit, FaTrash, FaFolderOpen, FaPlus, FaCopy } from "react-icons/fa";
import Swal from "sweetalert2";

function GererModeles() {
  const [modeles, setModeles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchModeles();
  }, []);

  const fetchModeles = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      console.log("Envoi de la requête à l'API...");
      const response = await axios.get("http://localhost:4000/ModeleDossier", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      console.log("Réponse API brute:", response);
      console.log("Modèles récupérés (response.data):", response.data);
      console.log("Type de response.data:", typeof response.data);
      
      if (response.data && response.data.data) {
        console.log("Structure détectée: { data: [...] }");
        console.log("Type de response.data.data:", typeof response.data.data);
        console.log("Est un tableau:", Array.isArray(response.data.data));
      }
      
      // Vérifier la structure de la réponse et extraire les données correctement
      if (response.data) {
        // La structure peut être { data: [...] } ou directement un tableau
        const modelesData = response.data.data || response.data;
        
        // S'assurer que modelesData est un tableau
        const modelesArray = Array.isArray(modelesData) ? modelesData : [];
        console.log("Modèles extraits après traitement:", modelesArray);
        console.log("Nombre de modèles trouvés:", modelesArray.length);
        
        setModeles(modelesArray);
      } else {
        console.log("Aucune donnée dans la réponse API");
        setModeles([]);
      }
      
      setError("");
    } catch (err) {
      console.error("Erreur lors de la récupération des modèles:", err);
      setError(
        "Impossible de charger les modèles. Veuillez réessayer plus tard."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreateModele = () => {
    navigate("/createModele");
  };

  const handleViewModele = (modeleId) => {
    navigate(`/folderView/${modeleId}`);
  };

  const handleEditModele = (modeleId) => {
    navigate(`/editModele/${modeleId}`);
  };

  const handleDeleteModele = async (modeleId, modeleName) => {
    try {
      const result = await Swal.fire({
        title: "Êtes-vous sûr?",
        text: `Voulez-vous supprimer le modèle "${modeleName}"? Cette action est irréversible.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Oui, supprimer",
        cancelButtonText: "Annuler",
      });

      if (result.isConfirmed) {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:4000/ModeleDossier/${modeleId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Mettre à jour la liste après suppression
        setModeles(modeles.filter((model) => model._id !== modeleId));

        Swal.fire({
          title: "Supprimé!",
          text: `Le modèle "${modeleName}" a été supprimé avec succès.`,
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      console.error("Erreur lors de la suppression du modèle:", err);
      Swal.fire({
        title: "Erreur",
        text:
          "Une erreur est survenue lors de la suppression du modèle. Veuillez réessayer.",
        icon: "error",
      });
    }
  };

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  return (
    <div className="bg-zinc-100 min-h-screen overflow-hidden">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>

        <section className="w-full bg-white p-8 rounded-3xl shadow-md">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-blue-700">
              Gestion des modèles
            </h1>
            <button
              onClick={handleCreateModele}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center"
            >
              <FaPlus className="mr-2" /> Nouveau modèle
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : modeles.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nom du modèle
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date de création
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nombre de dossiers
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {modeles.map((modele) => (
                    <tr key={modele._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FaFolderOpen className="text-yellow-500 mr-3" />
                          <div className="text-sm font-medium text-gray-900">
                            {modele.name}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(modele.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {modele.folders ? modele.folders.length : 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-3">
                          <button
                            onClick={() => navigate(`/modeleView/${modele._id}`)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Voir le modèle"
                          >
                            <FaFolderOpen />
                          </button>
                          <button
                            onClick={() => handleDeleteModele(modele._id, modele.name)}
                            className="text-red-600 hover:text-red-900"
                            title="Supprimer le modèle"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <FaFolderOpen className="text-gray-400 text-5xl mx-auto mb-4" />
              <h2 className="text-xl font-medium text-gray-600 mb-2">
                Aucun modèle disponible
              </h2>
              <p className="text-gray-500 mb-6">
                Vous n'avez pas encore créé de modèle d'arborescence.
              </p>
              <button
                onClick={handleCreateModele}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg"
              >
                Créer votre premier modèle
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default GererModeles; 