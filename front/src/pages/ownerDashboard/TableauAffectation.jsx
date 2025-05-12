import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaSort, FaSortUp, FaSortDown } from "react-icons/fa";

function TableauAffectation() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [affectations, setAffectations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  // Search and sort state
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch all collaborateurs
        const collabResponse = await axios.get("http://localhost:4000/users/collaborateurs");
        if (collabResponse.data && Array.isArray(collabResponse.data.collaborateurs)) {
          setCollaborateurs(collabResponse.data.collaborateurs);
          
          // Fetch all affectations for each collaborateur
          const affectationsData = [];
          
          for (const collaborateur of collabResponse.data.collaborateurs) {
            const affectationResponse = await axios.get(
              `http://localhost:4000/affectations/collaborateur/${collaborateur._id}`
            );
            
            if (affectationResponse.data && affectationResponse.data.success) {
              const affectation = affectationResponse.data.affectation;
              
              // Process group assignments
              const groupAssignments = affectation?.assignedGroups?.map(g => ({
                collaborateurId: collaborateur._id,
                collaborateurName: collaborateur.name,
                fonction: collaborateur.fonction || "Non spécifiée",
                type: "Groupe",
                itemId: g.groupId._id || g.groupId,
                itemName: g.groupId.name || "Groupe inconnu",
                parentGroup: "-"
              })) || [];
              
              // Process dossier assignments
              const dossierAssignments = affectation?.assignedDossiers?.map(d => ({
                collaborateurId: collaborateur._id,
                collaborateurName: collaborateur.name,
                fonction: collaborateur.fonction || "Non spécifiée",
                type: "Dossier",
                itemId: d.dossierId._id || d.dossierId,
                itemName: d.dossierId.name || "Dossier inconnu",
                parentGroup: d.groupeDossier?.name || "Sans groupe"
              })) || [];
              
              affectationsData.push(...groupAssignments, ...dossierAssignments);
            }
          }
          
          setAffectations(affectationsData);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        setError("Erreur lors de la récupération des données. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Handle navigation to individual collaborator assignment
  const navigateToCollaborateur = (collaborateurId) => {
    navigate(`/owner/affectation-collaborateur?id=${collaborateurId}`);
  };

  // Sorting handler
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Get sort icon based on current sort state
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="inline ml-1" />;
    return sortConfig.direction === 'ascending' ? 
      <FaSortUp className="inline ml-1 text-blue-600" /> : 
      <FaSortDown className="inline ml-1 text-blue-600" />;
  };

  // Apply search and sort to data
  const filteredAndSortedAffectations = useMemo(() => {
    // First filter the data
    let filtered = [...affectations];
    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.collaborateurName.toLowerCase().includes(lowerCaseSearch) ||
        item.fonction.toLowerCase().includes(lowerCaseSearch) ||
        item.type.toLowerCase().includes(lowerCaseSearch) ||
        item.itemName.toLowerCase().includes(lowerCaseSearch) ||
        item.parentGroup.toLowerCase().includes(lowerCaseSearch)
      );
    }

    // Then sort the data if needed
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [affectations, searchTerm, sortConfig]);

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
                Tableau des Affectations
              </h1>
              <button
                onClick={() => navigate("/affectationCollaborateur")}
                className="py-2 px-4 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Gérer les affectations
              </button>
            </div>
            
            {/* Error message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                <p className="text-red-700">{error}</p>
              </div>
            )}
            
            {/* Search input */}
            <div className="mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  className="w-full py-2 px-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Rechercher par nom, fonction, type, etc."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            {/* Loading indicator */}
            {loading ? (
              <div className="flex justify-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                {filteredAndSortedAffectations.length > 0 ? (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th 
                          scope="col" 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                          onClick={() => requestSort('collaborateurName')}
                        >
                          Collaborateur {getSortIcon('collaborateurName')}
                        </th>
                        <th 
                          scope="col" 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                          onClick={() => requestSort('fonction')}
                        >
                          Fonction {getSortIcon('fonction')}
                        </th>
                        <th 
                          scope="col" 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                          onClick={() => requestSort('type')}
                        >
                          Type {getSortIcon('type')}
                        </th>
                        <th 
                          scope="col" 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                          onClick={() => requestSort('itemName')}
                        >
                          Nom {getSortIcon('itemName')}
                        </th>
                        <th 
                          scope="col" 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                          onClick={() => requestSort('parentGroup')}
                        >
                          Groupe Parent {getSortIcon('parentGroup')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredAndSortedAffectations.map((affectation, index) => (
                        <tr key={`${affectation.collaborateurId}-${affectation.type}-${affectation.itemId}-${index}`} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {affectation.collaborateurName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {affectation.fonction}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              affectation.type === "Groupe" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                            }`}>
                              {affectation.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {affectation.itemName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {affectation.parentGroup}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => navigateToCollaborateur(affectation.collaborateurId)}
                              className="text-blue-600 hover:text-blue-900 focus:outline-none"
                            >
                              Modifier
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center text-gray-500">
                    {searchTerm ? "Aucun résultat trouvé pour cette recherche." : "Aucune affectation trouvée."}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default TableauAffectation; 