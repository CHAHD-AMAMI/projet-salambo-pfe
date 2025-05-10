import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import Swal from "sweetalert2";

// Create API instance with default config
const api = axios.create({
  baseURL: 'http://localhost:4000',
  withCredentials: true,
});

// Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const ModifierDossier = () => {
  const navigate = useNavigate();
  const { dossierId } = useParams();
  const [dossier, setDossier] = useState({ name: "", modeleDossier: "", groupeDossier: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [groups, setGroups] = useState([]);

  // Fetch dossier data and other needed data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch dossier details
        const dossierRes = await api.get(`/DossierClient/${dossierId}`);
        console.log("Dossier data:", dossierRes.data);
        
        if (!dossierRes.data || !dossierRes.data.dossier) {
          throw new Error("Réponse d'API invalide pour le dossier");
        }
        
        setDossier(dossierRes.data.dossier);
        
        // Fetch templates
        const templatesRes = await api.get('/ModeleDossier');
        console.log("Templates data:", templatesRes.data);
        setTemplates(templatesRes.data.templates || templatesRes.data || []);
        
        // Fetch groupe dossiers
        const groupsRes = await api.get('/groupeDossiers');
        console.log("Groups data:", groupsRes.data);
        setGroups(groupsRes.data.groupes || groupsRes.data || []);
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dossier data:", err);
        setError("Erreur lors de la récupération des données du dossier: " + (err.message || String(err)));
        setLoading(false);
      }
    };
    
    fetchData();
  }, [dossierId]);

  const handleNameChange = (e) => {
    setDossier({ ...dossier, name: e.target.value });
  };

  const handleTemplateChange = (e) => {
    setDossier({ ...dossier, modeleDossier: e.target.value });
  };

  const handleGroupChange = (e) => {
    setDossier({ ...dossier, groupeDossier: e.target.value });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      
      // Safely get IDs from objects or use the value directly if it's already an ID
      const modeleDossierId = typeof dossier.modeleDossier === 'object' && dossier.modeleDossier !== null ? 
        dossier.modeleDossier._id : dossier.modeleDossier;
        
      const groupeDossierId = typeof dossier.groupeDossier === 'object' && dossier.groupeDossier !== null ? 
        dossier.groupeDossier._id : dossier.groupeDossier;
      
      const updateData = {
        name: dossier.name,
        modeleDossier: modeleDossierId,
        groupeDossier: groupeDossierId
      };
      
      console.log("Sending update with data:", updateData);
      
      await api.put(`/DossierClient/${dossierId}`, updateData);
      
      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: 'Dossier mis à jour avec succès',
        timer: 2000,
        showConfirmButton: false
      });
      
      navigate("/GererDossierClient");
    } catch (err) {
      console.error("Error updating dossier:", err);
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: err.response?.data?.message || err.message || 'Une erreur est survenue lors de la mise à jour du dossier'
      });
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="overflow-hidden bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex gap-5">
          <div className="w-[18%]">
            <OwnerSidebar />
          </div>
          <div className="flex-1 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <p className="ml-3 text-blue-500">Chargement...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !dossier) {
    return (
      <div className="overflow-hidden bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex gap-5">
          <div className="w-[18%]">
            <OwnerSidebar />
          </div>
          <div className="flex-1 p-8">
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
              {error || "Dossier introuvable"}
            </div>
            <button
              onClick={() => navigate("/GererDossierClient")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Retour à la liste
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Check if all required data is loaded
  if (!templates.length || !groups.length) {
    return (
      <div className="overflow-hidden bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex gap-5">
          <div className="w-[18%]">
            <OwnerSidebar />
          </div>
          <div className="flex-1 p-8">
            <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg mb-4">
              Chargement des données supplémentaires...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex gap-5">
        <div className="w-[18%]">
          <OwnerSidebar />
        </div>
        <div className="flex-1 p-8">
          <div className="bg-white rounded-xl shadow-md p-8">
            <h1 className="text-2xl font-bold text-blue-700 mb-2">Modifier Dossier</h1>
            <div className="h-1 w-24 bg-blue-700 mb-6 rounded"></div>
            
            <div className="space-y-6">
              {/* Nom du dossier */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-gray-700 font-medium">
                  Nom du dossier <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={dossier.name || ""}
                  onChange={handleNameChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* Template */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="template" className="text-gray-700 font-medium">
                  Modèle de dossier <span className="text-red-500">*</span>
                </label>
                <select
                  id="template"
                  value={typeof dossier.modeleDossier === 'object' && dossier.modeleDossier !== null ? 
                    dossier.modeleDossier._id : dossier.modeleDossier}
                  onChange={handleTemplateChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Sélectionner un modèle --</option>
                  {templates.map(template => (
                    <option key={template._id} value={template._id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Groupe Dossier */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="group" className="text-gray-700 font-medium">
                  Groupe de dossier <span className="text-red-500">*</span>
                </label>
                <select
                  id="group"
                  value={typeof dossier.groupeDossier === 'object' && dossier.groupeDossier !== null ? 
                    dossier.groupeDossier._id : dossier.groupeDossier}
                  onChange={handleGroupChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Sélectionner un groupe --</option>
                  {groups.map(group => (
                    <option key={group._id} value={group._id}>
                      {group.name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Additional info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> {dossier.email || "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Date de création:</strong> {dossier.createdAt ? new Date(dossier.createdAt).toLocaleDateString("fr-FR") : "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Status:</strong> {dossier.stat || "N/A"}
                </p>
              </div>
              
              {/* Buttons */}
              <div className="flex justify-end space-x-4 mt-8">
                <button
                  onClick={() => navigate("/GererDossierClient")}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  disabled={loading}
                >
                  {loading ? "Sauvegarde..." : "Sauvegarder"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModifierDossier; 