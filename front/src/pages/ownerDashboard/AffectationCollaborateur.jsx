import React, { useState, useEffect } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate, useLocation } from "react-router-dom";
import Select from 'react-select';

function AffectationCollaborateur() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [selectedCollaborateur, setSelectedCollaborateur] = useState("");
  const [fonction, setFonction] = useState("");
  const [clients, setClients] = useState([]);
  const [selectedClients, setSelectedClients] = useState([]);
  const [groupeDossiers, setGroupeDossiers] = useState([]);
  const [selectedGroupes, setSelectedGroupes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Current assignments
  const [currentGroups, setCurrentGroups] = useState([]);
  const [currentDossiers, setCurrentDossiers] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Parse URL query parameters to get collaborateurId if present
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const collabId = searchParams.get('id');
    if (collabId) {
      setSelectedCollaborateur(collabId);
    }
  }, [location]);

  // Fetch collaborateurs, groupeDossiers and clients from the backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch collaborateurs
        const collabResponse = await axios.get("http://localhost:4000/users/collaborateurs");
        if (collabResponse.data && Array.isArray(collabResponse.data.collaborateurs)) {
          setCollaborateurs(collabResponse.data.collaborateurs);
        } else {
          console.error("Unexpected response format for collaborateurs:", collabResponse.data);
          setCollaborateurs([]);
        }

        // Fetch groupeDossiers
        const groupesResponse = await axios.get("http://localhost:4000/groupeDossiers");
        if (groupesResponse.data && Array.isArray(groupesResponse.data.groupes)) {
          setGroupeDossiers(groupesResponse.data.groupes);
        } else {
          console.error("Unexpected response format for groupeDossiers:", groupesResponse.data);
          setGroupeDossiers([]);
        }

        // Fetch clients (DossierClient)
        const clientsResponse = await axios.get("http://localhost:4000/DossierClient")
          .catch(error => {
            console.error("Error fetching dossiers:", error);
            if (error.response) {
              // The request was made and the server responded with a status code
              // that falls out of the range of 2xx
              console.error("Response data:", error.response.data);
              console.error("Response status:", error.response.status);
              console.error("Response headers:", error.response.headers);
            } else if (error.request) {
              // The request was made but no response was received
              console.error("Request made but no response received:", error.request);
            } else {
              // Something happened in setting up the request that triggered an Error
              console.error("Error setting up request:", error.message);
            }
            return { data: { dossiers: [] } }; // Return empty array as fallback
          });

        if (clientsResponse.data && Array.isArray(clientsResponse.data.dossiers)) {
          console.log("Successfully fetched dossiers:", clientsResponse.data.dossiers.length);
          setClients(clientsResponse.data.dossiers);
        } else {
          console.error("Unexpected response format for clients:", clientsResponse.data);
          setClients([]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        setError("Erreur lors de la récupération des données. Veuillez réessayer.");
      }
    };

    fetchData();
  }, []);

  // Fetch current assignments when collaborator changes
  useEffect(() => {
    if (!selectedCollaborateur) {
      setCurrentGroups([]);
      setCurrentDossiers([]);
      return;
    }
    
    const fetchAssignments = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:4000/affectations/collaborateur/${selectedCollaborateur}`);
        
        if (response.data && response.data.success) {
          const affectation = response.data.affectation;
          
          // Set current group assignments
          if (affectation && affectation.assignedGroups) {
            const groups = affectation.assignedGroups.map(g => ({
              id: g.groupId._id || g.groupId,
              name: g.groupId.name || 'Unknown Group',
              type: 'group'
            }));
            setCurrentGroups(groups);
          } else {
            setCurrentGroups([]);
          }
          
          // Set current dossier assignments
          if (affectation && affectation.assignedDossiers) {
            const dossiers = affectation.assignedDossiers.map(d => ({
              id: d.dossierId._id || d.dossierId,
              name: d.dossierId.name || 'Unknown Dossier',
              groupId: d.groupeDossier?._id || d.groupeDossier,
              groupName: d.groupeDossier?.name || 'Unknown Group',
              type: 'dossier'
            }));
            setCurrentDossiers(dossiers);
          } else {
            setCurrentDossiers([]);
          }
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des affectations :", error);
        setError("Erreur lors de la récupération des affectations du collaborateur.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchAssignments();
  }, [selectedCollaborateur]);

  // Handle collaborateur selection
  const handleCollaborateurChange = (e) => {
    const collaborateurId = e.target.value;
    setSelectedCollaborateur(collaborateurId);
    setSelectedGroupes([]);
    setSelectedClients([]);

    // Find the selected collaborateur and set their fonction
    const collaborateur = collaborateurs.find((c) => c._id === collaborateurId);
    if (collaborateur) {
      setFonction(collaborateur.fonction || "");
    } else {
      setFonction("");
    }
  };

  // Handle assignment submission (for both groups and dossiers)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Validate collaborateur selection
    if (!selectedCollaborateur) {
      setError("Veuillez sélectionner un collaborateur.");
      setLoading(false);
      return;
    }

    // Validate that at least one group or dossier is selected
    if (selectedGroupes.length === 0 && selectedClients.length === 0) {
      setError("Veuillez sélectionner au moins un groupe ou un dossier.");
      setLoading(false);
      return;
    }

    try {
      // Extract group IDs
      const groupeIds = selectedGroupes.map(group => group.value);

      // Extract client IDs
      const clientIds = selectedClients.map(client => client.value);

      const payload = {
        collaborateurId: selectedCollaborateur,
        fonction: fonction,
        assignAllDossiers: false,
        selectedDossierIds: clientIds,
        groupeDossierIds: groupeIds
      };
      console.log('Payload:', payload);

      const response = await axios.post("http://localhost:4000/affectations/assign", payload);
      setSuccess("Collaborateur assigné avec succès !");
      console.log("Response:", response.data);
      
      // Update current assignments
      if (response.data.result) {
        // Add newly assigned groups
        if (response.data.result.groupsAssigned && response.data.result.groupsAssigned.length > 0) {
          const newGroups = response.data.result.groupsAssigned.map(g => ({
            id: g.groupId,
            name: g.groupName,
            type: 'group'
          }));
          setCurrentGroups(prev => [...prev, ...newGroups]);
        }
        
        // Add newly assigned dossiers
        if (response.data.result.individualDossiersAssigned && response.data.result.individualDossiersAssigned.length > 0) {
          const newDossiers = response.data.result.individualDossiersAssigned.map(d => ({
            id: d.dossierId,
            name: d.dossierName,
            groupId: d.groupId,
            groupName: d.groupName,
            type: 'dossier'
          }));
          setCurrentDossiers(prev => [...prev, ...newDossiers]);
        }
      }
      
      // Reset selection fields
      setSelectedGroupes([]);
      setSelectedClients([]);
    } catch (error) {
      console.error("Erreur lors de l'affectation :", error.response?.data);
      setError(error.response?.data?.message || "Erreur lors de l'affectation.");
    } finally {
      setLoading(false);
    }
  };

  // Handle removal of an assignment
  const handleRemoveAssignment = async (item) => {
    try {
      setLoading(true);
      
      // Construct the removal payload based on item type
      const payload = {
        collaborateurId: selectedCollaborateur,
        itemType: item.type,
        itemId: item.id
      };
      
      await axios.post("http://localhost:4000/affectations/remove", payload);
      
      // Update local state to reflect removal
      if (item.type === 'group') {
        setCurrentGroups(prev => prev.filter(g => g.id !== item.id));
      } else {
        setCurrentDossiers(prev => prev.filter(d => d.id !== item.id));
      }
      
      setSuccess(`${item.type === 'group' ? 'Groupe' : 'Dossier'} retiré avec succès.`);
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      setError("Erreur lors de la suppression de l'affectation.");
    } finally {
      setLoading(false);
    }
  };

  // Handle navigating to TableauAffectation
  const navigateToTableauAffectation = () => {
    navigate("/owner/tableau-affectation");
  };

  return (
    <div className="overflow-hidden bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto pt-8 gap-5 max-md:flex-col">
        {/* Sidebar */}
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>
        
        {/* Main content */}
        <section className="mt-0 mr-3 w-[90%] max-md:w-full bg-white rounded-xl shadow p-6">
          <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h1 className="text-xl font-semibold text-blue-700">
                Affectation du collaborateur
              </h1>
              <button
                onClick={navigateToTableauAffectation}
                className="py-2 px-4 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Tableau des affectations
              </button>
            </div>
            
            {/* Error and success messages */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                <p className="text-red-700">{error}</p>
              </div>
            )}
            
            {success && (
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                <p className="text-green-700">{success}</p>
              </div>
            )}
            
            {/* Collaborator selection */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[250px]">
                <label className="block mb-2 text-gray-700 font-medium">Nom du collaborateur:</label>
                <select
                  value={selectedCollaborateur}
                  onChange={handleCollaborateurChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionnez un collaborateur</option>
                  {Array.isArray(collaborateurs) &&
                    collaborateurs.map((collaborateur) => (
                      <option key={collaborateur._id} value={collaborateur._id}>
                        {collaborateur.name}
                      </option>
                    ))}
                </select>
              </div>
              
              <div className="flex-1 min-w-[250px]">
                <label className="block mb-2 text-gray-700 font-medium">Fonction:</label>
                <input
                  type="text"
                  value={fonction}
                  disabled
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-gray-50 text-gray-700 focus:outline-none"
                  placeholder="Fonction"
                />
              </div>
            </div>
            
            {/* Current assignments table */}
            {selectedCollaborateur && (
              <div className="mb-8">
                <h2 className="text-lg font-medium text-gray-800 mb-3">Affectations actuelles</h2>
                
                {loading && (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-700"></div>
                  </div>
                )}
                
                {!loading && currentGroups.length === 0 && currentDossiers.length === 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center text-gray-500">
                    Aucune affectation trouvée pour ce collaborateur.
                  </div>
                )}
                
                {!loading && (currentGroups.length > 0 || currentDossiers.length > 0) && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Nom
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Groupe Parent
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {/* Groups */}
                        {currentGroups.map((group) => (
                          <tr key={`group-${group.id}`} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                Groupe
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {group.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              -
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleRemoveAssignment(group)}
                                className="text-red-600 hover:text-red-900 focus:outline-none"
                                disabled={loading}
                              >
                                Retirer
                              </button>
                            </td>
                          </tr>
                        ))}
                        
                        {/* Dossiers */}
                        {currentDossiers.map((dossier) => (
                          <tr key={`dossier-${dossier.id}`} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                Dossier
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {dossier.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {dossier.groupName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleRemoveAssignment(dossier)}
                                className="text-red-600 hover:text-red-900 focus:outline-none"
                                disabled={loading}
                              >
                                Retirer
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
            
            {/* New assignment form */}
            {selectedCollaborateur && (
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h2 className="text-lg font-medium text-gray-800 mb-4">Ajouter de nouvelles affectations</h2>
                
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Group selection */}
                    <div>
                      <label className="block mb-2 text-gray-700 font-medium">Groupes de dossiers:</label>
                      <Select
                        isMulti
                        name="groupeDossiers"
                        options={groupeDossiers
                          .filter(groupe => !currentGroups.some(g => g.id === groupe._id))
                          .map(groupe => ({ 
                            value: groupe._id, 
                            label: groupe.name 
                          }))}
                        className="rounded-lg focus:outline-none"
                        placeholder="Sélectionnez un ou plusieurs groupes"
                        value={selectedGroupes}
                        onChange={setSelectedGroupes}
                        classNamePrefix="select"
                        noOptionsMessage={() => "Tous les groupes sont déjà affectés"}
                      />
                    </div>
                    
                    {/* Individual dossiers selection */}
                    <div>
                      <label className="block mb-2 text-gray-700 font-medium">Dossiers individuels:</label>
                      <Select
                        isMulti
                        name="clients"
                        options={clients
                          .filter(client => !currentDossiers.some(d => d.id === client._id))
                          .map(client => ({ 
                            value: client._id, 
                            label: client.name,
                            group: client.groupeDossier && typeof client.groupeDossier === 'object' 
                              ? client.groupeDossier.name 
                              : 'Sans groupe'
                          }))}
                        className="rounded-lg focus:outline-none"
                        placeholder="Sélectionnez un ou plusieurs dossiers"
                        value={selectedClients}
                        onChange={setSelectedClients}
                        classNamePrefix="select"
                        formatOptionLabel={({ label, group }) => (
                          <div className="flex justify-between">
                            <span>{label}</span>
                            <span className="text-gray-500 text-sm">{group}</span>
                          </div>
                        )}
                        noOptionsMessage={() => "Tous les dossiers sont déjà affectés"}
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={loading || (selectedGroupes.length === 0 && selectedClients.length === 0)}
                      className="py-2 px-6 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-transparent border-t-white border-r-white rounded-full animate-spin mr-2"></div>
                          <span>Chargement...</span>
                        </div>
                      ) : (
                        "Ajouter les affectations"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AffectationCollaborateur;