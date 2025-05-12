"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { FaFolder, FaFolderOpen, FaChevronRight, FaChevronDown, FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import Swal from 'sweetalert2';

// FolderIcon Component
function FolderIcon() {
  return (
    <div className="mr-2" style={{ cursor: "pointer" }}>
      <svg
        width="24"
        height="22"
        viewBox="0 0 27 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="folder-icon"
      >
        <g clipPath="url(#clip0_folder)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H25H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
            fill="#5D5FEF"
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
  
  const toggleExpand = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleFolderClick = () => {
    setIsExpanded(!isExpanded);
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
    onAddSubfolder(folder, parentPath);
    setIsExpanded(true); // Expand folder after adding subfolder
  };

  return (
    <div className="ml-4" style={{ marginLeft: `${level * 20}px` }}>
      <article 
        className="flex justify-between items-center px-4 py-2 rounded-md border border-solid border-slate-200 mb-2 bg-white hover:bg-blue-50 cursor-pointer"
        onClick={handleFolderClick}
      >
        <div className="flex items-center gap-2">
          {folder.subFolders && folder.subFolders.length > 0 && (
            <button
              onClick={toggleExpand}
              className="focus:outline-none mr-1"
              aria-label={isExpanded ? "Réduire dossier" : "Développer dossier"}
            >
              {isExpanded ? (
                <FaChevronDown className="text-gray-500" />
              ) : (
                <FaChevronRight className="text-gray-500" />
              )}
            </button>
          )}
          <FolderIcon />
          <span className="text-sm tracking-normal text-blue-700 font-medium">
            {folder.name}
          </span>
        </div>
        <div className="flex gap-2.5">
          <button
            className="text-green-600 cursor-pointer hover:text-green-800"
            onClick={handleAddSubfolder}
            aria-label={`Ajouter sous-dossier à ${folder.name}`}
          >
            <FaPlus />
          </button>
          <button
            className="text-blue-600 cursor-pointer hover:text-blue-800"
            onClick={handleEdit}
            aria-label={`Modifier ${folder.name}`}
          >
            <FaEdit />
          </button>
          <button
            className="text-red-600 cursor-pointer hover:text-red-800"
            onClick={handleDelete}
            aria-label={`Supprimer ${folder.name}`}
          >
            <FaTrash />
          </button>
        </div>
      </article>
      
      {isExpanded && folder.subFolders && folder.subFolders.length > 0 && (
        <div className="pl-4 border-l-2 border-gray-200">
          {folder.subFolders.map((subfolder, index) => (
            <RecursiveFolder
              key={subfolder.id || index}
              folder={subfolder}
              level={level + 1}
              onAddSubfolder={onAddSubfolder}
              onEdit={onEdit}
              onDelete={onDelete}
              parentPath={[...parentPath, folder.id]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// Main CreateModele Component
function CreateModele() {
  const [treeName, setTreeName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // État pour gérer la structure de dossiers
  const [folders, setFolders] = useState([
    { name: "Documents", subFolders: [], id: "default-1" },
    { name: "Administratif", subFolders: [], id: "default-2" },
    { name: "Comptabilité", subFolders: [], id: "default-3" }
  ]);

  // Ajouter un dossier racine
  const addRootFolder = async () => {
    const { value: folderName } = await Swal.fire({
      title: 'Ajouter un dossier',
      input: 'text',
      inputPlaceholder: 'Nom du dossier',
      showCancelButton: true,
      confirmButtonText: 'Ajouter',
      cancelButtonText: 'Annuler',
      inputValidator: (value) => {
        if (!value) {
          return 'Veuillez entrer un nom de dossier!';
        }
      }
    });

    if (folderName) {
      setFolders([...folders, {
        name: folderName,
        subFolders: [],
        id: `temp-${Date.now()}`
      }]);
    }
  };

  // Ajouter un sous-dossier
  const handleAddSubfolder = async (folder, parentPath) => {
    const { value: folderName } = await Swal.fire({
      title: 'Ajouter un sous-dossier',
      input: 'text',
      inputPlaceholder: 'Nom du sous-dossier',
      showCancelButton: true,
      confirmButtonText: 'Ajouter',
      cancelButtonText: 'Annuler',
      inputValidator: (value) => {
        if (!value) {
          return 'Veuillez entrer un nom de dossier!';
        }
      }
    });

    if (folderName) {
      // Copie profonde de la structure
      const updatedFolders = JSON.parse(JSON.stringify(folders));
      
      // Dossier racine
      if (parentPath.length === 0) {
        const folderIndex = updatedFolders.findIndex(f => f.id === folder.id);
        if (folderIndex !== -1) {
          if (!updatedFolders[folderIndex].subFolders) {
            updatedFolders[folderIndex].subFolders = [];
          }
          updatedFolders[folderIndex].subFolders.push({
            name: folderName,
            subFolders: [],
            id: `temp-${Date.now()}`
          });
        }
      } 
      // Sous-dossier imbriqué
      else {
        let currentLevel = updatedFolders;
        let targetFolder = null;
        
        // Chercher le dossier racine dans le chemin
        const rootIndex = currentLevel.findIndex(f => f.id === parentPath[0]);
        if (rootIndex === -1) {
          console.error("Dossier racine non trouvé");
          return;
        }
        
        targetFolder = currentLevel[rootIndex];
        
        // Si le chemin a plus d'un niveau, parcourir la hiérarchie
        if (parentPath.length > 1) {
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!targetFolder.subFolders) {
              targetFolder.subFolders = [];
              break;
            }
            
            const nextIndex = targetFolder.subFolders.findIndex(f => f.id === nextId);
            if (nextIndex === -1) {
              console.error(`Sous-dossier non trouvé avec ID: ${nextId}`);
              return;
            }
            
            targetFolder = targetFolder.subFolders[nextIndex];
          }
        }
        
        // Chercher le dossier actuel où ajouter le sous-dossier
        const targetIndex = targetFolder.subFolders ? 
          targetFolder.subFolders.findIndex(f => f.id === folder.id) : -1;
          
        if (targetIndex === -1) {
          // Si on ne trouve pas le dossier, on ajoute le sous-dossier au dossier cible courant
          if (!targetFolder.subFolders) {
            targetFolder.subFolders = [];
          }
          if (targetFolder.id === folder.id) {
            targetFolder.subFolders.push({
              name: folderName,
              subFolders: [],
              id: `temp-${Date.now()}`
            });
          } else {
            console.error("Dossier cible non trouvé");
          }
        } else {
          // Sinon, on ajoute au sous-dossier trouvé
          if (!targetFolder.subFolders[targetIndex].subFolders) {
            targetFolder.subFolders[targetIndex].subFolders = [];
          }
          targetFolder.subFolders[targetIndex].subFolders.push({
            name: folderName,
            subFolders: [],
            id: `temp-${Date.now()}`
          });
        }
      }
      
      setFolders(updatedFolders);
    }
  };

  // Modifier un dossier
  const handleEditFolder = async (folder, parentPath) => {
    const { value: newName } = await Swal.fire({
      title: 'Modifier le nom du dossier',
      input: 'text',
      inputValue: folder.name,
      showCancelButton: true,
      confirmButtonText: 'Modifier',
      cancelButtonText: 'Annuler',
      inputValidator: (value) => {
        if (!value) {
          return 'Le nom du dossier ne peut pas être vide!';
        }
      }
    });

    if (newName && newName !== folder.name) {
      // Copie profonde de la structure
      const updatedFolders = JSON.parse(JSON.stringify(folders));
      
      // Dossier racine
      if (parentPath.length === 0) {
        const folderIndex = updatedFolders.findIndex(f => f.id === folder.id);
        if (folderIndex !== -1) {
          updatedFolders[folderIndex].name = newName;
        }
      } 
      // Sous-dossier imbriqué
      else {
        let currentLevel = updatedFolders;
        let targetFolder = null;
        
        // Chercher le dossier racine dans le chemin
        const rootIndex = currentLevel.findIndex(f => f.id === parentPath[0]);
        if (rootIndex === -1) {
          console.error("Dossier racine non trouvé");
          return;
        }
        
        targetFolder = currentLevel[rootIndex];
        
        // Si le chemin a plus d'un niveau, parcourir la hiérarchie
        if (parentPath.length > 1) {
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!targetFolder.subFolders) {
              targetFolder.subFolders = [];
              break;
            }
            
            const nextIndex = targetFolder.subFolders.findIndex(f => f.id === nextId);
            if (nextIndex === -1) {
              console.error(`Sous-dossier non trouvé avec ID: ${nextId}`);
              return;
            }
            
            targetFolder = targetFolder.subFolders[nextIndex];
          }
        }
        
        // Maintenant targetFolder est le dossier parent, chercher le sous-dossier à modifier
        if (!targetFolder.subFolders) {
          targetFolder.subFolders = [];
          return;
        }
        
        const subFolderIndex = targetFolder.subFolders.findIndex(f => f.id === folder.id);
        if (subFolderIndex === -1) {
          console.error(`Sous-dossier cible non trouvé avec ID: ${folder.id}`);
          return;
        }
        
        // Modifier le nom du sous-dossier
        targetFolder.subFolders[subFolderIndex].name = newName;
      }
      
      setFolders(updatedFolders);
    }
  };

  // Supprimer un dossier
  const handleDeleteFolder = async (folder, parentPath) => {
    const result = await Swal.fire({
      title: 'Êtes-vous sûr?',
      text: `Voulez-vous vraiment supprimer le dossier "${folder.name}" et tous ses sous-dossiers?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    });

    if (result.isConfirmed) {
      // Copie profonde de la structure
      const updatedFolders = JSON.parse(JSON.stringify(folders));
      
      // Dossier racine
      if (parentPath.length === 0) {
        const filteredFolders = updatedFolders.filter(f => f.id !== folder.id);
        setFolders(filteredFolders);
      } 
      // Sous-dossier imbriqué
      else {
        let currentLevel = updatedFolders;
        let targetFolder = null;
        
        // Chercher le dossier racine dans le chemin
        const rootIndex = currentLevel.findIndex(f => f.id === parentPath[0]);
        if (rootIndex === -1) {
          console.error("Dossier racine non trouvé");
          return;
        }
        
        targetFolder = currentLevel[rootIndex];
        
        // Si le chemin a plus d'un niveau, parcourir la hiérarchie
        if (parentPath.length > 1) {
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!targetFolder.subFolders) {
              targetFolder.subFolders = [];
              break;
            }
            
            const nextIndex = targetFolder.subFolders.findIndex(f => f.id === nextId);
            if (nextIndex === -1) {
              console.error(`Sous-dossier non trouvé avec ID: ${nextId}`);
              return;
            }
            
            targetFolder = targetFolder.subFolders[nextIndex];
          }
        }
        
        // Maintenant targetFolder est le dossier parent, filtrer le sous-dossier à supprimer
        if (!targetFolder.subFolders) {
          targetFolder.subFolders = [];
          return;
        }
        
        targetFolder.subFolders = targetFolder.subFolders.filter(f => f.id !== folder.id);
        
        setFolders(updatedFolders);
      }
    }
  };

  // Nettoyer les IDs temporaires avant de soumettre
  const cleanFolderStructure = (folders) => {
    return folders.map(folder => {
      const cleanFolder = { name: folder.name };
      
      if (folder.subFolders && folder.subFolders.length > 0) {
        cleanFolder.subFolders = cleanFolderStructure(folder.subFolders);
      } else {
        cleanFolder.subFolders = [];
      }
      
      return cleanFolder;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate input
    if (!treeName.trim()) {
      setError("Le nom de l'arborescence est requis.");
      setLoading(false);
      return;
    }

    // Retrieve JWT token
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Vous devez être connecté pour créer un modèle.");
      setLoading(false);
      navigate("/login");
      return;
    }

    try {
      // Nettoyer la structure avant de l'envoyer
      const cleanedFolders = cleanFolderStructure(folders);
      
      // Make API call to create ModeleDossier with folder structure
      const response = await axios.post(
        "http://localhost:4000/ModeleDossier",
        { 
          name: treeName, 
          folders: cleanedFolders 
        },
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
        navigate(`/modeleView/${newModelId}`);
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
    <div className="bg-zinc-100 min-h-screen overflow-hidden">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>
        <main className="w-full bg-white p-8 rounded-3xl shadow-md">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h1 className="text-2xl font-bold text-blue-700">
              Créer un nouveau modèle d'arborescence
            </h1>
            <img
              src="https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/f57ba129e564263863709d151a531e5485237c3b?placeholderIfAbsent=true"
              alt="Folder icon"
              className="object-contain rounded-3xl aspect-[1.21] shadow-[1px_2px_3px_rgba(93,95,239,0.4)] w-[41px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Formulaire à gauche */}
            <div className="flex flex-col space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l'arborescence *
                </label>
                <input
                  type="text"
                  value={treeName}
                  onChange={(e) => setTreeName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Entrez le nom de l'arborescence"
                  required
                />
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Structure des dossiers</h2>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    Votre modèle contient {folders.length} dossiers principaux. Personnalisez la structure en ajoutant, modifiant ou supprimant des dossiers.
                  </p>
                  <button
                    type="button"
                    onClick={addRootFolder}
                    className="mt-2 px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 flex items-center"
                  >
                    <FaPlus className="mr-2" /> Ajouter un dossier
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mt-4">
                  <p className="text-red-700">{error}</p>
                </div>
              )}
              
              {success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mt-4">
                  <p className="text-green-700">{success}</p>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  className="bg-gray-500 text-white font-semibold py-2 px-6 rounded hover:bg-gray-600"
                  onClick={() => navigate("/modeles")}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-blue-700 text-white font-semibold py-3 px-6 rounded hover:bg-blue-800 disabled:opacity-50"
                >
                  {loading ? "Création en cours..." : "Créer le modèle"}
                </button>
              </div>
            </div>

            {/* Prévisualisation à droite */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Prévisualisation de la structure</h2>
              
              <div className="overflow-auto max-h-[400px]">
                {folders.length > 0 ? (
                  <div className="border rounded-md">
                    {folders.map((folder, index) => (
                      <RecursiveFolder
                        key={folder.id || index}
                        folder={folder}
                        onAddSubfolder={handleAddSubfolder}
                        onEdit={handleEditFolder}
                        onDelete={handleDeleteFolder}
                        parentPath={[]}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <FaFolder className="mx-auto text-4xl mb-2 text-gray-400" />
                    <p>Aucun dossier ajouté pour le moment</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 bg-blue-50 p-3 rounded-md">
                <p className="text-sm text-blue-700">
                  <span className="font-semibold">Conseil :</span> Utilisez les boutons d'actions sur chaque dossier pour :
                </p>
                <ul className="list-disc pl-5 text-sm text-gray-600 mt-1">
                  <li>Ajouter un sous-dossier (<FaPlus className="inline text-green-600" />)</li>
                  <li>Modifier le nom (<FaEdit className="inline text-blue-600" />)</li>
                  <li>Supprimer un dossier (<FaTrash className="inline text-red-600" />)</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CreateModele;

