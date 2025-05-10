import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Modal from "../../components/Modal";

const ModifierGroupeDossier = () => {
  const navigate = useNavigate();
  const { groupeId } = useParams(); // Retrieve groupeId from the route
  const [groupData, setGroupData] = useState(null); // State to store group data
  const [loading, setLoading] = useState(true); // State to handle loading
  const [error, setError] = useState(null); // State to handle errors
  const [dossiers, setDossiers] = useState([]);
  const [availableGroups, setAvailableGroups] = useState([]);
  const [selectedDossier, setSelectedDossier] = useState(null);
  const [targetGroup, setTargetGroup] = useState("");
  const [showMigrationModal, setShowMigrationModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState({ 
    isOpen: false, 
    title: "", 
    message: "", 
    type: "info" 
  });

  // Close notification modal function
  const closeNotificationModal = () => {
    setNotificationModal({ ...notificationModal, isOpen: false });
    // If it was a success message for saving, navigate back to the group list
    if (notificationModal.type === "success" && notificationModal.action === "save") {
      navigate("/groupesDossier");
    }
  };

  // Show notification modal function
  const showNotificationModal = (title, message, type = "info", action = null) => {
    setNotificationModal({ isOpen: true, title, message, type, action });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch group data which includes the populated collaborateurs
        const response = await axios.get(`http://localhost:3001/groupeDossiers/${groupeId}`);
        console.log("Fetched group data:", response.data); 
        
        // Set both group data and dossiers from the response
        setGroupData(response.data); 
        setDossiers(response.data.dossiers || []);
        setLoading(false);
        
        // Fetch all available groups for migration
        const groupsResponse = await axios.get('http://localhost:3001/groupeDossiers');
        // Filter out the current group
        const filteredGroups = groupsResponse.data.groupes.filter(group => group._id !== groupeId);
        setAvailableGroups(filteredGroups);
      } catch (err) {
        console.error("Erreur lors de la récupération des données du groupe :", err);
        setError("Erreur lors de la récupération des données du groupe.");
        setLoading(false);
      }
    };

    fetchData();
  }, [groupeId]);

  const handleNameChange = (e) => {
    setGroupData({ ...groupData, name: e.target.value }); // Update the group name in state
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:3001/groupeDossiers/${groupeId}`, {
        name: groupData.name, // Send the updated name to the backend
      });
      showNotificationModal("Succès", "Nom du groupe mis à jour avec succès !", "success", "save");
    } catch (err) {
      console.error("Erreur lors de la mise à jour du nom du groupe :", err);
      showNotificationModal("Erreur", "Erreur lors de la mise à jour du nom du groupe.", "error");
    }
  };
  
  const openMigrationModal = (dossierId) => {
    setSelectedDossier(dossierId);
    setShowMigrationModal(true);
  };
  
  const closeMigrationModal = () => {
    setShowMigrationModal(false);
    setSelectedDossier(null);
    setTargetGroup("");
  };
  
  const handleMigration = async () => {
    if (!selectedDossier || !targetGroup) {
      showNotificationModal("Erreur", "Veuillez sélectionner un groupe cible", "error");
      return;
    }
    
    try {
      const response = await axios.post(`http://localhost:3001/groupeDossiers/migrate`, {
        dossierId: selectedDossier,
        targetGroupId: targetGroup
      });
      
      if (response.data.success) {
        // Remove the migrated dossier from the list
        setDossiers(dossiers.filter(d => d._id !== selectedDossier));
        closeMigrationModal();
        showNotificationModal("Succès", "Dossier migré avec succès", "success");
      } else {
        showNotificationModal("Erreur", response.data.message || "Erreur lors de la migration", "error");
      }
    } catch (err) {
      console.error("Erreur lors de la migration :", err);
      showNotificationModal(
        "Erreur", 
        "Erreur lors de la migration: " + (err.response?.data?.message || err.message), 
        "error"
      );
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500">Chargement...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="mt-3 mr-3 w-[90%] max-md:w-full flex flex-col items-center">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow p-10 mt-0 border-2 border-blue-200">
              <nav className="mb-8">
                <span className="text-blue-600 font-medium text-lg border-b-2 border-blue-600 pb-1 font-normal">
                  Modifier groupe dossier
                </span>
              </nav>
              <div className="flex flex-col items-center mb-8">
                <label htmlFor="nomgroupe" className="mb-2 text-gray-700 font-medium text-center">
                  Nom groupe
                </label>
                <input
                  id="nomgroupe"
                  type="text"
                  value={groupData.name} // Display the group name
                  onChange={handleNameChange} // Handle changes to the group name
                  className="mb-4 w-80 px-5 py-3 rounded-xl border border-gray-200 text-blue-500 placeholder-blue-300 focus:outline-none text-center text-lg bg-gray-50"
                />
              </div>
              <div className="flex gap-20 justify-center mb-12">
                {/* Collaborateurs */}
                <div className="flex-[1.3] min-w-[320px]">
                  <div className="flex mb-2 text-gray-700 font-semibold text-base">
                    <div className="flex-[1.2]">Membre collaborateur</div>
                    <div className="flex-[1.2]">Spécialité</div>
                    <div className="w-32"></div>
                  </div>
                  {groupData.collaborateurs.map((c, idx) => (
                    <div key={idx} className="flex items-center mb-4">
                      <div className="flex-[1.2]">
                        <input
                          disabled
                          value={c.name}
                          className="w-full px-4 py-2 rounded-lg bg-gray-50 text-gray-700 border border-gray-100"
                        />
                      </div>
                      <div className="flex-[1.2] px-4">
                        <input
                          disabled
                          value={c.fonction.charAt(0).toUpperCase() + c.fonction.slice(1)}
                          className="w-full px-4 py-2 rounded-lg bg-gray-50 text-gray-700 border border-gray-100"
                        />
                      </div>
                      <div className="w-32 flex justify-end">
                        <button className="bg-red-500 text-white px-6 py-2 rounded-xl font-semibold text-base shadow hover:bg-red-600 transition-all">
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Clients */}
                <div className="flex-1 min-w-[320px]">
                  <div className="flex mb-2 text-gray-700 font-semibold text-base">
                    <div className="flex-1">Membres client</div>
                    <div className="w-32"></div>
                  </div>
                  {dossiers.map((d, idx) => (
                    <div key={idx} className="flex items-center mb-4">
                      <div className="flex-1">
                        <input
                          disabled
                          value={d.name}
                          className="w-full px-4 py-2 rounded-lg bg-gray-50 text-gray-700 border border-gray-100"
                        />
                      </div>
                      <div className="w-32 flex justify-end">
                        <button 
                          onClick={() => openMigrationModal(d._id)}
                          className="bg-blue-500 text-white px-6 py-2 rounded-xl font-semibold text-base shadow hover:bg-blue-600 transition-all"
                        >
                          Migrer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  onClick={handleSave} // Save changes to the backend
                  className="px-12 py-3 rounded-xl bg-blue-700 text-white font-semibold text-lg hover:bg-blue-800 transition-all"
                >
                  Sauvegarder
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
      
      {/* Migration Modal - Enhanced with our Modal component styling */}
      {showMigrationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto overflow-hidden">
            <div className="px-6 py-4">
              <div className="text-lg font-medium text-gray-900 mb-4">Migrer vers un autre groupe</div>
              
              <div className="mb-4">
                <label htmlFor="targetGroup" className="block text-sm font-medium text-gray-700 mb-2">
                  Sélectionner le groupe cible
                </label>
                <select
                  id="targetGroup"
                  value={targetGroup}
                  onChange={(e) => setTargetGroup(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                >
                  <option value="">Sélectionner un groupe...</option>
                  {availableGroups.map((group) => (
                    <option key={group._id} value={group._id}>
                      {group.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium"
                onClick={handleMigration}
                disabled={!targetGroup}
              >
                Confirmer
              </button>
              <button
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-medium"
                onClick={closeMigrationModal}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Notification Modal */}
      <Modal
        isOpen={notificationModal.isOpen}
        onClose={closeNotificationModal}
        title={notificationModal.title}
        message={notificationModal.message}
        type={notificationModal.type}
      />
    </div>
  );
};

export default ModifierGroupeDossier;