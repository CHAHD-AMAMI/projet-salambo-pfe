"use client";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { FaFolder, FaFolderOpen, FaChevronRight, FaChevronDown, FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import Swal from 'sweetalert2';
import api from "../../services/api";

// FolderIcon Component (copied from GererModele)
function FolderIcon() {
    return (
        <div className="mr-2.5" style={{ cursor: "pointer" }}>
            <svg
                width="27"
                height="25"
                viewBox="0 0 27 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="folder-icon"
            >
                <g clipPath="url(#clip0_folder)">
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H1.28205H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
                        fill="#5D5FEF"
                    />
                    <path
                        d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H1.28205H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
                        stroke="white"
                        strokeWidth="0.2"
                    />
                    <rect
                        y="6"
                        width="27"
                        height="18"
                        rx="2"
                        fill="#A5A6F6"
                        stroke="#5D5FEF"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_folder">
                        <rect width="27" height="25" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
}

// Recursive Folder Component
const RecursiveFolder = ({ folder, level = 0, onAddSubfolder, onEdit, onDelete, parentPath = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const { id: modelId } = useParams();
  
  const toggleExpand = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  // Changed to navigate to a new page when folder is clicked
  const handleFolderClick = () => {
    // Navigate to a new URL with the folder's ID
    navigate(`/folder/${modelId}/${folder._id}`);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(folder, parentPath);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(folder, parentPath);
  };

  const handleAddSubfolder = (e) => {
    e.stopPropagation();
    console.log("Add subfolder clicked for:", folder.name, "with path:", parentPath);
    onAddSubfolder(folder, parentPath);
    setIsExpanded(true); // Expand folder after adding subfolder
  };

  return (
    <div className="ml-4" style={{ marginLeft: `${level * 20}px` }}>
      <article className="flex justify-between items-center px-5 py-2.5 rounded-md border border-solid border-slate-200 mb-2 bg-white">
        <div className="flex items-center gap-2">
          {folder.subFolders && folder.subFolders.length > 0 && (
            <button
              onClick={toggleExpand}
              className="focus:outline-none mr-1"
              aria-label={isExpanded ? "Collapse folder" : "Expand folder"}
            >
              {isExpanded ? (
                <FaChevronDown className="text-gray-500" />
              ) : (
                <FaChevronRight className="text-gray-500" />
              )}
            </button>
          )}
          <button
            onClick={handleFolderClick}
            className="focus:outline-none"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <FolderIcon />
          </button>
          <span className="text-sm tracking-normal text-amber-500 max-md:text-xs max-sm:text-xs">
            {folder.name}
          </span>
        </div>
        <div className="flex gap-2.5">
          <button
            className="text-green-600 cursor-pointer"
            onClick={handleAddSubfolder}
            aria-label={`Add subfolder to ${folder.name}`}
          >
            <FaPlus />
          </button>
          <button
            className="text-blue-600 cursor-pointer"
            onClick={handleEdit}
            aria-label={`Edit ${folder.name} folder`}
          >
            <FaEdit />
          </button>
          <button
            className="text-red-600 cursor-pointer"
            onClick={handleDelete}
            aria-label={`Delete ${folder.name} folder`}
          >
            <FaTrash />
          </button>
        </div>
      </article>
      
      {isExpanded && folder.subFolders && folder.subFolders.length > 0 && (
        <div className="pl-4 border-l-2 border-gray-200">
          {folder.subFolders.map((subfolder, index) => (
            <RecursiveFolder
              key={subfolder._id || index}
              folder={subfolder}
              level={level + 1}
              onAddSubfolder={onAddSubfolder}
              onEdit={onEdit}
              onDelete={onDelete}
              parentPath={[...parentPath, folder._id]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// FolderHeader Component
const FolderHeader = ({ title, subtitle, iconUrl, onAddFolder, showBackButton = false, onBack }) => {
  const navigate = useNavigate();
  return (
    <header className="flex justify-between items-center mb-5 max-md:flex-col max-md:items-start max-sm:flex-col max-sm:items-start">
      <div className="flex items-center">
        {showBackButton && (
          <button 
            onClick={onBack}
            className="mr-3 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1">
              <path d="M19 12H5M12 19l-7-7 7-7"></path>
            </svg>
           
          </button>
        )}
               
          <button 
            onClick={()=> navigate("/modeles")}
            className="mr-3 bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md flex items-center"
            aria-label="Retour à la gestion des modèles"
          >
            <i className="ti ti-home text-base mr-1"></i>
          
          </button>
    
        <h1 className="text-xl font-bold tracking-tight text-amber-500">
          {title}
        </h1>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-yellow-800 max-md:text-xl max-sm:text-lg">
        {subtitle}
      </h2>
      <img
        src={iconUrl}
        className="rounded-3xl h-[45px] shadow-[1px_2px_3px_rgba(93,95,239,0.4)] w-[49px] max-md:w-10 max-md:h-9 max-sm:w-9 max-sm:h-8 cursor-pointer"
        alt="Folder structure icon"
        onClick={onAddFolder}
      />
    </header>
  );
};

// Main FolderView Component
const FolderView = () => {
  const { dossierId } = useParams();
  const navigate = useNavigate();
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedFolders, setExpandedFolders] = useState({});

  useEffect(() => {
    const fetchDossier = async () => {
      try {
        setLoading(true);
        
        // Attempt to fetch dossier client by ID
        const response = await api.get(`/DossierClient/${dossierId}`);
        console.log("Dossier API response:", response);
        
        const data = response.data.dossier || response.data;
        
        // Check if the folders property exists, create empty array if not
        if (!data.folders || !Array.isArray(data.folders)) {
          console.warn("Dossier doesn't have folders array, adding empty one");
          data.folders = [];
          
          // Update the backend with empty folders array if needed
          try {
            await api.put(`/DossierClient/${dossierId}`, {
              folders: []
            });
          } catch (updateErr) {
            console.error("Failed to update dossier with empty folders array:", updateErr);
          }
        }
        
        setDossier(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching dossier:", err);
        
        // Improved error handling with detailed message
        const errorMessage = err.response?.data?.message || err.message || "Erreur de connexion au serveur";
        setError(`Erreur lors du chargement du dossier client: ${errorMessage}`);
        
        // Fallback: Try to create mock data for testing UI
        if (process.env.NODE_ENV === 'development') {
          console.log("Setting fallback data for development");
          setDossier({
            _id: dossierId,
            name: "Dossier de test",
            email: "test@example.com",
            createdAt: new Date(),
            stat: "en cours",
            folders: [
              {
                name: "Documents",
                subFolders: [
                  { name: "Factures", subFolders: [] },
                  { name: "Contrats", subFolders: [] }
                ]
              },
              {
                name: "Administratif",
                subFolders: []
              }
            ]
          });
        }
      } finally {
        setLoading(false);
      }
    };

    if (dossierId) {
      fetchDossier();
    }
  }, [dossierId]);

  const toggleFolder = (path) => {
    setExpandedFolders(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  // Add a root-level folder
  const addRootFolder = async () => {
    const { value: folderName } = await Swal.fire({
      title: 'Ajouter un dossier',
      input: 'text',
      inputPlaceholder: 'Nom du dossier',
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return 'Veuillez entrer un nom de dossier!';
        }
      }
    });

    if (folderName) {
      try {
        console.log("Adding root folder:", folderName);
        
        // Create a deep copy of the dossier
        const updatedDossier = JSON.parse(JSON.stringify(dossier));
        
        // Add the new folder at root level
        updatedDossier.folders.push({
          name: folderName,
          subFolders: []
        });
        
        console.log("Updated folders structure:", JSON.stringify(updatedDossier.folders).substring(0, 200) + "...");
        
        // Save the updated structure to the backend
        const response = await api.put(`/DossierClient/${dossierId}`, {
          folders: updatedDossier.folders
        });
        
        console.log("API response:", response.data);
        
        // Update local state with the response data
        if (response.data && response.data.updatedDossier) {
          setDossier(response.data.updatedDossier);
        } else {
          // Fallback to our local update if API doesn't return updated object
          setDossier(updatedDossier);
        }
        
        Swal.fire({
          icon: 'success',
          title: 'Dossier ajouté',
          text: `Le dossier "${folderName}" a été ajouté avec succès.`,
          timer: 2000,
          showConfirmButton: false
        });
      } catch (err) {
        console.error("Erreur lors de l'ajout du dossier:", err);
        console.error("Error details:", err.response?.data || err.message);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de l'ajout du dossier: " + (err.response?.data?.message || err.message)
        });
      }
    }
  };

  // Handle adding a subfolder to an existing folder
  const handleAddSubfolder = async (folder, parentPath) => {
    const { value: folderName } = await Swal.fire({
      title: 'Ajouter un sous-dossier',
      input: 'text',
      inputPlaceholder: 'Nom du dossier',
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return 'Veuillez entrer un nom de dossier!';
        }
      }
    });

    if (folderName) {
      try {
        console.log("Adding subfolder:", folderName, "to parent:", folder.name);
        console.log("Parent path:", parentPath);
        
        // Create a deep copy of the dossier
        const updatedDossier = JSON.parse(JSON.stringify(dossier));
        
        if (parentPath.length === 0) {
          // This is a direct child of a root folder
          const rootFolderIndex = updatedDossier.folders.findIndex(f => f._id === folder._id);
          if (rootFolderIndex === -1) {
            throw new Error("Folder not found in the structure");
          }
          
          // Make sure subFolders array exists
          if (!updatedDossier.folders[rootFolderIndex].subFolders) {
            updatedDossier.folders[rootFolderIndex].subFolders = [];
          }
          
          // Add new subfolder
          updatedDossier.folders[rootFolderIndex].subFolders.push({
            name: folderName,
            subFolders: []
          });
        } else {
          // This is a nested folder, we need to traverse the path
          let currentLevel = updatedDossier.folders;
          let currentFolder = null;
          
          // Find the first folder in the path
          let firstIndex = currentLevel.findIndex(f => f._id === parentPath[0]);
          if (firstIndex === -1) {
            throw new Error("Cannot find the first folder in path");
          }
          
          currentFolder = currentLevel[firstIndex];
          
          // Traverse the path to the parent folder
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!currentFolder.subFolders) {
              currentFolder.subFolders = [];
              break; // If there are no subfolders, we're at the target
            }
            
            const nextIndex = currentFolder.subFolders.findIndex(f => f._id === nextId);
            if (nextIndex === -1) {
              throw new Error(`Cannot find folder with ID ${nextId} in path`);
            }
            
            currentFolder = currentFolder.subFolders[nextIndex];
          }
          
          // Now currentFolder should be our target parent where we want to add the subfolder
          if (!currentFolder.subFolders) {
            currentFolder.subFolders = [];
          }
          
          // Add the new subfolder
          currentFolder.subFolders.push({
            name: folderName,
            subFolders: []
          });
        }
        
        console.log("Updated folders structure:", JSON.stringify(updatedDossier.folders).substring(0, 200) + "...");
        
        // Save the updated structure to the backend
        const response = await api.put(`/DossierClient/${dossierId}`, {
          folders: updatedDossier.folders
        });
        
        console.log("API response:", response.data);
        
        // Update local state with the response data
        if (response.data && response.data.updatedDossier) {
          setDossier(response.data.updatedDossier);
        } else {
          // Fallback to our local update if API doesn't return updated object
          setDossier(updatedDossier);
        }
        
        Swal.fire({
          icon: 'success',
          title: 'Sous-dossier ajouté',
          text: `Le sous-dossier "${folderName}" a été ajouté avec succès.`,
          timer: 2000,
          showConfirmButton: false
        });
      } catch (err) {
        console.error("Erreur lors de l'ajout du sous-dossier:", err);
        console.error("Error details:", err.response?.data || err.message);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de l'ajout du sous-dossier: " + (err.response?.data?.message || err.message)
        });
      }
    }
  };

  // Placeholder for edit functionality
  const handleEditFolder = (folder, parentPath) => {
    console.log("Edit folder:", folder, "Path:", parentPath);
    Swal.fire({
      title: 'Fonctionnalité à venir',
      text: 'L\'édition de dossier sera disponible prochainement.',
      icon: 'info'
    });
  };

  // Placeholder for delete functionality
  const handleDeleteFolder = (folder, parentPath) => {
    console.log("Delete folder:", folder, "Path:", parentPath);
    Swal.fire({
      title: 'Fonctionnalité à venir',
      text: 'La suppression de dossier sera disponible prochainement.',
      icon: 'info'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="sr-only">Chargement...</span>
          </div>
          <p className="mt-2">Chargement de la structure de dossiers...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-xl w-full">
          <div className="text-center text-red-600 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-xl font-bold mb-2">Erreur</h2>
            <p className="mb-4">{error}</p>
            
            <div className="text-left bg-gray-100 p-4 rounded-md text-sm text-gray-700 mb-6">
              <p className="font-bold mb-2">Informations de débogage:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>URL: <code className="bg-gray-200 px-1 rounded">/folderView/{dossierId}</code></li>
                <li>Vérifiez que le serveur backend est en cours d'exécution sur le port 3001</li>
                <li>Vérifiez les informations d'identification et les permissions</li>
                <li>ID du dossier peut être invalide</li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
                onClick={() => navigate("/gererDossierClient")}
              >
                Retour à la liste des dossiers
              </button>
              <button 
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded"
                onClick={() => window.location.reload()}
              >
                Réessayer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dossier) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>Aucun dossier trouvé.</p>
          <button 
            className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => navigate("/gererDossierClient")}
          >
            Retour à la liste des dossiers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">{dossier.name}</h1>
          <p className="text-gray-600">Structure de dossiers</p>
        </div>
        <div className="flex space-x-2">
          <button 
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={addRootFolder}
          >
            <FaPlus className="inline mr-1" /> Ajouter un dossier
          </button>
          <button 
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => navigate("/gererDossierClient")}
          >
            Retour
          </button>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Informations</h2>
          <p><strong>Nom:</strong> {dossier.name}</p>
          <p><strong>Email:</strong> {dossier.email}</p>
          <p><strong>Créé le:</strong> {new Date(dossier.createdAt).toLocaleDateString('fr-FR')}</p>
          <p><strong>Statut:</strong> {dossier.stat}</p>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Structure des dossiers</h2>
          {dossier.folders && dossier.folders.length > 0 ? (
            <div className="border rounded-lg p-4">
              {dossier.folders.map((folder, index) => (
                <RecursiveFolder
                  key={folder._id || index}
                  folder={folder}
                  onAddSubfolder={handleAddSubfolder}
                  onEdit={handleEditFolder}
                  onDelete={handleDeleteFolder}
                  parentPath={[]}
                />
              ))}
            </div>
          ) : (
            <div className="border rounded-lg p-4 text-center">
              <p className="text-gray-500 mb-4">Ce dossier client n'a pas encore de structure de dossiers.</p>
              <button 
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                onClick={addRootFolder}
              >
                <FaPlus className="inline mr-1" /> Ajouter un dossier
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FolderView;