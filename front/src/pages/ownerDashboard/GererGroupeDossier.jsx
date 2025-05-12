import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Modal from "../../components/Modal";
import { FaFolder, FaChevronDown, FaChevronUp, FaUsers, FaEdit, FaTrash, FaPen, FaPlus } from "react-icons/fa";

const GererGroupeDossier = () => {
  const [groupes, setGroupes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, title: "", message: "", type: "info" });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState({});
  const [groupDetails, setGroupDetails] = useState({});
  const [editingGroup, setEditingGroup] = useState(null);
  const [editingGroupName, setEditingGroupName] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [migrationData, setMigrationData] = useState({
    showModal: false,
    dossierId: null,
    sourceGroupId: null,
    targetGroupId: ""
  });
  const navigate = useNavigate();

  // Close modal function
  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
  };

  // Show modal function
  const showModal = (title, message, type = "info") => {
    setModal({ isOpen: true, title, message, type });
  };

  const openEditModal = (group) => {
    setEditingGroup(group);
    setEditingGroupName(group.name);
    setShowEditModal(true);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setEditingGroup(null);
    setEditingGroupName("");
  };

  const openCreateModal = () => {
    setShowCreateModal(true);
    setNewGroupName("");
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setNewGroupName("");
  };

  const openMigrationModal = (dossierId, sourceGroupId) => {
    setMigrationData({
      showModal: true,
      dossierId,
      sourceGroupId,
      targetGroupId: ""
    });
  };

  const closeMigrationModal = () => {
    setMigrationData({
      showModal: false,
      dossierId: null,
      sourceGroupId: null,
      targetGroupId: ""
    });
  };

  const fetchAllGroupDetails = async () => {
    try {
      setLoading(true);
      
      // First get all groups with basic info
      const response = await axios.get("http://localhost:4000/groupeDossiers");
      
      // Get detailed info for each group including collaborateur counts
      const detailedGroups = await Promise.all(
        response.data.groupes.map(async (group) => {
          try {
            const detailResponse = await axios.get(`http://localhost:4000/groupeDossiers/${group._id}`);
            
            // Store full details in groupDetails
            setGroupDetails(prev => ({
              ...prev,
              [group._id]: detailResponse.data
            }));
            
            return {
              ...group,
              collaborateurCount: detailResponse.data.collaborateurs?.length || 0,
              dossierCount: detailResponse.data.dossiers?.length || 0
            };
          } catch (err) {
            console.error(`Error fetching details for group ${group._id}:`, err);
            return group;
          }
        })
      );
      
      setGroupes(detailedGroups);
      setLoading(false);
    } catch (err) {
      console.error("Erreur lors de la récupération des groupes :", err);
      setError("Erreur lors de la récupération des groupes.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllGroupDetails();
    
    // Set up auto-refresh every 30 seconds
    const refreshInterval = setInterval(() => {
      fetchAllGroupDetails();
    }, 30000);
    
    // Clean up interval on component unmount
    return () => clearInterval(refreshInterval);
  }, []);

  const handleSaveGroupName = async () => {
    if (!editingGroup || !editingGroupName.trim()) return;
    
    try {
      await axios.put(`http://localhost:4000/groupeDossiers/${editingGroup._id}`, {
        name: editingGroupName
      });
      
      closeEditModal();
      showModal("Succès", "Nom du groupe mis à jour avec succès !", "success");
      
      // Refresh data
      fetchAllGroupDetails();
    } catch (err) {
      console.error("Erreur lors de la mise à jour du nom du groupe :", err);
      showModal("Erreur", "Erreur lors de la mise à jour du nom du groupe.", "error");
    }
  };

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    
    try {
      // Same API endpoint as in AjoutGroupeDossier
      await axios.post("http://localhost:4000/groupeDossiers/create", {
        name: newGroupName
      });
      
      closeCreateModal();
      showModal("Succès", "Groupe créé avec succès!", "success");
      
      // Refresh data
      fetchAllGroupDetails();
    } catch (err) {
      console.error("Erreur lors de la création du groupe :", err);
      showModal("Erreur", err.response?.data?.message || "Erreur lors de la création du groupe.", "error");
    }
  };

  const handleMigration = async () => {
    const { dossierId, sourceGroupId, targetGroupId } = migrationData;
    
    if (!dossierId || !targetGroupId) {
      showModal("Erreur", "Veuillez sélectionner un groupe cible", "error");
      return;
    }
    
    try {
      const response = await axios.post(`http://localhost:4000/groupeDossiers/migrate`, {
        dossierId,
        targetGroupId
      });
      
      if (response.data.success) {
        closeMigrationModal();
        showModal("Succès", "Dossier migré avec succès", "success");
        
        // Refresh all data to update counts
        fetchAllGroupDetails();
      } else {
        showModal("Erreur", response.data.message || "Erreur lors de la migration", "error");
      }
    } catch (err) {
      console.error("Erreur lors de la migration :", err);
      showModal(
        "Erreur", 
        "Erreur lors de la migration: " + (err.response?.data?.message || err.message), 
        "error"
      );
    }
  };

  const toggleGroupExpansion = async (groupId) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  };

  const handleEdit = (e, group) => {
    e.stopPropagation();
    openEditModal(group);
  };

  const handleDeleteClick = (e, groupeId) => {
    e.stopPropagation();
    setConfirmDeleteId(groupeId);
    showModal(
      "Confirmation", 
      "Êtes-vous sûr de vouloir supprimer ce groupe ?", 
      "warning"
    );
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;
    
    try {
      await axios.delete(`http://localhost:4000/groupeDossiers/${confirmDeleteId}`);
      showModal("Succès", "Groupe supprimé avec succès !", "success");
      setGroupes(groupes.filter((g) => g._id !== confirmDeleteId));
      setConfirmDeleteId(null);
      
      // Refresh data
      fetchAllGroupDetails();
    } catch (error) {
      console.error("Erreur lors de la suppression du groupe :", error);
      showModal(
        "Erreur", 
        error.response?.data?.message || "Erreur lors de la suppression du groupe.", 
        "error"
      );
    }
  };

  return (
    <div className="overflow-hidden min-h-screen bg-gray-50">
      <OwnerHeader />
      <div className="max-w-screen-xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-64">
            <OwnerSidebar />
          </div>
          
          <div className="flex-1 mx-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-semibold text-gray-800">Gérer Groupes Dossiers</h1>
                <button
                  onClick={openCreateModal}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-medium flex items-center"
                >
                  <FaPlus className="mr-2" /> Créer un nouveau groupe
                </button>
              </div>
              
              {loading && groupes.length === 0 ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent"></div>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-red-500">{error}</p>
                  <button onClick={fetchAllGroupDetails} className="text-blue-500 underline mt-2">
                    Réessayer
                  </button>
                </div>
              ) : (
                <div>
                  {groupes.map(g => (
                    <div key={g._id} className="mb-4">
                      <div
                        onClick={() => toggleGroupExpansion(g._id)}
                        className={`flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer ${expandedGroups[g._id] ? 'rounded-b-none border-b-0' : ''}`}
                      >
                        <div className="flex items-center">
                          {expandedGroups[g._id] ? <FaChevronUp className="text-blue-500 mr-2" /> : <FaChevronDown className="text-blue-500 mr-2" />}
                          <span className="font-medium">{g.name}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <div className="flex items-center mr-4">
                            <span className="text-sm text-gray-600 mr-2">Dossiers:</span>
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">{g.dossierCount || 0}</span>
                          </div>
                          
                          <div className="flex items-center mr-4">
                            <span className="text-sm text-gray-600 mr-2">Collaborateurs:</span>
                            <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-1 rounded-full">{g.collaborateurCount || 0}</span>
                          </div>
                          
                          <button
                            onClick={(e) => handleEdit(e, g)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded mr-1"
                            title="Modifier"
                          >
                            <FaPen size={14} />
                          </button>
                          
                          <button
                            onClick={(e) => handleDeleteClick(e, g._id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                            title="Supprimer"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                      </div>
                      
                      {expandedGroups[g._id] && (
                        <div className="border border-t-0 border-gray-200 rounded-b-lg bg-white p-4">
                          {/* Dossiers section */}
                          <div className="mb-4">
                            <h3 className="font-medium text-sm mb-2 flex items-center">
                              <FaFolder className="mr-2 text-blue-500" /> Dossiers dans ce groupe
                            </h3>
                            
                            {groupDetails[g._id]?.dossiers && groupDetails[g._id].dossiers.length > 0 ? (
                              <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                  <tr>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date de création</th>
                                    <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                  {groupDetails[g._id].dossiers.map(dossier => (
                                    <tr key={dossier._id} className="hover:bg-gray-50">
                                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                                        <div className="flex items-center">
                                          <FaFolder className="mr-2 text-blue-500" />
                                          <a href={`/folderView/${dossier._id}`} className="hover:underline">{dossier.name}</a>
                                        </div>
                                      </td>
                                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{dossier.email || "N/A"}</td>
                                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                        {dossier.createdAt ? new Date(dossier.createdAt).toLocaleDateString("fr-FR") : "N/A"}
                                      </td>
                                      <td className="px-4 py-3 whitespace-nowrap text-right text-sm">
                                        <div className="flex justify-end space-x-2">
                                          <a
                                            href={`/modifierDossier/${dossier._id}`}
                                            className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md hover:bg-indigo-100"
                                          >
                                            Éditer
                                          </a>
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              openMigrationModal(dossier._id, g._id);
                                            }}
                                            className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md hover:bg-blue-100"
                                          >
                                            Migrer
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            ) : (
                              <div className="text-center py-4 bg-gray-50 rounded-lg">
                                <p className="text-gray-500 text-sm">Aucun dossier dans ce groupe</p>
                              </div>
                            )}
                          </div>
                          
                          {/* Collaborateurs section */}
                          <div>
                            <h3 className="font-medium text-sm mb-2 flex items-center">
                              <FaUsers className="mr-2 text-purple-500" /> Collaborateurs assignés
                            </h3>
                            
                            {groupDetails[g._id]?.collaborateurs && groupDetails[g._id].collaborateurs.length > 0 ? (
                              <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                  <tr>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fonction</th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                  {groupDetails[g._id].collaborateurs.map((collab, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{collab.name || "N/A"}</td>
                                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{collab.email || "N/A"}</td>
                                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{collab.fonction || "N/A"}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            ) : (
                              <div className="text-center py-4 bg-gray-50 rounded-lg">
                                <p className="text-gray-500 text-sm">Aucun collaborateur assigné à ce groupe</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {groupes.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-500 mb-4">Aucun groupe de dossiers trouvé</p>
                      <button
                        onClick={openCreateModal}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
                      >
                        Créer un nouveau groupe
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Confirmation Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={closeModal}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        confirmAction={confirmDeleteId ? handleDelete : null}
        confirmText={confirmDeleteId ? "Supprimer" : null}
        cancelText={confirmDeleteId ? "Annuler" : "Fermer"}
      />
      
      {/* Edit Group Name Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto">
            <div className="px-6 py-4">
              <div className="text-lg font-medium text-gray-900 mb-4">Modifier le nom du groupe</div>
              
              <div className="mb-4">
                <label htmlFor="groupName" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du groupe
                </label>
                <input
                  id="groupName"
                  type="text"
                  value={editingGroupName}
                  onChange={(e) => setEditingGroupName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                onClick={handleSaveGroupName}
                disabled={!editingGroupName.trim()}
              >
                Sauvegarder
              </button>
              <button
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-medium"
                onClick={closeEditModal}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto">
            <div className="px-6 py-4">
              <div className="text-lg font-medium text-gray-900 mb-4">Créer un nouveau groupe</div>
              
              <div className="mb-4">
                <label htmlFor="newGroupName" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du groupe
                </label>
                <input
                  id="newGroupName"
                  type="text"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                onClick={handleCreateGroup}
                disabled={!newGroupName.trim()}
              >
                Créer
              </button>
              <button
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-medium"
                onClick={closeCreateModal}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Migration Modal */}
      {migrationData.showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto">
            <div className="px-6 py-4">
              <div className="text-lg font-medium text-gray-900 mb-4">Migrer vers un autre groupe</div>
              
              <div className="mb-4">
                <label htmlFor="targetGroup" className="block text-sm font-medium text-gray-700 mb-2">
                  Sélectionner le groupe cible
                </label>
                <select
                  id="targetGroup"
                  value={migrationData.targetGroupId}
                  onChange={(e) => setMigrationData({...migrationData, targetGroupId: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                >
                  <option value="">Sélectionner un groupe...</option>
                  {groupes
                    .filter(g => g._id !== migrationData.sourceGroupId)
                    .map(group => (
                      <option key={group._id} value={group._id}>
                        {group.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                onClick={handleMigration}
                disabled={!migrationData.targetGroupId}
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
    </div>
  );
};

export default GererGroupeDossier;