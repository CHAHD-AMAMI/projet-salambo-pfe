"use client";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { FaFolder, FaFolderOpen, FaChevronRight, FaChevronDown, FaPlus, FaTrash, FaEdit, FaCopy } from 'react-icons/fa';
import Swal from 'sweetalert2';

// FolderIcon Component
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
                        d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H25H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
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
  
  const toggleExpand = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleFolderClick = () => {
    // Pour les modèles, on veut juste expandre le dossier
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
        className="flex justify-between items-center px-5 py-2.5 rounded-md border border-solid border-slate-200 mb-2 bg-white hover:bg-blue-50 cursor-pointer"
        onClick={handleFolderClick}
      >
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
          <FolderIcon />
          <span className="text-sm tracking-normal text-blue-700 font-medium">
            {folder.name}
          </span>
        </div>
        <div className="flex gap-2.5">
          <button
            className="text-green-600 cursor-pointer hover:text-green-800"
            onClick={handleAddSubfolder}
            aria-label={`Add subfolder to ${folder.name}`}
          >
            <FaPlus />
          </button>
          <button
            className="text-blue-600 cursor-pointer hover:text-blue-800"
            onClick={handleEdit}
            aria-label={`Edit ${folder.name} folder`}
          >
            <FaEdit />
          </button>
          <button
            className="text-red-600 cursor-pointer hover:text-red-800"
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

// Main ModeleView Component
const ModeleView = () => {
  const { id: modeleId } = useParams();
  const navigate = useNavigate();
  const [modele, setModele] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchModele = async () => {
      try {
        setLoading(true);
        
        // Récupérer le modèle par son ID
        const response = await axios.get(`http://localhost:4000/ModeleDossier/${modeleId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        });
        
        console.log("Modèle API response:", response);
        
        const data = response.data.data || response.data;
        
        // Vérifier si folders existe, sinon créer un tableau vide
        if (!data.folders || !Array.isArray(data.folders)) {
          console.warn("Le modèle n'a pas de tableau de dossiers, ajout d'un tableau vide");
          data.folders = [];
        }
        
        setModele(data);
        setError(null);
      } catch (err) {
        console.error("Erreur lors de la récupération du modèle:", err);
        
        // Gestion d'erreur améliorée
        const errorMessage = err.response?.data?.message || err.message || "Erreur de connexion au serveur";
        setError(`Erreur lors du chargement du modèle: ${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    if (modeleId) {
      fetchModele();
    }
  }, [modeleId]);

  // Ajouter un dossier à la racine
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
      try {
        console.log("Ajout d'un dossier racine:", folderName);
        
        // Copie profonde du modèle
        const updatedModele = JSON.parse(JSON.stringify(modele));
        
        // Ajouter le nouveau dossier à la racine
        updatedModele.folders.push({
          name: folderName,
          subFolders: []
        });
        
        // Sauvegarder la structure mise à jour
        const response = await axios.put(`http://localhost:4000/ModeleDossier/${modeleId}`, 
          { folders: updatedModele.folders },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json"
            }
          }
        );
        
        console.log("API response:", response.data);
        
        // Mettre à jour l'état local
        if (response.data && response.data.data) {
          setModele(response.data.data);
        } else {
          // Utiliser notre mise à jour locale si l'API ne renvoie pas l'objet mis à jour
          setModele(updatedModele);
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
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de l'ajout du dossier: " + (err.response?.data?.message || err.message)
        });
      }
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
      try {
        // Copie profonde du modèle
        const updatedModele = JSON.parse(JSON.stringify(modele));
        
        // Recherche du dossier parent
        if (parentPath.length === 0) {
          // C'est un enfant direct d'un dossier racine
          const rootFolderIndex = updatedModele.folders.findIndex(f => f._id === folder._id);
          if (rootFolderIndex === -1) {
            throw new Error("Dossier non trouvé dans la structure");
          }
          
          if (!updatedModele.folders[rootFolderIndex].subFolders) {
            updatedModele.folders[rootFolderIndex].subFolders = [];
          }
          
          updatedModele.folders[rootFolderIndex].subFolders.push({
            name: folderName,
            subFolders: []
          });
        } else {
          // C'est un dossier imbriqué, nous devons parcourir le chemin
          let currentLevel = updatedModele.folders;
          let currentFolder = null;
          
          let firstIndex = currentLevel.findIndex(f => f._id === parentPath[0]);
          if (firstIndex === -1) {
            throw new Error("Impossible de trouver le premier dossier dans le chemin");
          }
          
          currentFolder = currentLevel[firstIndex];
          
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!currentFolder.subFolders) {
              currentFolder.subFolders = [];
              break;
            }
            
            const nextIndex = currentFolder.subFolders.findIndex(f => f._id === nextId);
            if (nextIndex === -1) {
              throw new Error(`Impossible de trouver le dossier avec l'ID ${nextId} dans le chemin`);
            }
            
            currentFolder = currentFolder.subFolders[nextIndex];
          }
          
          if (!currentFolder.subFolders) {
            currentFolder.subFolders = [];
          }
          
          currentFolder.subFolders.push({
            name: folderName,
            subFolders: []
          });
        }
        
        // Sauvegarder la structure mise à jour
        const response = await axios.put(`http://localhost:4000/ModeleDossier/${modeleId}`, 
          { folders: updatedModele.folders },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json"
            }
          }
        );
        
        // Mettre à jour l'état local
        if (response.data && response.data.data) {
          setModele(response.data.data);
        } else {
          // Utiliser notre mise à jour locale si l'API ne renvoie pas l'objet mis à jour
          setModele(updatedModele);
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
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de l'ajout du sous-dossier: " + (err.response?.data?.message || err.message)
        });
      }
    }
  };

  // Éditer un dossier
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
      try {
        // Copie profonde du modèle
        const updatedModele = JSON.parse(JSON.stringify(modele));
        
        // Recherche du dossier à modifier
        if (parentPath.length === 0) {
          // C'est un dossier racine
          const rootFolderIndex = updatedModele.folders.findIndex(f => f._id === folder._id);
          if (rootFolderIndex === -1) {
            throw new Error("Dossier non trouvé dans la structure");
          }
          
          updatedModele.folders[rootFolderIndex].name = newName;
        } else {
          // C'est un dossier imbriqué
          let currentLevel = updatedModele.folders;
          let currentFolder = null;
          
          let firstIndex = currentLevel.findIndex(f => f._id === parentPath[0]);
          if (firstIndex === -1) {
            throw new Error("Impossible de trouver le premier dossier dans le chemin");
          }
          
          currentFolder = currentLevel[firstIndex];
          
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!currentFolder.subFolders) {
              break;
            }
            
            const nextIndex = currentFolder.subFolders.findIndex(f => f._id === nextId);
            if (nextIndex === -1) {
              throw new Error(`Impossible de trouver le dossier avec l'ID ${nextId} dans le chemin`);
            }
            
            currentFolder = currentFolder.subFolders[nextIndex];
          }
          
          // Trouver le dossier à modifier dans les sous-dossiers du dossier courant
          const targetIndex = currentFolder.subFolders.findIndex(f => f._id === folder._id);
          if (targetIndex === -1) {
            throw new Error(`Impossible de trouver le dossier avec l'ID ${folder._id}`);
          }
          
          currentFolder.subFolders[targetIndex].name = newName;
        }
        
        // Sauvegarder la structure mise à jour
        const response = await axios.put(`http://localhost:4000/ModeleDossier/${modeleId}`, 
          { folders: updatedModele.folders },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json"
            }
          }
        );
        
        // Mettre à jour l'état local
        if (response.data && response.data.data) {
          setModele(response.data.data);
        } else {
          // Utiliser notre mise à jour locale si l'API ne renvoie pas l'objet mis à jour
          setModele(updatedModele);
        }
        
        Swal.fire({
          icon: 'success',
          title: 'Dossier modifié',
          text: `Le nom du dossier a été modifié avec succès.`,
          timer: 2000,
          showConfirmButton: false
        });
      } catch (err) {
        console.error("Erreur lors de la modification du dossier:", err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de la modification du dossier: " + (err.response?.data?.message || err.message)
        });
      }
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
      try {
        // Copie profonde du modèle
        const updatedModele = JSON.parse(JSON.stringify(modele));
        
        // Recherche du dossier à supprimer
        if (parentPath.length === 0) {
          // C'est un dossier racine
          updatedModele.folders = updatedModele.folders.filter(f => f._id !== folder._id);
        } else {
          // C'est un dossier imbriqué
          let currentLevel = updatedModele.folders;
          let currentFolder = null;
          
          let firstIndex = currentLevel.findIndex(f => f._id === parentPath[0]);
          if (firstIndex === -1) {
            throw new Error("Impossible de trouver le premier dossier dans le chemin");
          }
          
          currentFolder = currentLevel[firstIndex];
          
          for (let i = 1; i < parentPath.length; i++) {
            const nextId = parentPath[i];
            if (!currentFolder.subFolders) {
              break;
            }
            
            const nextIndex = currentFolder.subFolders.findIndex(f => f._id === nextId);
            if (nextIndex === -1) {
              throw new Error(`Impossible de trouver le dossier avec l'ID ${nextId} dans le chemin`);
            }
            
            currentFolder = currentFolder.subFolders[nextIndex];
          }
          
          // Filtrer le dossier à supprimer des sous-dossiers du dossier courant
          currentFolder.subFolders = currentFolder.subFolders.filter(f => f._id !== folder._id);
        }
        
        // Sauvegarder la structure mise à jour
        const response = await axios.put(`http://localhost:4000/ModeleDossier/${modeleId}`, 
          { folders: updatedModele.folders },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json"
            }
          }
        );
        
        // Mettre à jour l'état local
        if (response.data && response.data.data) {
          setModele(response.data.data);
        } else {
          // Utiliser notre mise à jour locale si l'API ne renvoie pas l'objet mis à jour
          setModele(updatedModele);
        }
        
        Swal.fire({
          icon: 'success',
          title: 'Dossier supprimé',
          text: 'Le dossier a été supprimé avec succès.',
          timer: 2000,
          showConfirmButton: false
        });
      } catch (err) {
        console.error("Erreur lors de la suppression du dossier:", err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Une erreur est survenue lors de la suppression du dossier: " + (err.response?.data?.message || err.message)
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
          <div className="w-[18%] max-md:w-full">
            <OwnerSidebar />
          </div>
          <main className="w-full bg-white p-8 rounded-3xl shadow-md">
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="mt-4 text-lg">Chargement du modèle...</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
          <div className="w-[18%] max-md:w-full">
            <OwnerSidebar />
          </div>
          <main className="w-full bg-white p-8 rounded-3xl shadow-md">
            <div className="text-center">
              <div className="text-red-600 text-5xl mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-red-600 mb-4">Erreur</h2>
              <p className="text-lg mb-6">{error}</p>
              
              <div className="mt-6 flex justify-center gap-4">
                <button 
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  onClick={() => navigate("/modeles")}
                >
                  Retour à la liste des modèles
                </button>
                <button 
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  onClick={() => window.location.reload()}
                >
                  Réessayer
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!modele) {
    return (
      <div className="bg-zinc-100 min-h-screen">
        <OwnerHeader />
        <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
          <div className="w-[18%] max-md:w-full">
            <OwnerSidebar />
          </div>
          <main className="w-full bg-white p-8 rounded-3xl shadow-md">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-600 mb-4">Aucun modèle trouvé</h2>
              <p className="mb-8">Le modèle que vous recherchez n'existe pas ou a été supprimé.</p>
              <button 
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => navigate("/modeles")}
              >
                Retour à la liste des modèles
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>
        <main className="w-full bg-white p-8 rounded-3xl shadow-md">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-700">{modele.name}</h1>
              <p className="text-gray-600">Modèle d'arborescence</p>
            </div>
            <div className="flex space-x-3">
              <button 
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                onClick={addRootFolder}
              >
                <FaPlus className="mr-2" /> Ajouter un dossier
              </button>
              <button 
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => navigate("/modeles")}
              >
                Retour aux modèles
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Structure du modèle</h2>
            {modele.folders && modele.folders.length > 0 ? (
              <div className="border rounded-lg p-4">
                {modele.folders.map((folder, index) => (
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
              <div className="border rounded-lg p-8 text-center">
                <p className="text-gray-500 mb-6">Ce modèle n'a pas encore de structure de dossiers.</p>
                <button 
                  className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center mx-auto"
                  onClick={addRootFolder}
                >
                  <FaPlus className="mr-2" /> Ajouter un dossier
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 bg-blue-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Comment utiliser ce modèle ?</h3>
            <p className="mb-4">
              Ce modèle d'arborescence peut être appliqué lors de la création d'un nouveau dossier client.
              Vous pouvez organiser la structure des dossiers selon vos besoins en ajoutant, modifiant ou supprimant des dossiers.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Cliquez sur <FaPlus className="inline text-green-600" /> pour ajouter un sous-dossier</li>
              <li>Cliquez sur <FaEdit className="inline text-blue-600" /> pour modifier le nom d'un dossier</li>
              <li>Cliquez sur <FaTrash className="inline text-red-600" /> pour supprimer un dossier et ses sous-dossiers</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ModeleView; 